import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_columns_padding" AS ENUM('none', 'sm', 'default', 'lg');
  ALTER TYPE "public"."enum_pages_blocks_flex_content_row_gap" ADD VALUE 'none' BEFORE 'tight';
  ALTER TYPE "public"."enum__pages_v_blocks_flex_content_row_gap" ADD VALUE 'none' BEFORE 'tight';
  ALTER TYPE "public"."enum_articles_blocks_flex_content_row_gap" ADD VALUE 'none' BEFORE 'tight';
  ALTER TYPE "public"."enum__articles_v_blocks_flex_content_row_gap" ADD VALUE 'none' BEFORE 'tight';
  CREATE TABLE "pages_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_flex_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_content_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "pages_blocks_latest_articles_locales" ALTER COLUMN "view_all_label" DROP DEFAULT;
  ALTER TABLE "_pages_v_blocks_latest_articles_locales" ALTER COLUMN "view_all_label" DROP DEFAULT;
  ALTER TABLE "pages_blocks_flex_content_columns" ADD COLUMN "padding" "enum_pages_blocks_flex_content_columns_padding" DEFAULT 'sm';
  ALTER TABLE "_pages_v_blocks_flex_content_columns" ADD COLUMN "padding" "enum__pages_v_blocks_flex_content_columns_padding" DEFAULT 'sm';
  ALTER TABLE "articles_blocks_flex_content_columns" ADD COLUMN "padding" "enum_articles_blocks_flex_content_columns_padding" DEFAULT 'sm';
  ALTER TABLE "_articles_v_blocks_flex_content_columns" ADD COLUMN "padding" "enum__articles_v_blocks_flex_content_columns_padding" DEFAULT 'sm';
  ALTER TABLE "pages_blocks_content_locales" ADD CONSTRAINT "pages_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_flex_content_locales" ADD CONSTRAINT "pages_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_locales" ADD CONSTRAINT "_pages_v_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flex_content_locales" ADD CONSTRAINT "_pages_v_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_content_locales" ADD CONSTRAINT "articles_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_flex_content_locales" ADD CONSTRAINT "articles_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_content_locales" ADD CONSTRAINT "_articles_v_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_flex_content_locales" ADD CONSTRAINT "_articles_v_blocks_flex_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_content_locales" ADD CONSTRAINT "contacts_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_content_locales" ADD CONSTRAINT "subjects_blocks_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_content_locales_locale_parent_id_unique" ON "pages_blocks_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_flex_content_locales_locale_parent_id_unique" ON "pages_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_content_locales_locale_parent_id_unique" ON "_pages_v_blocks_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_flex_content_locales_locale_parent_id_unique" ON "_pages_v_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_content_locales_locale_parent_id_unique" ON "articles_blocks_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_flex_content_locales_locale_parent_id_unique" ON "articles_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_content_locales_locale_parent_id_unique" ON "_articles_v_blocks_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_flex_content_locales_locale_parent_id_uni" ON "_articles_v_blocks_flex_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_content_locales_locale_parent_id_unique" ON "contacts_blocks_content_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_content_locales_locale_parent_id_unique" ON "subjects_blocks_content_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_blocks_flex_content" DROP COLUMN "column_gap";
  ALTER TABLE "_pages_v_blocks_flex_content" DROP COLUMN "column_gap";
  ALTER TABLE "articles_blocks_flex_content" DROP COLUMN "column_gap";
  ALTER TABLE "_articles_v_blocks_flex_content" DROP COLUMN "column_gap";
  DROP TYPE "public"."enum_pages_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum_articles_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_column_gap";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  ALTER TABLE "pages_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_flex_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contacts_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "subjects_blocks_content_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_content_locales" CASCADE;
  DROP TABLE "pages_blocks_flex_content_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_content_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_flex_content_locales" CASCADE;
  DROP TABLE "articles_blocks_content_locales" CASCADE;
  DROP TABLE "articles_blocks_flex_content_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_content_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_flex_content_locales" CASCADE;
  DROP TABLE "contacts_blocks_content_locales" CASCADE;
  DROP TABLE "subjects_blocks_content_locales" CASCADE;
  ALTER TABLE "pages_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum_pages_blocks_flex_content_row_gap";
  CREATE TYPE "public"."enum_pages_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  ALTER TABLE "pages_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::"public"."enum_pages_blocks_flex_content_row_gap";
  ALTER TABLE "pages_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE "public"."enum_pages_blocks_flex_content_row_gap" USING "row_gap"::"public"."enum_pages_blocks_flex_content_row_gap";
  ALTER TABLE "_pages_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_row_gap";
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  ALTER TABLE "_pages_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::"public"."enum__pages_v_blocks_flex_content_row_gap";
  ALTER TABLE "_pages_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE "public"."enum__pages_v_blocks_flex_content_row_gap" USING "row_gap"::"public"."enum__pages_v_blocks_flex_content_row_gap";
  ALTER TABLE "articles_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE text;
  ALTER TABLE "articles_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum_articles_blocks_flex_content_row_gap";
  CREATE TYPE "public"."enum_articles_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  ALTER TABLE "articles_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::"public"."enum_articles_blocks_flex_content_row_gap";
  ALTER TABLE "articles_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE "public"."enum_articles_blocks_flex_content_row_gap" USING "row_gap"::"public"."enum_articles_blocks_flex_content_row_gap";
  ALTER TABLE "_articles_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE text;
  ALTER TABLE "_articles_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_row_gap";
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  ALTER TABLE "_articles_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DEFAULT 'default'::"public"."enum__articles_v_blocks_flex_content_row_gap";
  ALTER TABLE "_articles_v_blocks_flex_content" ALTER COLUMN "row_gap" SET DATA TYPE "public"."enum__articles_v_blocks_flex_content_row_gap" USING "row_gap"::"public"."enum__articles_v_blocks_flex_content_row_gap";
  ALTER TABLE "pages_blocks_latest_articles_locales" ALTER COLUMN "view_all_label" SET DEFAULT 'Všetky články';
  ALTER TABLE "_pages_v_blocks_latest_articles_locales" ALTER COLUMN "view_all_label" SET DEFAULT 'Všetky články';
  ALTER TABLE "pages_blocks_flex_content" ADD COLUMN "column_gap" "enum_pages_blocks_flex_content_column_gap" DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_flex_content" ADD COLUMN "column_gap" "enum__pages_v_blocks_flex_content_column_gap" DEFAULT 'default';
  ALTER TABLE "articles_blocks_flex_content" ADD COLUMN "column_gap" "enum_articles_blocks_flex_content_column_gap" DEFAULT 'default';
  ALTER TABLE "_articles_v_blocks_flex_content" ADD COLUMN "column_gap" "enum__articles_v_blocks_flex_content_column_gap" DEFAULT 'default';
  ALTER TABLE "pages_blocks_flex_content_columns" DROP COLUMN "padding";
  ALTER TABLE "_pages_v_blocks_flex_content_columns" DROP COLUMN "padding";
  ALTER TABLE "articles_blocks_flex_content_columns" DROP COLUMN "padding";
  ALTER TABLE "_articles_v_blocks_flex_content_columns" DROP COLUMN "padding";
  DROP TYPE "public"."enum_pages_blocks_flex_content_columns_padding";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_columns_padding";
  DROP TYPE "public"."enum_articles_blocks_flex_content_columns_padding";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_columns_padding";`)
}
