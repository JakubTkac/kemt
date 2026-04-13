import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_pages_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__pages_v_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_articles_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__articles_v_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_gallery_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_events_color" AS ENUM('primary', 'dark', 'lightGray', 'red', 'blue', 'green', 'purple', 'pink', 'custom');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_color" AS ENUM('primary', 'dark', 'lightGray', 'red', 'blue', 'green', 'purple', 'pink', 'custom');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('sk', 'en');
  ALTER TYPE "public"."enum_pages_page_type" ADD VALUE 'eventIndex';
  ALTER TYPE "public"."enum_pages_page_type" ADD VALUE 'eventDetail';
  ALTER TYPE "public"."enum__pages_v_version_page_type" ADD VALUE 'eventIndex';
  ALTER TYPE "public"."enum__pages_v_version_page_type" ADD VALUE 'eventDetail';
  CREATE TABLE "pages_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );

  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );

  CREATE TABLE "pages_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );

  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_pages_v_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "articles_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );

  CREATE TABLE "articles_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );

  CREATE TABLE "articles_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"block_name" varchar
  );

  CREATE TABLE "_articles_v_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );

  CREATE TABLE "_articles_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "_articles_v_blocks_calendar_view" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_selector" boolean DEFAULT true,
  	"show_fullscreen_button" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );

  CREATE TABLE "calendars" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "calendars_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"calendar_id" integer,
  	"color" "enum_events_color" DEFAULT 'primary',
  	"custom_color" varchar,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"all_day" boolean DEFAULT true,
  	"start_time" varchar,
  	"end_time" varchar,
  	"related_article_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );

  CREATE TABLE "events_locales" (
  	"title" varchar,
  	"description" jsonb,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "events_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"contacts_id" integer,
  	"subjects_id" integer
  );

  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_calendar_id" integer,
  	"version_color" "enum__events_v_version_color" DEFAULT 'primary',
  	"version_custom_color" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_all_day" boolean DEFAULT true,
  	"version_start_time" varchar,
  	"version_end_time" varchar,
  	"version_related_article_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );

  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar,
  	"version_description" jsonb,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  CREATE TABLE "_events_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"contacts_id" integer,
  	"subjects_id" integer
  );

  CREATE TABLE "event_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );

  CREATE TABLE "event_translations_locales" (
  	"breadcrumb" varchar DEFAULT 'Udalosti',
  	"date_label" varchar DEFAULT 'Dátum',
  	"time_label" varchar DEFAULT 'Čas',
  	"add_to_calendar" varchar DEFAULT 'Pridať do kalendára',
  	"related_article_heading" varchar DEFAULT 'Súvisiaci článok',
  	"related_contacts_heading" varchar DEFAULT 'Súvisiace kontakty',
  	"related_subjects_heading" varchar DEFAULT 'Súvisiace predmety',
  	"notifications_heading" varchar DEFAULT 'Notifikácie',
  	"notifications_description" varchar DEFAULT 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.',
  	"email_placeholder" varchar DEFAULT 'Zadajte e-mail',
  	"subscribe_button" varchar DEFAULT 'Odoberať udalosť',
  	"today_button" varchar DEFAULT 'Dnes',
  	"select_calendars" varchar DEFAULT 'Vyberte kalendáre',
  	"fullscreen_button" varchar DEFAULT 'Kalendár na celú obrazovku',
  	"event_singular" varchar DEFAULT 'udalosť',
  	"event_plural" varchar DEFAULT 'udalosti',
  	"day_names" varchar DEFAULT 'ne,po,ut,st,št,pi,so',
  	"month_names" varchar DEFAULT 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december',
  	"listing_heading" varchar DEFAULT 'Detailný kalendár udalostí',
  	"search_placeholder" varchar DEFAULT 'Hľadať udalosti...',
  	"no_results" varchar DEFAULT 'Žiadne udalosti.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );

  ALTER TABLE "pages_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "pages_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "columns" "enum_pages_blocks_gallery_columns" DEFAULT '3';
  ALTER TABLE "pages_blocks_notice_card" ADD COLUMN "variant" "enum_pages_blocks_notice_card_variant" DEFAULT 'default';
  ALTER TABLE "pages_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "columns" "enum__pages_v_blocks_gallery_columns" DEFAULT '3';
  ALTER TABLE "_pages_v_blocks_notice_card" ADD COLUMN "variant" "enum__pages_v_blocks_notice_card_variant" DEFAULT 'default';
  ALTER TABLE "_pages_v_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "articles_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "articles_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "articles_blocks_gallery" ADD COLUMN "columns" "enum_articles_blocks_gallery_columns" DEFAULT '3';
  ALTER TABLE "articles_blocks_notice_card" ADD COLUMN "variant" "enum_articles_blocks_notice_card_variant" DEFAULT 'default';
  ALTER TABLE "articles_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "_articles_v_blocks_gallery" ADD COLUMN "columns" "enum__articles_v_blocks_gallery_columns" DEFAULT '3';
  ALTER TABLE "_articles_v_blocks_notice_card" ADD COLUMN "variant" "enum__articles_v_blocks_notice_card_variant" DEFAULT 'default';
  ALTER TABLE "_articles_v_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "contacts" ADD COLUMN "locked" boolean DEFAULT false;
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "width" numeric;
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "height" numeric;
  ALTER TABLE "subjects_blocks_gallery" ADD COLUMN "columns" "enum_subjects_blocks_gallery_columns" DEFAULT '3';
  ALTER TABLE "subjects" ADD COLUMN "locked" boolean DEFAULT false;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "calendars_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_calendar_view" ADD CONSTRAINT "pages_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_calendar_view" ADD CONSTRAINT "_pages_v_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_timeline_items" ADD CONSTRAINT "articles_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_timeline" ADD CONSTRAINT "articles_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_calendar_view" ADD CONSTRAINT "articles_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_timeline_items" ADD CONSTRAINT "_articles_v_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_timeline" ADD CONSTRAINT "_articles_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_calendar_view" ADD CONSTRAINT "_articles_v_blocks_calendar_view_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "calendars_locales" ADD CONSTRAINT "calendars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_calendar_id_calendars_id_fk" FOREIGN KEY ("calendar_id") REFERENCES "public"."calendars"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_related_article_id_articles_id_fk" FOREIGN KEY ("related_article_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_calendar_id_calendars_id_fk" FOREIGN KEY ("version_calendar_id") REFERENCES "public"."calendars"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_related_article_id_articles_id_fk" FOREIGN KEY ("version_related_article_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_rels" ADD CONSTRAINT "_events_v_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "event_translations_locales" ADD CONSTRAINT "event_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."event_translations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_timeline_items_order_idx" ON "pages_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_items_parent_id_idx" ON "pages_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_calendar_view_order_idx" ON "pages_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "pages_blocks_calendar_view_parent_id_idx" ON "pages_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_calendar_view_path_idx" ON "pages_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_timeline_items_order_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_items_parent_id_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_calendar_view_order_idx" ON "_pages_v_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_calendar_view_parent_id_idx" ON "_pages_v_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_calendar_view_path_idx" ON "_pages_v_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "articles_blocks_timeline_items_order_idx" ON "articles_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_timeline_items_parent_id_idx" ON "articles_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_timeline_order_idx" ON "articles_blocks_timeline" USING btree ("_order");
  CREATE INDEX "articles_blocks_timeline_parent_id_idx" ON "articles_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_timeline_path_idx" ON "articles_blocks_timeline" USING btree ("_path");
  CREATE INDEX "articles_blocks_calendar_view_order_idx" ON "articles_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "articles_blocks_calendar_view_parent_id_idx" ON "articles_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_calendar_view_path_idx" ON "articles_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_timeline_items_order_idx" ON "_articles_v_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_timeline_items_parent_id_idx" ON "_articles_v_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_timeline_order_idx" ON "_articles_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_timeline_parent_id_idx" ON "_articles_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_timeline_path_idx" ON "_articles_v_blocks_timeline" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_calendar_view_order_idx" ON "_articles_v_blocks_calendar_view" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_calendar_view_parent_id_idx" ON "_articles_v_blocks_calendar_view" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_calendar_view_path_idx" ON "_articles_v_blocks_calendar_view" USING btree ("_path");
  CREATE INDEX "calendars_updated_at_idx" ON "calendars" USING btree ("updated_at");
  CREATE INDEX "calendars_created_at_idx" ON "calendars" USING btree ("created_at");
  CREATE UNIQUE INDEX "calendars_locales_locale_parent_id_unique" ON "calendars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_calendar_idx" ON "events" USING btree ("calendar_id");
  CREATE INDEX "events_related_article_idx" ON "events" USING btree ("related_article_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events_locales" USING btree ("slug","_locale");
  CREATE INDEX "events_meta_meta_image_idx" ON "events_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "events_locales_locale_parent_id_unique" ON "events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_rels_order_idx" ON "events_rels" USING btree ("order");
  CREATE INDEX "events_rels_parent_idx" ON "events_rels" USING btree ("parent_id");
  CREATE INDEX "events_rels_path_idx" ON "events_rels" USING btree ("path");
  CREATE INDEX "events_rels_contacts_id_idx" ON "events_rels" USING btree ("contacts_id");
  CREATE INDEX "events_rels_subjects_id_idx" ON "events_rels" USING btree ("subjects_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_calendar_idx" ON "_events_v" USING btree ("version_calendar_id");
  CREATE INDEX "_events_v_version_version_related_article_idx" ON "_events_v" USING btree ("version_related_article_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_snapshot_idx" ON "_events_v" USING btree ("snapshot");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "_events_v_autosave_idx" ON "_events_v" USING btree ("autosave");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v_locales" USING btree ("version_slug","_locale");
  CREATE INDEX "_events_v_version_meta_version_meta_image_idx" ON "_events_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE UNIQUE INDEX "_events_v_locales_locale_parent_id_unique" ON "_events_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_rels_order_idx" ON "_events_v_rels" USING btree ("order");
  CREATE INDEX "_events_v_rels_parent_idx" ON "_events_v_rels" USING btree ("parent_id");
  CREATE INDEX "_events_v_rels_path_idx" ON "_events_v_rels" USING btree ("path");
  CREATE INDEX "_events_v_rels_contacts_id_idx" ON "_events_v_rels" USING btree ("contacts_id");
  CREATE INDEX "_events_v_rels_subjects_id_idx" ON "_events_v_rels" USING btree ("subjects_id");
  CREATE UNIQUE INDEX "event_translations_locales_locale_parent_id_unique" ON "event_translations_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_calendars_fk" FOREIGN KEY ("calendars_id") REFERENCES "public"."calendars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_calendars_id_idx" ON "pages_rels" USING btree ("calendars_id");
  CREATE INDEX "_pages_v_rels_calendars_id_idx" ON "_pages_v_rels" USING btree ("calendars_id");
  CREATE INDEX "articles_rels_calendars_id_idx" ON "articles_rels" USING btree ("calendars_id");
  CREATE INDEX "_articles_v_rels_calendars_id_idx" ON "_articles_v_rels" USING btree ("calendars_id");
  CREATE INDEX "payload_locked_documents_rels_calendars_id_idx" ON "payload_locked_documents_rels" USING btree ("calendars_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  ALTER TABLE "pages_blocks_image" DROP COLUMN "size";
  ALTER TABLE "pages_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "pages_blocks_image" DROP COLUMN "focal_y";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "size";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "focal_y";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "size";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "focal_y";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "size";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "focal_y";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "size";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "focal_y";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "size";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "focal_x";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "focal_y";
  DROP TYPE "public"."enum_pages_blocks_image_size";
  DROP TYPE "public"."enum__pages_v_blocks_image_size";
  DROP TYPE "public"."enum_articles_blocks_image_size";
  DROP TYPE "public"."enum__articles_v_blocks_image_size";
  DROP TYPE "public"."enum_contacts_blocks_image_size";
  DROP TYPE "public"."enum_subjects_blocks_image_size";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum__pages_v_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum_articles_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum__articles_v_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum_contacts_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum_subjects_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
  ALTER TABLE "pages_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_timeline_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_timeline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_calendar_view" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "calendars" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "calendars_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "event_translations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "event_translations_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_calendar_view" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_items" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_calendar_view" CASCADE;
  DROP TABLE "articles_blocks_timeline_items" CASCADE;
  DROP TABLE "articles_blocks_timeline" CASCADE;
  DROP TABLE "articles_blocks_calendar_view" CASCADE;
  DROP TABLE "_articles_v_blocks_timeline_items" CASCADE;
  DROP TABLE "_articles_v_blocks_timeline" CASCADE;
  DROP TABLE "_articles_v_blocks_calendar_view" CASCADE;
  DROP TABLE "calendars" CASCADE;
  DROP TABLE "calendars_locales" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_locales" CASCADE;
  DROP TABLE "events_rels" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "_events_v_rels" CASCADE;
  DROP TABLE "event_translations" CASCADE;
  DROP TABLE "event_translations_locales" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_calendars_fk";

  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_calendars_fk";

  ALTER TABLE "articles_rels" DROP CONSTRAINT "articles_rels_calendars_fk";

  ALTER TABLE "_articles_v_rels" DROP CONSTRAINT "_articles_v_rels_calendars_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_calendars_fk";

  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_events_fk";

  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DATA TYPE text;
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum_pages_page_type";
  CREATE TYPE "public"."enum_pages_page_type" AS ENUM('default', 'home', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DEFAULT 'default'::"public"."enum_pages_page_type";
  ALTER TABLE "pages" ALTER COLUMN "page_type" SET DATA TYPE "public"."enum_pages_page_type" USING "page_type"::"public"."enum_pages_page_type";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DATA TYPE text;
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DEFAULT 'default'::text;
  DROP TYPE "public"."enum__pages_v_version_page_type";
  CREATE TYPE "public"."enum__pages_v_version_page_type" AS ENUM('default', 'home', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DEFAULT 'default'::"public"."enum__pages_v_version_page_type";
  ALTER TABLE "_pages_v" ALTER COLUMN "version_page_type" SET DATA TYPE "public"."enum__pages_v_version_page_type" USING "version_page_type"::"public"."enum__pages_v_version_page_type";
  DROP INDEX "pages_rels_calendars_id_idx";
  DROP INDEX "_pages_v_rels_calendars_id_idx";
  DROP INDEX "articles_rels_calendars_id_idx";
  DROP INDEX "_articles_v_rels_calendars_id_idx";
  DROP INDEX "payload_locked_documents_rels_calendars_id_idx";
  DROP INDEX "payload_locked_documents_rels_events_id_idx";
  ALTER TABLE "pages_blocks_image" ADD COLUMN "size" "enum_pages_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "pages_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "pages_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "size" "enum__pages_v_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "articles_blocks_image" ADD COLUMN "size" "enum_articles_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "articles_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "articles_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "size" "enum__articles_v_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "size" "enum_contacts_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "contacts_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "size" "enum_subjects_blocks_image_size" DEFAULT 'full';
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "focal_x" numeric;
  ALTER TABLE "subjects_blocks_image" ADD COLUMN "focal_y" numeric;
  ALTER TABLE "pages_blocks_image" DROP COLUMN "width";
  ALTER TABLE "pages_blocks_image" DROP COLUMN "height";
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "columns";
  ALTER TABLE "pages_blocks_notice_card" DROP COLUMN "variant";
  ALTER TABLE "pages_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "width";
  ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "height";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "columns";
  ALTER TABLE "_pages_v_blocks_notice_card" DROP COLUMN "variant";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "width";
  ALTER TABLE "articles_blocks_image" DROP COLUMN "height";
  ALTER TABLE "articles_blocks_gallery" DROP COLUMN "columns";
  ALTER TABLE "articles_blocks_notice_card" DROP COLUMN "variant";
  ALTER TABLE "articles_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "width";
  ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "height";
  ALTER TABLE "_articles_v_blocks_gallery" DROP COLUMN "columns";
  ALTER TABLE "_articles_v_blocks_notice_card" DROP COLUMN "variant";
  ALTER TABLE "_articles_v_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "width";
  ALTER TABLE "contacts_blocks_image" DROP COLUMN "height";
  ALTER TABLE "contacts" DROP COLUMN "locked";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "width";
  ALTER TABLE "subjects_blocks_image" DROP COLUMN "height";
  ALTER TABLE "subjects_blocks_gallery" DROP COLUMN "columns";
  ALTER TABLE "subjects" DROP COLUMN "locked";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "calendars_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "events_id";
  DROP TYPE "public"."enum_pages_blocks_gallery_columns";
  DROP TYPE "public"."enum_pages_blocks_notice_card_variant";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__pages_v_blocks_notice_card_variant";
  DROP TYPE "public"."enum_articles_blocks_gallery_columns";
  DROP TYPE "public"."enum_articles_blocks_notice_card_variant";
  DROP TYPE "public"."enum__articles_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__articles_v_blocks_notice_card_variant";
  DROP TYPE "public"."enum_subjects_blocks_gallery_columns";
  DROP TYPE "public"."enum_events_color";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_color";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum__events_v_published_locale";`)
}
