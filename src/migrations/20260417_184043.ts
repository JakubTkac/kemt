import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_pages_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_pages_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_articles_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_articles_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_style" AS ENUM('none', 'dark', 'primary', 'primaryLight', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__articles_v_blocks_flex_content_row_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__articles_v_blocks_testimonial_items_source" AS ENUM('external', 'internal');
  CREATE TABLE "pages_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50
  );
  
  CREATE TABLE "pages_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum_pages_blocks_flex_content_padding" DEFAULT 'none',
  	"column_gap" "enum_pages_blocks_flex_content_column_gap" DEFAULT 'default',
  	"row_gap" "enum_pages_blocks_flex_content_row_gap" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum__pages_v_blocks_flex_content_padding" DEFAULT 'none',
  	"column_gap" "enum__pages_v_blocks_flex_content_column_gap" DEFAULT 'default',
  	"row_gap" "enum__pages_v_blocks_flex_content_row_gap" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50
  );
  
  CREATE TABLE "articles_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_articles_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum_articles_blocks_flex_content_padding" DEFAULT 'none',
  	"column_gap" "enum_articles_blocks_flex_content_column_gap" DEFAULT 'default',
  	"row_gap" "enum_articles_blocks_flex_content_row_gap" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_flex_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 50,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_flex_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_flex_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__articles_v_blocks_flex_content_style" DEFAULT 'none',
  	"padding" "enum__articles_v_blocks_flex_content_padding" DEFAULT 'none',
  	"column_gap" "enum__articles_v_blocks_flex_content_column_gap" DEFAULT 'default',
  	"row_gap" "enum__articles_v_blocks_flex_content_row_gap" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_compact_card" ALTER COLUMN "link_type" SET DEFAULT 'reference';
  ALTER TABLE "_pages_v_blocks_compact_card" ALTER COLUMN "link_type" SET DEFAULT 'reference';
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "link_type" "enum_pages_blocks_quick_links_link_type" DEFAULT 'reference';
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "link_url" varchar;
  ALTER TABLE "pages_blocks_testimonial_items" ADD COLUMN "source" "enum_pages_blocks_testimonial_items_source" DEFAULT 'external';
  ALTER TABLE "pages_blocks_testimonial_items" ADD COLUMN "contact_id" integer;
  ALTER TABLE "pages_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "link_type" "enum__pages_v_blocks_quick_links_link_type" DEFAULT 'reference';
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_pages_v_blocks_testimonial_items" ADD COLUMN "source" "enum__pages_v_blocks_testimonial_items_source" DEFAULT 'external';
  ALTER TABLE "_pages_v_blocks_testimonial_items" ADD COLUMN "contact_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "articles_blocks_testimonial_items" ADD COLUMN "source" "enum_articles_blocks_testimonial_items_source" DEFAULT 'external';
  ALTER TABLE "articles_blocks_testimonial_items" ADD COLUMN "contact_id" integer;
  ALTER TABLE "articles_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "_articles_v_blocks_testimonial_items" ADD COLUMN "source" "enum__articles_v_blocks_testimonial_items_source" DEFAULT 'external';
  ALTER TABLE "_articles_v_blocks_testimonial_items" ADD COLUMN "contact_id" integer;
  ALTER TABLE "_articles_v_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "contacts_rels" ADD COLUMN "contacts_id" integer;
  ALTER TABLE "contacts_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "subjects_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "subjects_rels" ADD COLUMN "subjects_id" integer;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "search_group_events" varchar;
  ALTER TABLE "find_more_rels" ADD COLUMN "contacts_id" integer;
  ALTER TABLE "find_more_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "find_more_rels" ADD COLUMN "subjects_id" integer;
  ALTER TABLE "website_settings" ADD COLUMN "archive_articles_og_image_id" integer;
  ALTER TABLE "website_settings" ADD COLUMN "archive_contacts_og_image_id" integer;
  ALTER TABLE "website_settings" ADD COLUMN "archive_subjects_og_image_id" integer;
  ALTER TABLE "website_settings" ADD COLUMN "archive_events_og_image_id" integer;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_articles_meta_title" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_articles_meta_description" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_contacts_meta_title" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_contacts_meta_description" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_subjects_meta_title" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_subjects_meta_description" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_events_meta_title" varchar;
  ALTER TABLE "website_settings_locales" ADD COLUMN "archive_events_meta_description" varchar;
  ALTER TABLE "pages_blocks_flex_content_columns" ADD CONSTRAINT "pages_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_flex_content_columns_locales" ADD CONSTRAINT "pages_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_flex_content" ADD CONSTRAINT "pages_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flex_content_columns" ADD CONSTRAINT "_pages_v_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flex_content_columns_locales" ADD CONSTRAINT "_pages_v_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_flex_content" ADD CONSTRAINT "_pages_v_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_flex_content_columns" ADD CONSTRAINT "articles_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_flex_content_columns_locales" ADD CONSTRAINT "articles_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_flex_content" ADD CONSTRAINT "articles_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_flex_content_columns" ADD CONSTRAINT "_articles_v_blocks_flex_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_flex_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_flex_content_columns_locales" ADD CONSTRAINT "_articles_v_blocks_flex_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_flex_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_flex_content" ADD CONSTRAINT "_articles_v_blocks_flex_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_flex_content_columns_order_idx" ON "pages_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_flex_content_columns_parent_id_idx" ON "pages_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_flex_content_columns_locales_locale_parent_id_u" ON "pages_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_flex_content_order_idx" ON "pages_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_flex_content_parent_id_idx" ON "pages_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_flex_content_path_idx" ON "pages_blocks_flex_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_flex_content_columns_order_idx" ON "_pages_v_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_flex_content_columns_parent_id_idx" ON "_pages_v_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_flex_content_columns_locales_locale_parent_i" ON "_pages_v_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_flex_content_order_idx" ON "_pages_v_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_flex_content_parent_id_idx" ON "_pages_v_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_flex_content_path_idx" ON "_pages_v_blocks_flex_content" USING btree ("_path");
  CREATE INDEX "articles_blocks_flex_content_columns_order_idx" ON "articles_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "articles_blocks_flex_content_columns_parent_id_idx" ON "articles_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_flex_content_columns_locales_locale_parent_i" ON "articles_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_flex_content_order_idx" ON "articles_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "articles_blocks_flex_content_parent_id_idx" ON "articles_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_flex_content_path_idx" ON "articles_blocks_flex_content" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_flex_content_columns_order_idx" ON "_articles_v_blocks_flex_content_columns" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_flex_content_columns_parent_id_idx" ON "_articles_v_blocks_flex_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_flex_content_columns_locales_locale_paren" ON "_articles_v_blocks_flex_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_flex_content_order_idx" ON "_articles_v_blocks_flex_content" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_flex_content_parent_id_idx" ON "_articles_v_blocks_flex_content" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_flex_content_path_idx" ON "_articles_v_blocks_flex_content" USING btree ("_path");
  ALTER TABLE "pages_blocks_testimonial_items" ADD CONSTRAINT "pages_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_items" ADD CONSTRAINT "_pages_v_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_testimonial_items" ADD CONSTRAINT "articles_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_testimonial_items" ADD CONSTRAINT "_articles_v_blocks_testimonial_items_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_archive_articles_og_image_id_media_id_fk" FOREIGN KEY ("archive_articles_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_archive_contacts_og_image_id_media_id_fk" FOREIGN KEY ("archive_contacts_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_archive_subjects_og_image_id_media_id_fk" FOREIGN KEY ("archive_subjects_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_archive_events_og_image_id_media_id_fk" FOREIGN KEY ("archive_events_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_testimonial_items_contact_idx" ON "pages_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "pages_rels_events_id_idx" ON "pages_rels" USING btree ("events_id");
  CREATE INDEX "_pages_v_blocks_testimonial_items_contact_idx" ON "_pages_v_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "_pages_v_rels_events_id_idx" ON "_pages_v_rels" USING btree ("events_id");
  CREATE INDEX "articles_blocks_testimonial_items_contact_idx" ON "articles_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "articles_rels_events_id_idx" ON "articles_rels" USING btree ("events_id");
  CREATE INDEX "_articles_v_blocks_testimonial_items_contact_idx" ON "_articles_v_blocks_testimonial_items" USING btree ("contact_id");
  CREATE INDEX "_articles_v_rels_events_id_idx" ON "_articles_v_rels" USING btree ("events_id");
  CREATE INDEX "contacts_rels_contacts_id_idx" ON "contacts_rels" USING btree ("contacts_id");
  CREATE INDEX "contacts_rels_events_id_idx" ON "contacts_rels" USING btree ("events_id");
  CREATE INDEX "subjects_rels_events_id_idx" ON "subjects_rels" USING btree ("events_id");
  CREATE INDEX "subjects_rels_subjects_id_idx" ON "subjects_rels" USING btree ("subjects_id");
  CREATE INDEX "find_more_rels_contacts_id_idx" ON "find_more_rels" USING btree ("contacts_id");
  CREATE INDEX "find_more_rels_events_id_idx" ON "find_more_rels" USING btree ("events_id");
  CREATE INDEX "find_more_rels_subjects_id_idx" ON "find_more_rels" USING btree ("subjects_id");
  CREATE INDEX "website_settings_archive_articles_archive_articles_og_im_idx" ON "website_settings" USING btree ("archive_articles_og_image_id");
  CREATE INDEX "website_settings_archive_contacts_archive_contacts_og_im_idx" ON "website_settings" USING btree ("archive_contacts_og_image_id");
  CREATE INDEX "website_settings_archive_subjects_archive_subjects_og_im_idx" ON "website_settings" USING btree ("archive_subjects_og_image_id");
  CREATE INDEX "website_settings_archive_events_archive_events_og_image_idx" ON "website_settings" USING btree ("archive_events_og_image_id");
  ALTER TABLE "pages_blocks_latest_articles" DROP COLUMN "view_all_url";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "url";
  ALTER TABLE "_pages_v_blocks_latest_articles" DROP COLUMN "view_all_url";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "url";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_flex_content_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_flex_content_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_flex_content" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_flex_content_columns" CASCADE;
  DROP TABLE "pages_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "pages_blocks_flex_content" CASCADE;
  DROP TABLE "_pages_v_blocks_flex_content_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_flex_content" CASCADE;
  DROP TABLE "articles_blocks_flex_content_columns" CASCADE;
  DROP TABLE "articles_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "articles_blocks_flex_content" CASCADE;
  DROP TABLE "_articles_v_blocks_flex_content_columns" CASCADE;
  DROP TABLE "_articles_v_blocks_flex_content_columns_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_flex_content" CASCADE;
  ALTER TABLE "pages_blocks_testimonial_items" DROP CONSTRAINT "pages_blocks_testimonial_items_contact_id_contacts_id_fk";
  
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_events_fk";
  
  ALTER TABLE "_pages_v_blocks_testimonial_items" DROP CONSTRAINT "_pages_v_blocks_testimonial_items_contact_id_contacts_id_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_events_fk";
  
  ALTER TABLE "articles_blocks_testimonial_items" DROP CONSTRAINT "articles_blocks_testimonial_items_contact_id_contacts_id_fk";
  
  ALTER TABLE "articles_rels" DROP CONSTRAINT "articles_rels_events_fk";
  
  ALTER TABLE "_articles_v_blocks_testimonial_items" DROP CONSTRAINT "_articles_v_blocks_testimonial_items_contact_id_contacts_id_fk";
  
  ALTER TABLE "_articles_v_rels" DROP CONSTRAINT "_articles_v_rels_events_fk";
  
  ALTER TABLE "contacts_rels" DROP CONSTRAINT "contacts_rels_contacts_fk";
  
  ALTER TABLE "contacts_rels" DROP CONSTRAINT "contacts_rels_events_fk";
  
  ALTER TABLE "subjects_rels" DROP CONSTRAINT "subjects_rels_events_fk";
  
  ALTER TABLE "subjects_rels" DROP CONSTRAINT "subjects_rels_subjects_fk";
  
  ALTER TABLE "find_more_rels" DROP CONSTRAINT "find_more_rels_contacts_fk";
  
  ALTER TABLE "find_more_rels" DROP CONSTRAINT "find_more_rels_events_fk";
  
  ALTER TABLE "find_more_rels" DROP CONSTRAINT "find_more_rels_subjects_fk";
  
  ALTER TABLE "website_settings" DROP CONSTRAINT "website_settings_archive_articles_og_image_id_media_id_fk";
  
  ALTER TABLE "website_settings" DROP CONSTRAINT "website_settings_archive_contacts_og_image_id_media_id_fk";
  
  ALTER TABLE "website_settings" DROP CONSTRAINT "website_settings_archive_subjects_og_image_id_media_id_fk";
  
  ALTER TABLE "website_settings" DROP CONSTRAINT "website_settings_archive_events_og_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_testimonial_items_contact_idx";
  DROP INDEX "pages_rels_events_id_idx";
  DROP INDEX "_pages_v_blocks_testimonial_items_contact_idx";
  DROP INDEX "_pages_v_rels_events_id_idx";
  DROP INDEX "articles_blocks_testimonial_items_contact_idx";
  DROP INDEX "articles_rels_events_id_idx";
  DROP INDEX "_articles_v_blocks_testimonial_items_contact_idx";
  DROP INDEX "_articles_v_rels_events_id_idx";
  DROP INDEX "contacts_rels_contacts_id_idx";
  DROP INDEX "contacts_rels_events_id_idx";
  DROP INDEX "subjects_rels_events_id_idx";
  DROP INDEX "subjects_rels_subjects_id_idx";
  DROP INDEX "find_more_rels_contacts_id_idx";
  DROP INDEX "find_more_rels_events_id_idx";
  DROP INDEX "find_more_rels_subjects_id_idx";
  DROP INDEX "website_settings_archive_articles_archive_articles_og_im_idx";
  DROP INDEX "website_settings_archive_contacts_archive_contacts_og_im_idx";
  DROP INDEX "website_settings_archive_subjects_archive_subjects_og_im_idx";
  DROP INDEX "website_settings_archive_events_archive_events_og_image_idx";
  ALTER TABLE "pages_blocks_compact_card" ALTER COLUMN "link_type" SET DEFAULT 'custom';
  ALTER TABLE "_pages_v_blocks_compact_card" ALTER COLUMN "link_type" SET DEFAULT 'custom';
  ALTER TABLE "pages_blocks_latest_articles" ADD COLUMN "view_all_url" varchar DEFAULT '/archive/clanky';
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "url" varchar;
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD COLUMN "view_all_url" varchar DEFAULT '/archive/clanky';
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "url" varchar;
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "link_type";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "link_new_tab";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "link_url";
  ALTER TABLE "pages_blocks_testimonial_items" DROP COLUMN "source";
  ALTER TABLE "pages_blocks_testimonial_items" DROP COLUMN "contact_id";
  ALTER TABLE "pages_rels" DROP COLUMN "events_id";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "link_type";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "link_new_tab";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "link_url";
  ALTER TABLE "_pages_v_blocks_testimonial_items" DROP COLUMN "source";
  ALTER TABLE "_pages_v_blocks_testimonial_items" DROP COLUMN "contact_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "events_id";
  ALTER TABLE "articles_blocks_testimonial_items" DROP COLUMN "source";
  ALTER TABLE "articles_blocks_testimonial_items" DROP COLUMN "contact_id";
  ALTER TABLE "articles_rels" DROP COLUMN "events_id";
  ALTER TABLE "_articles_v_blocks_testimonial_items" DROP COLUMN "source";
  ALTER TABLE "_articles_v_blocks_testimonial_items" DROP COLUMN "contact_id";
  ALTER TABLE "_articles_v_rels" DROP COLUMN "events_id";
  ALTER TABLE "contacts_rels" DROP COLUMN "contacts_id";
  ALTER TABLE "contacts_rels" DROP COLUMN "events_id";
  ALTER TABLE "subjects_rels" DROP COLUMN "events_id";
  ALTER TABLE "subjects_rels" DROP COLUMN "subjects_id";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "search_group_events";
  ALTER TABLE "find_more_rels" DROP COLUMN "contacts_id";
  ALTER TABLE "find_more_rels" DROP COLUMN "events_id";
  ALTER TABLE "find_more_rels" DROP COLUMN "subjects_id";
  ALTER TABLE "website_settings" DROP COLUMN "archive_articles_og_image_id";
  ALTER TABLE "website_settings" DROP COLUMN "archive_contacts_og_image_id";
  ALTER TABLE "website_settings" DROP COLUMN "archive_subjects_og_image_id";
  ALTER TABLE "website_settings" DROP COLUMN "archive_events_og_image_id";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_articles_meta_title";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_articles_meta_description";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_contacts_meta_title";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_contacts_meta_description";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_subjects_meta_title";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_subjects_meta_description";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_events_meta_title";
  ALTER TABLE "website_settings_locales" DROP COLUMN "archive_events_meta_description";
  DROP TYPE "public"."enum_pages_blocks_flex_content_style";
  DROP TYPE "public"."enum_pages_blocks_flex_content_padding";
  DROP TYPE "public"."enum_pages_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum_pages_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum_pages_blocks_quick_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_testimonial_items_source";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_style";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_padding";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum__pages_v_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_items_source";
  DROP TYPE "public"."enum_articles_blocks_flex_content_style";
  DROP TYPE "public"."enum_articles_blocks_flex_content_padding";
  DROP TYPE "public"."enum_articles_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum_articles_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum_articles_blocks_testimonial_items_source";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_style";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_padding";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_column_gap";
  DROP TYPE "public"."enum__articles_v_blocks_flex_content_row_gap";
  DROP TYPE "public"."enum__articles_v_blocks_testimonial_items_source";`)
}
