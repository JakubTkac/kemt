import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum_pages_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_pages_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_pages_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum_pages_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum_pages_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_items_icon_type" AS ENUM('upload', 'icon');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_alignment" AS ENUM('spread', 'center', 'left', 'right', 'even');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_block_gap" AS ENUM('sp-sm', 'sp-md', 'sp-lg', 'sp-xl', 'section', 'section-lg');
  CREATE TABLE "pages_blocks_subject_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"per_page" numeric DEFAULT 12,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_subject_listing_locales" (
  	"heading" varchar DEFAULT 'Predmety',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_subject_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"per_page" numeric DEFAULT 12,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_subject_listing_locales" (
  	"heading" varchar DEFAULT 'Predmety',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_stats_block_items" DROP CONSTRAINT "pages_blocks_stats_block_items_icon_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP CONSTRAINT "_pages_v_blocks_stats_block_items_icon_id_media_id_fk";
  
  DROP INDEX "pages_blocks_stats_block_items_icon_idx";
  DROP INDEX "_pages_v_blocks_stats_block_items_icon_idx";
  ALTER TABLE "pages_blocks_stats_block_items" ADD COLUMN "icon_type" "enum_pages_blocks_stats_block_items_icon_type" DEFAULT 'upload';
  ALTER TABLE "pages_blocks_stats_block_items" ADD COLUMN "icon_image_id" integer;
  ALTER TABLE "pages_blocks_stats_block_items" ADD COLUMN "icon" "enum_pages_blocks_stats_block_items_icon";
  ALTER TABLE "pages_blocks_stats_block" ADD COLUMN "style" "enum_pages_blocks_stats_block_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_stats_block" ADD COLUMN "width" "enum_pages_blocks_stats_block_width" DEFAULT 'full';
  ALTER TABLE "pages_blocks_stats_block" ADD COLUMN "alignment" "enum_pages_blocks_stats_block_alignment" DEFAULT 'spread';
  ALTER TABLE "pages_blocks_stats_block" ADD COLUMN "gap" "enum_pages_blocks_stats_block_gap" DEFAULT 'sp-lg';
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD COLUMN "icon_type" "enum__pages_v_blocks_stats_block_items_icon_type" DEFAULT 'upload';
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD COLUMN "icon_image_id" integer;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD COLUMN "icon" "enum__pages_v_blocks_stats_block_items_icon";
  ALTER TABLE "_pages_v_blocks_stats_block" ADD COLUMN "style" "enum__pages_v_blocks_stats_block_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_stats_block" ADD COLUMN "width" "enum__pages_v_blocks_stats_block_width" DEFAULT 'full';
  ALTER TABLE "_pages_v_blocks_stats_block" ADD COLUMN "alignment" "enum__pages_v_blocks_stats_block_alignment" DEFAULT 'spread';
  ALTER TABLE "_pages_v_blocks_stats_block" ADD COLUMN "gap" "enum__pages_v_blocks_stats_block_gap" DEFAULT 'sp-lg';
  ALTER TABLE "pages_blocks_subject_listing" ADD CONSTRAINT "pages_blocks_subject_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_subject_listing_locales" ADD CONSTRAINT "pages_blocks_subject_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_subject_listing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_subject_listing" ADD CONSTRAINT "_pages_v_blocks_subject_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_subject_listing_locales" ADD CONSTRAINT "_pages_v_blocks_subject_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_subject_listing"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_subject_listing_order_idx" ON "pages_blocks_subject_listing" USING btree ("_order");
  CREATE INDEX "pages_blocks_subject_listing_parent_id_idx" ON "pages_blocks_subject_listing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_subject_listing_path_idx" ON "pages_blocks_subject_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_subject_listing_locales_locale_parent_id_unique" ON "pages_blocks_subject_listing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_subject_listing_order_idx" ON "_pages_v_blocks_subject_listing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_subject_listing_parent_id_idx" ON "_pages_v_blocks_subject_listing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_subject_listing_path_idx" ON "_pages_v_blocks_subject_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_subject_listing_locales_locale_parent_id_uni" ON "_pages_v_blocks_subject_listing_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_blocks_stats_block_items" ADD CONSTRAINT "pages_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD CONSTRAINT "_pages_v_blocks_stats_block_items_icon_image_id_media_id_fk" FOREIGN KEY ("icon_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_stats_block_items_icon_image_idx" ON "pages_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE INDEX "_pages_v_blocks_stats_block_items_icon_image_idx" ON "_pages_v_blocks_stats_block_items" USING btree ("icon_image_id");
  CREATE INDEX "articles_published_at_idx" ON "articles" USING btree ("published_at");
  CREATE INDEX "articles_title_idx" ON "articles_locales" USING btree ("title","_locale");
  CREATE INDEX "_articles_v_version_version_published_at_idx" ON "_articles_v" USING btree ("version_published_at");
  CREATE INDEX "_articles_v_version_version_title_idx" ON "_articles_v_locales" USING btree ("version_title","_locale");
  ALTER TABLE "pages_blocks_stats_block_items" DROP COLUMN "icon_id";
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP COLUMN "icon_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_subject_listing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_subject_listing_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_subject_listing" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_subject_listing_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_subject_listing" CASCADE;
  DROP TABLE "pages_blocks_subject_listing_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_subject_listing" CASCADE;
  DROP TABLE "_pages_v_blocks_subject_listing_locales" CASCADE;
  ALTER TABLE "pages_blocks_stats_block_items" DROP CONSTRAINT "pages_blocks_stats_block_items_icon_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP CONSTRAINT "_pages_v_blocks_stats_block_items_icon_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_stats_block_items_icon_image_idx";
  DROP INDEX "_pages_v_blocks_stats_block_items_icon_image_idx";
  DROP INDEX "articles_published_at_idx";
  DROP INDEX "articles_title_idx";
  DROP INDEX "_articles_v_version_version_published_at_idx";
  DROP INDEX "_articles_v_version_version_title_idx";
  ALTER TABLE "pages_blocks_stats_block_items" ADD COLUMN "icon_id" integer;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD COLUMN "icon_id" integer;
  ALTER TABLE "pages_blocks_stats_block_items" ADD CONSTRAINT "pages_blocks_stats_block_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD CONSTRAINT "_pages_v_blocks_stats_block_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_stats_block_items_icon_idx" ON "pages_blocks_stats_block_items" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_stats_block_items_icon_idx" ON "_pages_v_blocks_stats_block_items" USING btree ("icon_id");
  ALTER TABLE "pages_blocks_stats_block_items" DROP COLUMN "icon_type";
  ALTER TABLE "pages_blocks_stats_block_items" DROP COLUMN "icon_image_id";
  ALTER TABLE "pages_blocks_stats_block_items" DROP COLUMN "icon";
  ALTER TABLE "pages_blocks_stats_block" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_stats_block" DROP COLUMN "width";
  ALTER TABLE "pages_blocks_stats_block" DROP COLUMN "alignment";
  ALTER TABLE "pages_blocks_stats_block" DROP COLUMN "gap";
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP COLUMN "icon_type";
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP COLUMN "icon_image_id";
  ALTER TABLE "_pages_v_blocks_stats_block_items" DROP COLUMN "icon";
  ALTER TABLE "_pages_v_blocks_stats_block" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_stats_block" DROP COLUMN "width";
  ALTER TABLE "_pages_v_blocks_stats_block" DROP COLUMN "alignment";
  ALTER TABLE "_pages_v_blocks_stats_block" DROP COLUMN "gap";
  DROP TYPE "public"."enum_pages_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum_pages_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum_pages_blocks_stats_block_style";
  DROP TYPE "public"."enum_pages_blocks_stats_block_width";
  DROP TYPE "public"."enum_pages_blocks_stats_block_alignment";
  DROP TYPE "public"."enum_pages_blocks_stats_block_gap";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_items_icon_type";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_style";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_width";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_stats_block_gap";`)
}
