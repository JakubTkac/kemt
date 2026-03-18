import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_page_type" ADD VALUE 'home' BEFORE 'articleIndex';`)
  await db.execute(sql`
   ALTER TYPE "public"."enum__pages_v_version_page_type" ADD VALUE 'home' BEFORE 'articleIndex';`)

  await db.execute(sql`
  ALTER TABLE "header" DROP CONSTRAINT "header_logo_desktop_id_media_id_fk";
  ALTER TABLE "header" DROP CONSTRAINT "header_logo_mobile_id_media_id_fk";
  ALTER TABLE "footer" DROP CONSTRAINT "footer_branding_logo_id_media_id_fk";
  DROP INDEX "_pages_v_autosave_idx";
  DROP INDEX "_articles_v_autosave_idx";
  DROP INDEX "header_logo_logo_desktop_idx";
  DROP INDEX "header_logo_logo_mobile_idx";
  DROP INDEX "footer_branding_branding_logo_idx";
  ALTER TABLE "pages_blocks_latest_articles" ALTER COLUMN "view_all_url" SET DEFAULT '/archive/clanky';
  ALTER TABLE "_pages_v_blocks_latest_articles" ALTER COLUMN "view_all_url" SET DEFAULT '/archive/clanky';
  ALTER TABLE "header_locales" ALTER COLUMN "logo_text_full" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "logo_text_short" DROP NOT NULL;
  ALTER TABLE "contacts_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "contacts_locales" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "contacts_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "_pages_v" DROP COLUMN "autosave";
  ALTER TABLE "_articles_v" DROP COLUMN "autosave";`)

  await db.execute(sql`
  ALTER TABLE "header_locales" ADD COLUMN "logo_desktop_id" integer;
  ALTER TABLE "header_locales" ADD COLUMN "logo_mobile_id" integer;
  ALTER TABLE "footer_locales" ADD COLUMN "branding_logo_id" integer;`)

  await db.execute(sql`
  UPDATE "header_locales" SET "logo_desktop_id" = "header"."logo_desktop_id" FROM "header" WHERE "header_locales"."_parent_id" = "header"."id";
  UPDATE "header_locales" SET "logo_mobile_id" = "header"."logo_mobile_id" FROM "header" WHERE "header_locales"."_parent_id" = "header"."id";
  UPDATE "footer_locales" SET "branding_logo_id" = "footer"."branding_logo_id" FROM "footer" WHERE "footer_locales"."_parent_id" = "footer"."id";`)

  await db.execute(sql`
  ALTER TABLE "header_locales" ALTER COLUMN "logo_desktop_id" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "logo_mobile_id" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "branding_logo_id" SET NOT NULL;`)

  await db.execute(sql`
  ALTER TABLE "contacts_locales" ADD CONSTRAINT "contacts_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_logo_desktop_id_media_id_fk" FOREIGN KEY ("logo_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_logo_mobile_id_media_id_fk" FOREIGN KEY ("logo_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_branding_logo_id_media_id_fk" FOREIGN KEY ("branding_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "contacts_meta_meta_image_idx" ON "contacts_locales" USING btree ("meta_image_id","_locale");
  CREATE INDEX "header_logo_logo_desktop_idx" ON "header_locales" USING btree ("logo_desktop_id","_locale");
  CREATE INDEX "header_logo_logo_mobile_idx" ON "header_locales" USING btree ("logo_mobile_id","_locale");
  CREATE INDEX "footer_branding_branding_logo_idx" ON "footer_locales" USING btree ("branding_logo_id","_locale");
  ALTER TABLE "header" DROP COLUMN "logo_desktop_id";
  ALTER TABLE "header" DROP COLUMN "logo_mobile_id";
  ALTER TABLE "footer" DROP COLUMN "branding_logo_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contacts_locales" DROP CONSTRAINT "contacts_locales_meta_image_id_media_id_fk";

  ALTER TABLE "header_locales" DROP CONSTRAINT "header_locales_logo_desktop_id_media_id_fk";

  ALTER TABLE "header_locales" DROP CONSTRAINT "header_locales_logo_mobile_id_media_id_fk";

  ALTER TABLE "footer_locales" DROP CONSTRAINT "footer_locales_branding_logo_id_media_id_fk";

  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DATA TYPE text;
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum_pages_page_type";
  CREATE TYPE "public"."enum_pages_page_type" AS ENUM('default', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DEFAULT 'default'::"public"."enum_pages_page_type";
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DATA TYPE "public"."enum_pages_page_type" USING "page_type"::"public"."enum_pages_page_type";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum__pages_v_version_page_type";
  CREATE TYPE "public"."enum__pages_v_version_page_type" AS ENUM('default', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DEFAULT 'default'::"public"."enum__pages_v_version_page_type";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DATA TYPE "public"."enum__pages_v_version_page_type" USING "version_page_type"::"public"."enum__pages_v_version_page_type";
  DROP INDEX "contacts_meta_meta_image_idx";
  DROP INDEX "header_logo_logo_desktop_idx";
  DROP INDEX "header_logo_logo_mobile_idx";
  DROP INDEX "footer_branding_branding_logo_idx";
  ALTER TABLE "pages_blocks_latest_articles" ALTER COLUMN "view_all_url" SET DEFAULT '/articles';
  ALTER TABLE "_pages_v_blocks_latest_articles" ALTER COLUMN "view_all_url" SET DEFAULT '/articles';
  ALTER TABLE "header_locales" ALTER COLUMN "logo_text_full" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "logo_text_short" SET NOT NULL;
  ALTER TABLE "_pages_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_articles_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "header" ADD COLUMN "logo_desktop_id" integer NOT NULL;
  ALTER TABLE "header" ADD COLUMN "logo_mobile_id" integer NOT NULL;
  ALTER TABLE "footer" ADD COLUMN "branding_logo_id" integer NOT NULL;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_desktop_id_media_id_fk" FOREIGN KEY ("logo_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_mobile_id_media_id_fk" FOREIGN KEY ("logo_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_branding_logo_id_media_id_fk" FOREIGN KEY ("branding_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_articles_v_autosave_idx" ON "_articles_v" USING btree ("autosave");
  CREATE INDEX "header_logo_logo_desktop_idx" ON "header" USING btree ("logo_desktop_id");
  CREATE INDEX "header_logo_logo_mobile_idx" ON "header" USING btree ("logo_mobile_id");
  CREATE INDEX "footer_branding_branding_logo_idx" ON "footer" USING btree ("branding_logo_id");
  ALTER TABLE "contacts_locales" DROP COLUMN "meta_title";
  ALTER TABLE "contacts_locales" DROP COLUMN "meta_image_id";
  ALTER TABLE "contacts_locales" DROP COLUMN "meta_description";
  ALTER TABLE "header_locales" DROP COLUMN "logo_desktop_id";
  ALTER TABLE "header_locales" DROP COLUMN "logo_mobile_id";
  ALTER TABLE "footer_locales" DROP COLUMN "branding_logo_id";`)
}
