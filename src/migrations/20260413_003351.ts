import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_pages_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TYPE "public"."enum_pages_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TYPE "public"."enum__pages_v_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TYPE "public"."enum_articles_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TYPE "public"."enum__articles_v_blocks_notice_card_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_link_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_event_list_events_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_image_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_gallery_display_mode" AS ENUM('grid', 'carousel');
  CREATE TABLE "pages_blocks_quick_links_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_pages_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_notice_card_cards_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon_id" integer,
  	"link_type" "enum_pages_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_pages_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_event_list_events_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_link_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum__pages_v_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_notice_card_cards_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon_id" integer,
  	"link_type" "enum__pages_v_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum__pages_v_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_link_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_articles_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "articles_blocks_notice_card_cards_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon_id" integer,
  	"link_type" "enum_articles_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_link_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum_articles_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "articles_blocks_event_list_events_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_articles_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_image_link_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_notice_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum__articles_v_blocks_notice_card_cards_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_notice_card_cards_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_notice_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon_id" integer,
  	"link_type" "enum__articles_v_blocks_link_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_link_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_icon_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_icon_card_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"enable_link" boolean DEFAULT false,
  	"link_type" "enum__articles_v_blocks_event_list_events_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_event_list_events_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_month_headings" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_image_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__articles_v_blocks_image_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_image_link_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_quick_links_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_quick_links_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quick_links_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quick_links_items_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_quick_links_items" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items_locales" CASCADE;
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "url" varchar;
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "variant" "enum_pages_blocks_quick_links_variant" DEFAULT 'image';
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "image_id" integer;
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "display_mode" "enum_pages_blocks_gallery_display_mode" DEFAULT 'grid';
  ALTER TABLE "pages_blocks_feature_card_locales" ADD COLUMN "content" jsonb;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "url" varchar;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "variant" "enum__pages_v_blocks_quick_links_variant" DEFAULT 'image';
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "image_id" integer;
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "display_mode" "enum__pages_v_blocks_gallery_display_mode" DEFAULT 'grid';
  ALTER TABLE "_pages_v_blocks_feature_card_locales" ADD COLUMN "content" jsonb;
  ALTER TABLE "articles_blocks_gallery" ADD COLUMN "display_mode" "enum_articles_blocks_gallery_display_mode" DEFAULT 'grid';
  ALTER TABLE "articles_blocks_feature_card_locales" ADD COLUMN "content" jsonb;
  ALTER TABLE "_articles_v_blocks_gallery" ADD COLUMN "display_mode" "enum__articles_v_blocks_gallery_display_mode" DEFAULT 'grid';
  ALTER TABLE "_articles_v_blocks_feature_card_locales" ADD COLUMN "content" jsonb;
  ALTER TABLE "subjects_blocks_gallery" ADD COLUMN "display_mode" "enum_subjects_blocks_gallery_display_mode" DEFAULT 'grid';
  ALTER TABLE "pages_blocks_quick_links_locales" ADD CONSTRAINT "pages_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_notice_card_cards" ADD CONSTRAINT "pages_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_notice_card_cards" ADD CONSTRAINT "pages_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_notice_card_cards_locales" ADD CONSTRAINT "pages_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_notice_card" ADD CONSTRAINT "pages_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card" ADD CONSTRAINT "pages_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card" ADD CONSTRAINT "pages_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card" ADD CONSTRAINT "pages_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card_locales" ADD CONSTRAINT "pages_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_card" ADD CONSTRAINT "pages_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_card" ADD CONSTRAINT "pages_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_card_locales" ADD CONSTRAINT "pages_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events" ADD CONSTRAINT "pages_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_locales" ADD CONSTRAINT "pages_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list" ADD CONSTRAINT "pages_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_link" ADD CONSTRAINT "pages_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_link" ADD CONSTRAINT "pages_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_link_locales" ADD CONSTRAINT "pages_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_locales" ADD CONSTRAINT "_pages_v_blocks_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD CONSTRAINT "_pages_v_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD CONSTRAINT "_pages_v_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notice_card_cards_locales" ADD CONSTRAINT "_pages_v_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_notice_card" ADD CONSTRAINT "_pages_v_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card" ADD CONSTRAINT "_pages_v_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card" ADD CONSTRAINT "_pages_v_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card" ADD CONSTRAINT "_pages_v_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card_locales" ADD CONSTRAINT "_pages_v_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_card" ADD CONSTRAINT "_pages_v_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_card" ADD CONSTRAINT "_pages_v_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_card_locales" ADD CONSTRAINT "_pages_v_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events" ADD CONSTRAINT "_pages_v_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_locales" ADD CONSTRAINT "_pages_v_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list" ADD CONSTRAINT "_pages_v_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_link" ADD CONSTRAINT "_pages_v_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_link" ADD CONSTRAINT "_pages_v_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_link_locales" ADD CONSTRAINT "_pages_v_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_notice_card_cards" ADD CONSTRAINT "articles_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_notice_card_cards" ADD CONSTRAINT "articles_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_notice_card_cards_locales" ADD CONSTRAINT "articles_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_notice_card" ADD CONSTRAINT "articles_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_link_card" ADD CONSTRAINT "articles_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_link_card" ADD CONSTRAINT "articles_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_link_card" ADD CONSTRAINT "articles_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_link_card_locales" ADD CONSTRAINT "articles_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_icon_card" ADD CONSTRAINT "articles_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_icon_card" ADD CONSTRAINT "articles_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_icon_card_locales" ADD CONSTRAINT "articles_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_event_list_events" ADD CONSTRAINT "articles_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_event_list_events_locales" ADD CONSTRAINT "articles_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_event_list" ADD CONSTRAINT "articles_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_image_link" ADD CONSTRAINT "articles_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_image_link" ADD CONSTRAINT "articles_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_image_link_locales" ADD CONSTRAINT "articles_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD CONSTRAINT "_articles_v_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD CONSTRAINT "_articles_v_blocks_notice_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_notice_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_notice_card_cards_locales" ADD CONSTRAINT "_articles_v_blocks_notice_card_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_notice_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_notice_card" ADD CONSTRAINT "_articles_v_blocks_notice_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_link_card" ADD CONSTRAINT "_articles_v_blocks_link_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_link_card" ADD CONSTRAINT "_articles_v_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_link_card" ADD CONSTRAINT "_articles_v_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_link_card_locales" ADD CONSTRAINT "_articles_v_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_icon_card" ADD CONSTRAINT "_articles_v_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_icon_card" ADD CONSTRAINT "_articles_v_blocks_icon_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_icon_card_locales" ADD CONSTRAINT "_articles_v_blocks_icon_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_icon_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_event_list_events" ADD CONSTRAINT "_articles_v_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_event_list_events_locales" ADD CONSTRAINT "_articles_v_blocks_event_list_events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_event_list" ADD CONSTRAINT "_articles_v_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_image_link" ADD CONSTRAINT "_articles_v_blocks_image_link_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_image_link" ADD CONSTRAINT "_articles_v_blocks_image_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_image_link_locales" ADD CONSTRAINT "_articles_v_blocks_image_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_image_link"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_quick_links_locales_locale_parent_id_unique" ON "pages_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_notice_card_cards_order_idx" ON "pages_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_notice_card_cards_parent_id_idx" ON "pages_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_notice_card_cards_icon_idx" ON "pages_blocks_notice_card_cards" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pages_blocks_notice_card_cards_locales_locale_parent_id_uniq" ON "pages_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_notice_card_order_idx" ON "pages_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_notice_card_parent_id_idx" ON "pages_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_notice_card_path_idx" ON "pages_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_link_card_order_idx" ON "pages_blocks_link_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_card_parent_id_idx" ON "pages_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_card_path_idx" ON "pages_blocks_link_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_link_card_image_idx" ON "pages_blocks_link_card" USING btree ("image_id");
  CREATE INDEX "pages_blocks_link_card_icon_idx" ON "pages_blocks_link_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pages_blocks_link_card_locales_locale_parent_id_unique" ON "pages_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_icon_card_order_idx" ON "pages_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_card_parent_id_idx" ON "pages_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_card_path_idx" ON "pages_blocks_icon_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_icon_card_icon_idx" ON "pages_blocks_icon_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pages_blocks_icon_card_locales_locale_parent_id_unique" ON "pages_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_order_idx" ON "pages_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_parent_id_idx" ON "pages_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_event_list_events_locales_locale_parent_id_uniq" ON "pages_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_event_list_order_idx" ON "pages_blocks_event_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_parent_id_idx" ON "pages_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_path_idx" ON "pages_blocks_event_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_link_order_idx" ON "pages_blocks_image_link" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_link_parent_id_idx" ON "pages_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_link_path_idx" ON "pages_blocks_image_link" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_link_image_idx" ON "pages_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_image_link_locales_locale_parent_id_unique" ON "pages_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quick_links_locales_locale_parent_id_unique" ON "_pages_v_blocks_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_notice_card_cards_order_idx" ON "_pages_v_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_notice_card_cards_parent_id_idx" ON "_pages_v_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_notice_card_cards_icon_idx" ON "_pages_v_blocks_notice_card_cards" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_notice_card_cards_locales_locale_parent_id_u" ON "_pages_v_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_notice_card_order_idx" ON "_pages_v_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_notice_card_parent_id_idx" ON "_pages_v_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_notice_card_path_idx" ON "_pages_v_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_link_card_order_idx" ON "_pages_v_blocks_link_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_card_parent_id_idx" ON "_pages_v_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_path_idx" ON "_pages_v_blocks_link_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_link_card_image_idx" ON "_pages_v_blocks_link_card" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_link_card_icon_idx" ON "_pages_v_blocks_link_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_card_locales_locale_parent_id_unique" ON "_pages_v_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_card_order_idx" ON "_pages_v_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_card_parent_id_idx" ON "_pages_v_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_card_path_idx" ON "_pages_v_blocks_icon_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_icon_card_icon_idx" ON "_pages_v_blocks_icon_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_icon_card_locales_locale_parent_id_unique" ON "_pages_v_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_order_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_parent_id_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_event_list_events_locales_locale_parent_id_u" ON "_pages_v_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_order_idx" ON "_pages_v_blocks_event_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_parent_id_idx" ON "_pages_v_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_path_idx" ON "_pages_v_blocks_event_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_link_order_idx" ON "_pages_v_blocks_image_link" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_link_parent_id_idx" ON "_pages_v_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_link_path_idx" ON "_pages_v_blocks_image_link" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_link_image_idx" ON "_pages_v_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_image_link_locales_locale_parent_id_unique" ON "_pages_v_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_notice_card_cards_order_idx" ON "articles_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "articles_blocks_notice_card_cards_parent_id_idx" ON "articles_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_notice_card_cards_icon_idx" ON "articles_blocks_notice_card_cards" USING btree ("icon_id");
  CREATE UNIQUE INDEX "articles_blocks_notice_card_cards_locales_locale_parent_id_u" ON "articles_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_notice_card_order_idx" ON "articles_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "articles_blocks_notice_card_parent_id_idx" ON "articles_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_notice_card_path_idx" ON "articles_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "articles_blocks_link_card_order_idx" ON "articles_blocks_link_card" USING btree ("_order");
  CREATE INDEX "articles_blocks_link_card_parent_id_idx" ON "articles_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_link_card_path_idx" ON "articles_blocks_link_card" USING btree ("_path");
  CREATE INDEX "articles_blocks_link_card_image_idx" ON "articles_blocks_link_card" USING btree ("image_id");
  CREATE INDEX "articles_blocks_link_card_icon_idx" ON "articles_blocks_link_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "articles_blocks_link_card_locales_locale_parent_id_unique" ON "articles_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_icon_card_order_idx" ON "articles_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "articles_blocks_icon_card_parent_id_idx" ON "articles_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_icon_card_path_idx" ON "articles_blocks_icon_card" USING btree ("_path");
  CREATE INDEX "articles_blocks_icon_card_icon_idx" ON "articles_blocks_icon_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "articles_blocks_icon_card_locales_locale_parent_id_unique" ON "articles_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_event_list_events_order_idx" ON "articles_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "articles_blocks_event_list_events_parent_id_idx" ON "articles_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_event_list_events_locales_locale_parent_id_u" ON "articles_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_event_list_order_idx" ON "articles_blocks_event_list" USING btree ("_order");
  CREATE INDEX "articles_blocks_event_list_parent_id_idx" ON "articles_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_event_list_path_idx" ON "articles_blocks_event_list" USING btree ("_path");
  CREATE INDEX "articles_blocks_image_link_order_idx" ON "articles_blocks_image_link" USING btree ("_order");
  CREATE INDEX "articles_blocks_image_link_parent_id_idx" ON "articles_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_image_link_path_idx" ON "articles_blocks_image_link" USING btree ("_path");
  CREATE INDEX "articles_blocks_image_link_image_idx" ON "articles_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "articles_blocks_image_link_locales_locale_parent_id_unique" ON "articles_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_notice_card_cards_order_idx" ON "_articles_v_blocks_notice_card_cards" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_notice_card_cards_parent_id_idx" ON "_articles_v_blocks_notice_card_cards" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_notice_card_cards_icon_idx" ON "_articles_v_blocks_notice_card_cards" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_notice_card_cards_locales_locale_parent_i" ON "_articles_v_blocks_notice_card_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_notice_card_order_idx" ON "_articles_v_blocks_notice_card" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_notice_card_parent_id_idx" ON "_articles_v_blocks_notice_card" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_notice_card_path_idx" ON "_articles_v_blocks_notice_card" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_link_card_order_idx" ON "_articles_v_blocks_link_card" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_link_card_parent_id_idx" ON "_articles_v_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_link_card_path_idx" ON "_articles_v_blocks_link_card" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_link_card_image_idx" ON "_articles_v_blocks_link_card" USING btree ("image_id");
  CREATE INDEX "_articles_v_blocks_link_card_icon_idx" ON "_articles_v_blocks_link_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_link_card_locales_locale_parent_id_unique" ON "_articles_v_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_icon_card_order_idx" ON "_articles_v_blocks_icon_card" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_icon_card_parent_id_idx" ON "_articles_v_blocks_icon_card" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_icon_card_path_idx" ON "_articles_v_blocks_icon_card" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_icon_card_icon_idx" ON "_articles_v_blocks_icon_card" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_icon_card_locales_locale_parent_id_unique" ON "_articles_v_blocks_icon_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_event_list_events_order_idx" ON "_articles_v_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_event_list_events_parent_id_idx" ON "_articles_v_blocks_event_list_events" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_event_list_events_locales_locale_parent_i" ON "_articles_v_blocks_event_list_events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_event_list_order_idx" ON "_articles_v_blocks_event_list" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_event_list_parent_id_idx" ON "_articles_v_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_event_list_path_idx" ON "_articles_v_blocks_event_list" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_image_link_order_idx" ON "_articles_v_blocks_image_link" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_image_link_parent_id_idx" ON "_articles_v_blocks_image_link" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_image_link_path_idx" ON "_articles_v_blocks_image_link" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_image_link_image_idx" ON "_articles_v_blocks_image_link" USING btree ("image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_image_link_locales_locale_parent_id_uniqu" ON "_articles_v_blocks_image_link_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_quick_links_image_idx" ON "pages_blocks_quick_links" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_quick_links_image_idx" ON "_pages_v_blocks_quick_links" USING btree ("image_id");
  ALTER TABLE "pages_blocks_feature_card" DROP COLUMN "tag";
  ALTER TABLE "pages_blocks_feature_card_locales" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_feature_card_locales" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_feature_card_locales" DROP COLUMN "custom_tag";
  ALTER TABLE "_pages_v_blocks_feature_card" DROP COLUMN "tag";
  ALTER TABLE "_pages_v_blocks_feature_card_locales" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_feature_card_locales" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_feature_card_locales" DROP COLUMN "custom_tag";
  ALTER TABLE "articles_blocks_feature_card" DROP COLUMN "tag";
  ALTER TABLE "articles_blocks_feature_card_locales" DROP COLUMN "title";
  ALTER TABLE "articles_blocks_feature_card_locales" DROP COLUMN "description";
  ALTER TABLE "articles_blocks_feature_card_locales" DROP COLUMN "custom_tag";
  ALTER TABLE "_articles_v_blocks_feature_card" DROP COLUMN "tag";
  ALTER TABLE "_articles_v_blocks_feature_card_locales" DROP COLUMN "title";
  ALTER TABLE "_articles_v_blocks_feature_card_locales" DROP COLUMN "description";
  ALTER TABLE "_articles_v_blocks_feature_card_locales" DROP COLUMN "custom_tag";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_variant";
  DROP TYPE "public"."enum_pages_blocks_feature_card_tag";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_variant";
  DROP TYPE "public"."enum__pages_v_blocks_feature_card_tag";
  DROP TYPE "public"."enum_articles_blocks_feature_card_tag";
  DROP TYPE "public"."enum__articles_v_blocks_feature_card_tag";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_quick_links_items_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_pages_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TABLE "pages_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"variant" "enum_pages_blocks_quick_links_items_variant" DEFAULT 'image',
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_quick_links_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"variant" "enum__pages_v_blocks_quick_links_items_variant" DEFAULT 'image',
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quick_links_items_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_notice_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_notice_card_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_notice_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_link_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_link_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_icon_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_icon_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_event_list_events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_image_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_image_link_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_quick_links_locales" CASCADE;
  DROP TABLE "pages_blocks_notice_card_cards" CASCADE;
  DROP TABLE "pages_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_notice_card" CASCADE;
  DROP TABLE "pages_blocks_link_card" CASCADE;
  DROP TABLE "pages_blocks_link_card_locales" CASCADE;
  DROP TABLE "pages_blocks_icon_card" CASCADE;
  DROP TABLE "pages_blocks_icon_card_locales" CASCADE;
  DROP TABLE "pages_blocks_event_list_events" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "pages_blocks_event_list" CASCADE;
  DROP TABLE "pages_blocks_image_link" CASCADE;
  DROP TABLE "pages_blocks_image_link_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_notice_card_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_notice_card" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_card" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_card_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list" CASCADE;
  DROP TABLE "_pages_v_blocks_image_link" CASCADE;
  DROP TABLE "_pages_v_blocks_image_link_locales" CASCADE;
  DROP TABLE "articles_blocks_notice_card_cards" CASCADE;
  DROP TABLE "articles_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "articles_blocks_notice_card" CASCADE;
  DROP TABLE "articles_blocks_link_card" CASCADE;
  DROP TABLE "articles_blocks_link_card_locales" CASCADE;
  DROP TABLE "articles_blocks_icon_card" CASCADE;
  DROP TABLE "articles_blocks_icon_card_locales" CASCADE;
  DROP TABLE "articles_blocks_event_list_events" CASCADE;
  DROP TABLE "articles_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "articles_blocks_event_list" CASCADE;
  DROP TABLE "articles_blocks_image_link" CASCADE;
  DROP TABLE "articles_blocks_image_link_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_notice_card_cards" CASCADE;
  DROP TABLE "_articles_v_blocks_notice_card_cards_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_notice_card" CASCADE;
  DROP TABLE "_articles_v_blocks_link_card" CASCADE;
  DROP TABLE "_articles_v_blocks_link_card_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_icon_card" CASCADE;
  DROP TABLE "_articles_v_blocks_icon_card_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_event_list_events" CASCADE;
  DROP TABLE "_articles_v_blocks_event_list_events_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_event_list" CASCADE;
  DROP TABLE "_articles_v_blocks_image_link" CASCADE;
  DROP TABLE "_articles_v_blocks_image_link_locales" CASCADE;
  ALTER TABLE "pages_blocks_quick_links" DROP CONSTRAINT "pages_blocks_quick_links_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_quick_links" DROP CONSTRAINT "_pages_v_blocks_quick_links_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_quick_links_image_idx";
  DROP INDEX "_pages_v_blocks_quick_links_image_idx";
  ALTER TABLE "pages_blocks_feature_card" ADD COLUMN "tag" "enum_pages_blocks_feature_card_tag" DEFAULT 'none';
  ALTER TABLE "pages_blocks_feature_card_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_blocks_feature_card_locales" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_feature_card_locales" ADD COLUMN "custom_tag" varchar;
  ALTER TABLE "_pages_v_blocks_feature_card" ADD COLUMN "tag" "enum__pages_v_blocks_feature_card_tag" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_feature_card_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_blocks_feature_card_locales" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_feature_card_locales" ADD COLUMN "custom_tag" varchar;
  ALTER TABLE "articles_blocks_feature_card" ADD COLUMN "tag" "enum_articles_blocks_feature_card_tag" DEFAULT 'none';
  ALTER TABLE "articles_blocks_feature_card_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "articles_blocks_feature_card_locales" ADD COLUMN "description" varchar;
  ALTER TABLE "articles_blocks_feature_card_locales" ADD COLUMN "custom_tag" varchar;
  ALTER TABLE "_articles_v_blocks_feature_card" ADD COLUMN "tag" "enum__articles_v_blocks_feature_card_tag" DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_feature_card_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "_articles_v_blocks_feature_card_locales" ADD COLUMN "description" varchar;
  ALTER TABLE "_articles_v_blocks_feature_card_locales" ADD COLUMN "custom_tag" varchar;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items_locales" ADD CONSTRAINT "pages_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items_locales" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_quick_links_items_order_idx" ON "pages_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_items_parent_id_idx" ON "pages_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_items_image_idx" ON "pages_blocks_quick_links_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_quick_links_items_locales_locale_parent_id_uniq" ON "pages_blocks_quick_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_order_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_items_parent_id_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_image_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quick_links_items_locales_locale_parent_id_u" ON "_pages_v_blocks_quick_links_items_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "url";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "variant";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "image_id";
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "display_mode";
  ALTER TABLE "pages_blocks_feature_card_locales" DROP COLUMN "content";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "url";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "variant";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "image_id";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "display_mode";
  ALTER TABLE "_pages_v_blocks_feature_card_locales" DROP COLUMN "content";
  ALTER TABLE "articles_blocks_gallery" DROP COLUMN "display_mode";
  ALTER TABLE "articles_blocks_feature_card_locales" DROP COLUMN "content";
  ALTER TABLE "_articles_v_blocks_gallery" DROP COLUMN "display_mode";
  ALTER TABLE "_articles_v_blocks_feature_card_locales" DROP COLUMN "content";
  ALTER TABLE "subjects_blocks_gallery" DROP COLUMN "display_mode";
  DROP TYPE "public"."enum_pages_blocks_quick_links_variant";
  DROP TYPE "public"."enum_pages_blocks_gallery_display_mode";
  DROP TYPE "public"."enum_pages_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_link_card_link_type";
  DROP TYPE "public"."enum_pages_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum_pages_blocks_image_link_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_variant";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_display_mode";
  DROP TYPE "public"."enum__pages_v_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_link_card_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_image_link_link_type";
  DROP TYPE "public"."enum_articles_blocks_gallery_display_mode";
  DROP TYPE "public"."enum_articles_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum_articles_blocks_link_card_link_type";
  DROP TYPE "public"."enum_articles_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum_articles_blocks_image_link_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_gallery_display_mode";
  DROP TYPE "public"."enum__articles_v_blocks_notice_card_cards_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_link_card_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_event_list_events_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_image_link_link_type";
  DROP TYPE "public"."enum_subjects_blocks_gallery_display_mode";`)
}
