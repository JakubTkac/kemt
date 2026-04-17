import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// The original auto-generated migration blew up on prod at
//   ALTER TABLE "header" ADD COLUMN "study_link_label" varchar NOT NULL
// because the existing single Header row can't satisfy NOT NULL with no
// default. Multi-statement `db.execute` in Drizzle runs without a wrapping
// transaction, so the statements BEFORE that failure already landed — the
// DROP TABLE calls for `footer_columns_links_locales` and
// `footer_bottom_links_locales` executed on prod and the localized label
// data is gone.
//
// This rewrite is fully idempotent so it can be re-run safely whether the
// prod DB is in pristine, partial, or fully-migrated state:
//   * CREATE TYPE wrapped in DO blocks that swallow `duplicate_object`
//   * CREATE TABLE IF NOT EXISTS
//   * ALTER TABLE ADD COLUMN IF NOT EXISTS (new columns stay NULLABLE at
//     first so existing rows don't violate NOT NULL)
//   * Backfill guarded by `to_regclass` checks — skipped if the locale
//     tables are already gone
//   * DROP ... IF EXISTS
//   * Default fill for any NULL labels, then SET NOT NULL on the columns
//     that require it
//   * FK + index creation also guarded against duplicate
//
// EN labels that were stored in the now-dropped locale tables are lost.
// An editor needs to re-enter them in admin after the migration finishes.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // ── Phase 1 — enum types (idempotent) ──────────────────────────────
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_header_study_link_type" AS ENUM('reference', 'custom');
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN
      CREATE TYPE "public"."enum_footer_columns_links_link_type" AS ENUM('reference', 'custom');
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN
      CREATE TYPE "public"."enum_footer_bottom_links_link_type" AS ENUM('reference', 'custom');
    EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  `)

  // ── Phase 2 — new tables (idempotent) ──────────────────────────────
  await db.execute(sql`
    CREATE TABLE IF NOT EXISTS "header_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "pages_id" integer,
      "articles_id" integer,
      "contacts_id" integer,
      "events_id" integer,
      "subjects_id" integer
    );

    CREATE TABLE IF NOT EXISTS "footer_columns_sections" (
      "_order" integer NOT NULL,
      "_parent_id" varchar NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "footer_columns_sections_cells" (
      "_order" integer NOT NULL,
      "_parent_id" varchar NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "footer_columns_sections_cells_locales" (
      "title" varchar,
      "content" jsonb,
      "id" serial PRIMARY KEY NOT NULL,
      "_locale" "_locales" NOT NULL,
      "_parent_id" varchar NOT NULL
    );

    CREATE TABLE IF NOT EXISTS "footer_rels" (
      "id" serial PRIMARY KEY NOT NULL,
      "order" integer,
      "parent_id" integer NOT NULL,
      "path" varchar NOT NULL,
      "pages_id" integer,
      "articles_id" integer,
      "contacts_id" integer,
      "events_id" integer,
      "subjects_id" integer
    );
  `)

  // ── Phase 3 — relax existing NOT NULLs + add new columns as NULLABLE
  // All uses IF EXISTS / IF NOT EXISTS so partially-applied state is fine.
  await db.execute(sql`
    ALTER TABLE "header" ALTER COLUMN "study_link_url" DROP NOT NULL;
    ALTER TABLE "footer_columns_locales" ALTER COLUMN "title" DROP NOT NULL;

    ALTER TABLE "header" ADD COLUMN IF NOT EXISTS "study_link_type" "enum_header_study_link_type" DEFAULT 'custom';
    ALTER TABLE "header" ADD COLUMN IF NOT EXISTS "study_link_new_tab" boolean;
    ALTER TABLE "header" ADD COLUMN IF NOT EXISTS "study_link_label" varchar;

    ALTER TABLE "footer_columns_links" ADD COLUMN IF NOT EXISTS "link_type" "enum_footer_columns_links_link_type" DEFAULT 'custom';
    ALTER TABLE "footer_columns_links" ADD COLUMN IF NOT EXISTS "link_new_tab" boolean;
    ALTER TABLE "footer_columns_links" ADD COLUMN IF NOT EXISTS "link_url" varchar;
    ALTER TABLE "footer_columns_links" ADD COLUMN IF NOT EXISTS "link_label" varchar;

    ALTER TABLE "footer_bottom_links" ADD COLUMN IF NOT EXISTS "link_type" "enum_footer_bottom_links_link_type" DEFAULT 'custom';
    ALTER TABLE "footer_bottom_links" ADD COLUMN IF NOT EXISTS "link_new_tab" boolean;
    ALTER TABLE "footer_bottom_links" ADD COLUMN IF NOT EXISTS "link_url" varchar;
    ALTER TABLE "footer_bottom_links" ADD COLUMN IF NOT EXISTS "link_label" varchar;
  `)

  // ── Phase 4 — backfill header study_link_label from header_locales
  // (guarded in case header_locales.study_link_label is already dropped).
  await db.execute(sql`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'header_locales'
          AND column_name = 'study_link_label'
      ) THEN
        UPDATE "header" h
        SET "study_link_label" = (
          SELECT hl."study_link_label"
          FROM "header_locales" hl
          WHERE hl."_parent_id" = h."id" AND hl."_locale" = 'sk'
          LIMIT 1
        )
        WHERE h."study_link_label" IS NULL;
      END IF;
    END $$;
  `)

  // ── Phase 5 — backfill footer_columns_links from its own `url` column
  // (present until Phase 7 drops it) and from the locale table if it still
  // exists (prod lost this — will fall through to NULL).
  await db.execute(sql`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'footer_columns_links'
          AND column_name = 'url'
      ) THEN
        UPDATE "footer_columns_links" SET "link_url" = "url" WHERE "link_url" IS NULL;
      END IF;

      IF to_regclass('public.footer_columns_links_locales') IS NOT NULL THEN
        UPDATE "footer_columns_links" fcl
        SET "link_label" = (
          SELECT fcll."label"
          FROM "footer_columns_links_locales" fcll
          WHERE fcll."_parent_id" = fcl."id" AND fcll."_locale" = 'sk'
          LIMIT 1
        )
        WHERE fcl."link_label" IS NULL;
      END IF;
    END $$;
  `)

  // ── Phase 6 — backfill footer_bottom_links.
  await db.execute(sql`
    DO $$
    BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'footer_bottom_links'
          AND column_name = 'url'
      ) THEN
        UPDATE "footer_bottom_links" SET "link_url" = "url" WHERE "link_url" IS NULL;
      END IF;

      IF to_regclass('public.footer_bottom_links_locales') IS NOT NULL THEN
        UPDATE "footer_bottom_links" fbl
        SET "link_label" = (
          SELECT fbll."label"
          FROM "footer_bottom_links_locales" fbll
          WHERE fbll."_parent_id" = fbl."id" AND fbll."_locale" = 'sk'
          LIMIT 1
        )
        WHERE fbl."link_label" IS NULL;
      END IF;
    END $$;
  `)

  // ── Phase 7 — drop old locale tables and unused columns.
  await db.execute(sql`
    DROP TABLE IF EXISTS "footer_columns_links_locales" CASCADE;
    DROP TABLE IF EXISTS "footer_bottom_links_locales" CASCADE;
    ALTER TABLE "header_locales" DROP COLUMN IF EXISTS "study_link_label";
    ALTER TABLE "footer_columns_links" DROP COLUMN IF EXISTS "url";
    ALTER TABLE "footer_columns_locales" DROP COLUMN IF EXISTS "content";
    ALTER TABLE "footer_bottom_links" DROP COLUMN IF EXISTS "url";
  `)

  // ── Phase 8 — fill any leftover NULLs with a placeholder so SET NOT NULL
  // doesn't choke on rows where backfill couldn't find a source value
  // (e.g. prod rows whose locale table already got dropped).
  await db.execute(sql`
    UPDATE "header" SET "study_link_label" = 'Študuj na FEI' WHERE "study_link_label" IS NULL;
    UPDATE "footer_bottom_links" SET "link_label" = '' WHERE "link_label" IS NULL;

    ALTER TABLE "header" ALTER COLUMN "study_link_label" SET NOT NULL;
    ALTER TABLE "footer_bottom_links" ALTER COLUMN "link_label" SET NOT NULL;
  `)

  // ── Phase 9 — FK constraints (guarded, re-runnable).
  await db.execute(sql`
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    DO $$ BEGIN ALTER TABLE "footer_columns_sections" ADD CONSTRAINT "footer_columns_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_columns_sections_cells" ADD CONSTRAINT "footer_columns_sections_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_sections"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_columns_sections_cells_locales" ADD CONSTRAINT "footer_columns_sections_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_sections_cells"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    DO $$ BEGIN ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  `)

  // ── Phase 10 — indexes (IF NOT EXISTS).
  await db.execute(sql`
    CREATE INDEX IF NOT EXISTS "header_rels_order_idx" ON "header_rels" USING btree ("order");
    CREATE INDEX IF NOT EXISTS "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
    CREATE INDEX IF NOT EXISTS "header_rels_path_idx" ON "header_rels" USING btree ("path");
    CREATE INDEX IF NOT EXISTS "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
    CREATE INDEX IF NOT EXISTS "header_rels_articles_id_idx" ON "header_rels" USING btree ("articles_id");
    CREATE INDEX IF NOT EXISTS "header_rels_contacts_id_idx" ON "header_rels" USING btree ("contacts_id");
    CREATE INDEX IF NOT EXISTS "header_rels_events_id_idx" ON "header_rels" USING btree ("events_id");
    CREATE INDEX IF NOT EXISTS "header_rels_subjects_id_idx" ON "header_rels" USING btree ("subjects_id");

    CREATE INDEX IF NOT EXISTS "footer_columns_sections_cells_order_idx" ON "footer_columns_sections_cells" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "footer_columns_sections_cells_parent_id_idx" ON "footer_columns_sections_cells" USING btree ("_parent_id");
    CREATE UNIQUE INDEX IF NOT EXISTS "footer_columns_sections_cells_locales_locale_parent_id_uniqu" ON "footer_columns_sections_cells_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX IF NOT EXISTS "footer_columns_sections_order_idx" ON "footer_columns_sections" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "footer_columns_sections_parent_id_idx" ON "footer_columns_sections" USING btree ("_parent_id");

    CREATE INDEX IF NOT EXISTS "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
    CREATE INDEX IF NOT EXISTS "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
    CREATE INDEX IF NOT EXISTS "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
    CREATE INDEX IF NOT EXISTS "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
    CREATE INDEX IF NOT EXISTS "footer_rels_articles_id_idx" ON "footer_rels" USING btree ("articles_id");
    CREATE INDEX IF NOT EXISTS "footer_rels_contacts_id_idx" ON "footer_rels" USING btree ("contacts_id");
    CREATE INDEX IF NOT EXISTS "footer_rels_events_id_idx" ON "footer_rels" USING btree ("events_id");
    CREATE INDEX IF NOT EXISTS "footer_rels_subjects_id_idx" ON "footer_rels" USING btree ("subjects_id");
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  CREATE TABLE "footer_bottom_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );

  ALTER TABLE "header_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_sections_cells" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_sections_cells_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_columns_sections_cells" CASCADE;
  DROP TABLE "footer_columns_sections_cells_locales" CASCADE;
  DROP TABLE "footer_columns_sections" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  ALTER TABLE "header" ALTER COLUMN "study_link_url" SET NOT NULL;
  ALTER TABLE "footer_columns_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "header_locales" ADD COLUMN "study_link_label" varchar DEFAULT 'Študuj na FEI' NOT NULL;
  ALTER TABLE "footer_columns_links" ADD COLUMN "url" varchar;
  ALTER TABLE "footer_columns_locales" ADD COLUMN "content" varchar;
  ALTER TABLE "footer_bottom_links" ADD COLUMN "url" varchar NOT NULL;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_bottom_links_locales" ADD CONSTRAINT "footer_bottom_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_bottom_links"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "footer_bottom_links_locales_locale_parent_id_unique" ON "footer_bottom_links_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "header" DROP COLUMN "study_link_type";
  ALTER TABLE "header" DROP COLUMN "study_link_new_tab";
  ALTER TABLE "header" DROP COLUMN "study_link_label";
  ALTER TABLE "footer_columns_links" DROP COLUMN "link_type";
  ALTER TABLE "footer_columns_links" DROP COLUMN "link_new_tab";
  ALTER TABLE "footer_columns_links" DROP COLUMN "link_url";
  ALTER TABLE "footer_columns_links" DROP COLUMN "link_label";
  ALTER TABLE "footer_bottom_links" DROP COLUMN "link_type";
  ALTER TABLE "footer_bottom_links" DROP COLUMN "link_new_tab";
  ALTER TABLE "footer_bottom_links" DROP COLUMN "link_url";
  ALTER TABLE "footer_bottom_links" DROP COLUMN "link_label";
  DROP TYPE "public"."enum_header_study_link_type";
  DROP TYPE "public"."enum_footer_columns_links_link_type";
  DROP TYPE "public"."enum_footer_bottom_links_link_type";`)
}
