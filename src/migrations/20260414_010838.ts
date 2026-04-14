import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_articles_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_articles_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_articles_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_image_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_media_block_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_map_alignment" AS ENUM('left', 'center', 'right');
  DROP INDEX "_events_v_autosave_idx";
  ALTER TABLE "pages_blocks_image" ADD COLUMN "alignment" "enum_pages_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "pages_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "pages_blocks_media_block" ADD COLUMN "alignment" "enum_pages_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "pages_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "pages_blocks_map" ADD COLUMN "alignment" "enum_pages_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "alignment" "enum__pages_v_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "_pages_v_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "_pages_v_blocks_media_block" ADD COLUMN "alignment" "enum__pages_v_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "_pages_v_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "_pages_v_blocks_map" ADD COLUMN "alignment" "enum__pages_v_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "articles_blocks_image" ADD COLUMN "alignment" "enum_articles_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "articles_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "articles_blocks_media_block" ADD COLUMN "alignment" "enum_articles_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "articles_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "articles_blocks_map" ADD COLUMN "alignment" "enum_articles_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "alignment" "enum__articles_v_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "_articles_v_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "_articles_v_blocks_media_block" ADD COLUMN "alignment" "enum__articles_v_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "_articles_v_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "_articles_v_blocks_map" ADD COLUMN "alignment" "enum__articles_v_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "alignment" "enum_contacts_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "contacts_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "contacts_blocks_media_block" ADD COLUMN "alignment" "enum_contacts_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "contacts_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "contacts_blocks_map" ADD COLUMN "alignment" "enum_contacts_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "alignment" "enum_subjects_blocks_image_alignment" DEFAULT 'center';
  ALTER TABLE "subjects_blocks_media_block" ADD COLUMN "width" numeric;
  ALTER TABLE "subjects_blocks_media_block" ADD COLUMN "alignment" "enum_subjects_blocks_media_block_alignment" DEFAULT 'center';
  ALTER TABLE "subjects_blocks_map" ADD COLUMN "width" numeric;
  ALTER TABLE "subjects_blocks_map" ADD COLUMN "alignment" "enum_subjects_blocks_map_alignment" DEFAULT 'center';
  ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_settings_label" varchar DEFAULT 'Nastavenia cookies';
  ALTER TABLE "ui_translations_locales" ADD COLUMN "privacy_policy_label" varchar DEFAULT 'Podmienky ochrany súkromia';
  ALTER TABLE "website_settings" ADD COLUMN "privacy_policy_url" varchar;
  ALTER TABLE "_events_v" DROP COLUMN "autosave";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_events_v" ADD COLUMN "autosave" boolean;
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  ALTER TABLE "pages_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "pages_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "pages_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "pages_blocks_map" DROP COLUMN "width";
  ALTER TABLE "pages_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "_pages_v_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "_pages_v_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "_pages_v_blocks_map" DROP COLUMN "width";
  ALTER TABLE "_pages_v_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "articles_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "articles_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "articles_blocks_map" DROP COLUMN "width";
  ALTER TABLE "articles_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "_articles_v_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "_articles_v_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "_articles_v_blocks_map" DROP COLUMN "width";
  ALTER TABLE "_articles_v_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "contacts_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "contacts_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "contacts_blocks_map" DROP COLUMN "width";
  ALTER TABLE "contacts_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "alignment";
  ALTER TABLE "subjects_blocks_media_block" DROP COLUMN "width";
  ALTER TABLE "subjects_blocks_media_block" DROP COLUMN "alignment";
  ALTER TABLE "subjects_blocks_map" DROP COLUMN "width";
  ALTER TABLE "subjects_blocks_map" DROP COLUMN "alignment";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_settings_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "privacy_policy_label";
  ALTER TABLE "website_settings" DROP COLUMN "privacy_policy_url";
  DROP TYPE "public"."enum_pages_blocks_image_alignment";
  DROP TYPE "public"."enum_pages_blocks_media_block_alignment";
  DROP TYPE "public"."enum_pages_blocks_map_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_image_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_media_block_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_map_alignment";
  DROP TYPE "public"."enum_articles_blocks_image_alignment";
  DROP TYPE "public"."enum_articles_blocks_media_block_alignment";
  DROP TYPE "public"."enum_articles_blocks_map_alignment";
  DROP TYPE "public"."enum__articles_v_blocks_image_alignment";
  DROP TYPE "public"."enum__articles_v_blocks_media_block_alignment";
  DROP TYPE "public"."enum__articles_v_blocks_map_alignment";
  DROP TYPE "public"."enum_contacts_blocks_image_alignment";
  DROP TYPE "public"."enum_contacts_blocks_media_block_alignment";
  DROP TYPE "public"."enum_contacts_blocks_map_alignment";
  DROP TYPE "public"."enum_subjects_blocks_image_alignment";
  DROP TYPE "public"."enum_subjects_blocks_media_block_alignment";
  DROP TYPE "public"."enum_subjects_blocks_map_alignment";`)
}
