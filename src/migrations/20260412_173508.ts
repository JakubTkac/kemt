import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum_pages_blocks_container_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum__pages_v_blocks_container_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum_articles_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_articles_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum_articles_blocks_container_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum__articles_v_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_feature_card_tag" AS ENUM('none', 'new', 'recommended', 'popular', 'updated', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_feature_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_logo_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_logo_grid_columns" AS ENUM('3', '4', '5', '6', '7', '8');
  CREATE TYPE "public"."enum__articles_v_blocks_container_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum_contacts_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_button_link_style" AS ENUM('outline', 'primary', 'dark');
  CREATE TYPE "public"."enum_subjects_blocks_button_link_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_find_more_columns_links_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" "enum_pages_blocks_feature_card_tag" DEFAULT 'none',
  	"link_type" "enum_pages_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"custom_tag" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_pages_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100,
  	"lightness" numeric DEFAULT 50
  );
  
  CREATE TABLE "pages_blocks_bar_list_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"avatar_id" integer
  );
  
  CREATE TABLE "pages_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_color" "enum_pages_blocks_container_background_color" DEFAULT 'lightGray',
  	"custom_background_color" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" "enum__pages_v_blocks_feature_card_tag" DEFAULT 'none',
  	"link_type" "enum__pages_v_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"custom_tag" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__pages_v_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100,
  	"lightness" numeric DEFAULT 50,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_bar_list_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"avatar_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_color" "enum__pages_v_blocks_container_background_color" DEFAULT 'lightGray',
  	"custom_background_color" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" "enum_articles_blocks_feature_card_tag" DEFAULT 'none',
  	"link_type" "enum_articles_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_feature_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"custom_tag" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_articles_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "articles_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"columns" "enum_articles_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100,
  	"lightness" numeric DEFAULT 50
  );
  
  CREATE TABLE "articles_blocks_bar_list_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"avatar_id" integer
  );
  
  CREATE TABLE "articles_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_color" "enum_articles_blocks_container_background_color" DEFAULT 'lightGray',
  	"custom_background_color" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_feature_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" "enum__articles_v_blocks_feature_card_tag" DEFAULT 'none',
  	"link_type" "enum__articles_v_blocks_feature_card_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_feature_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"custom_tag" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_logo_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__articles_v_blocks_logo_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_logo_grid_items_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"columns" "enum__articles_v_blocks_logo_grid_columns" DEFAULT '8',
  	"grayscale" boolean DEFAULT true,
  	"show_descriptions" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_bar_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" numeric DEFAULT 100,
  	"lightness" numeric DEFAULT 50,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_bar_list_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_bar_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_testimonial_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"avatar_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_testimonial_items_locales" (
  	"name" varchar,
  	"subtitle" varchar,
  	"quote" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_container" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_color" "enum__articles_v_blocks_container_background_color" DEFAULT 'lightGray',
  	"custom_background_color" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_container_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "find_more_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_find_more_columns_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "find_more_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "find_more" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "find_more_locales" (
  	"heading" varchar DEFAULT 'Zistiť viac' NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "find_more_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "website_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"department_name" varchar DEFAULT 'KPS' NOT NULL,
  	"favicon_id" integer,
  	"default_og_image_id" integer,
  	"google_analytics_id" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "website_settings_locales" (
  	"department_full_name" varchar DEFAULT 'Katedra počítačových sietí',
  	"meta_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_button_link" ADD COLUMN "style" "enum_pages_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "pages_blocks_button_link" ADD COLUMN "align" "enum_pages_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "pages" ADD COLUMN "show_find_more" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_button_link" ADD COLUMN "style" "enum__pages_v_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "_pages_v_blocks_button_link" ADD COLUMN "align" "enum__pages_v_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "_pages_v" ADD COLUMN "version_show_find_more" boolean DEFAULT false;
  ALTER TABLE "articles_blocks_button_link" ADD COLUMN "style" "enum_articles_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "articles_blocks_button_link" ADD COLUMN "align" "enum_articles_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "_articles_v_blocks_button_link" ADD COLUMN "style" "enum__articles_v_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "_articles_v_blocks_button_link" ADD COLUMN "align" "enum__articles_v_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "contacts_blocks_button_link" ADD COLUMN "style" "enum_contacts_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "contacts_blocks_button_link" ADD COLUMN "align" "enum_contacts_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "subjects_blocks_button_link" ADD COLUMN "style" "enum_subjects_blocks_button_link_style" DEFAULT 'outline';
  ALTER TABLE "subjects_blocks_button_link" ADD COLUMN "align" "enum_subjects_blocks_button_link_align" DEFAULT 'left';
  ALTER TABLE "pages_blocks_feature_card" ADD CONSTRAINT "pages_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_card" ADD CONSTRAINT "pages_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_card_locales" ADD CONSTRAINT "pages_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_grid_items" ADD CONSTRAINT "pages_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_grid_items" ADD CONSTRAINT "pages_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_grid_items_locales" ADD CONSTRAINT "pages_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_grid" ADD CONSTRAINT "pages_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_bar_list_items" ADD CONSTRAINT "pages_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_bar_list_items_locales" ADD CONSTRAINT "pages_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_bar_list" ADD CONSTRAINT "pages_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial_items" ADD CONSTRAINT "pages_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial_items" ADD CONSTRAINT "pages_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial_items_locales" ADD CONSTRAINT "pages_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial" ADD CONSTRAINT "pages_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_container" ADD CONSTRAINT "pages_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_container_locales" ADD CONSTRAINT "pages_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_card" ADD CONSTRAINT "_pages_v_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_card" ADD CONSTRAINT "_pages_v_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_card_locales" ADD CONSTRAINT "_pages_v_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_grid_items" ADD CONSTRAINT "_pages_v_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_grid_items" ADD CONSTRAINT "_pages_v_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_grid_items_locales" ADD CONSTRAINT "_pages_v_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_grid" ADD CONSTRAINT "_pages_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_bar_list_items" ADD CONSTRAINT "_pages_v_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_bar_list_items_locales" ADD CONSTRAINT "_pages_v_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_bar_list" ADD CONSTRAINT "_pages_v_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_items" ADD CONSTRAINT "_pages_v_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_items" ADD CONSTRAINT "_pages_v_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_items_locales" ADD CONSTRAINT "_pages_v_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial" ADD CONSTRAINT "_pages_v_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_container" ADD CONSTRAINT "_pages_v_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_container_locales" ADD CONSTRAINT "_pages_v_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_feature_card" ADD CONSTRAINT "articles_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_feature_card" ADD CONSTRAINT "articles_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_feature_card_locales" ADD CONSTRAINT "articles_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_logo_grid_items" ADD CONSTRAINT "articles_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_logo_grid_items" ADD CONSTRAINT "articles_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_logo_grid_items_locales" ADD CONSTRAINT "articles_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_logo_grid" ADD CONSTRAINT "articles_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_bar_list_items" ADD CONSTRAINT "articles_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_bar_list_items_locales" ADD CONSTRAINT "articles_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_bar_list" ADD CONSTRAINT "articles_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_testimonial_items" ADD CONSTRAINT "articles_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_testimonial_items" ADD CONSTRAINT "articles_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_testimonial_items_locales" ADD CONSTRAINT "articles_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_testimonial" ADD CONSTRAINT "articles_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_container" ADD CONSTRAINT "articles_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_container_locales" ADD CONSTRAINT "articles_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_feature_card" ADD CONSTRAINT "_articles_v_blocks_feature_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_feature_card" ADD CONSTRAINT "_articles_v_blocks_feature_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_feature_card_locales" ADD CONSTRAINT "_articles_v_blocks_feature_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_feature_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_logo_grid_items" ADD CONSTRAINT "_articles_v_blocks_logo_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_logo_grid_items" ADD CONSTRAINT "_articles_v_blocks_logo_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_logo_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_logo_grid_items_locales" ADD CONSTRAINT "_articles_v_blocks_logo_grid_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_logo_grid_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_logo_grid" ADD CONSTRAINT "_articles_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_bar_list_items" ADD CONSTRAINT "_articles_v_blocks_bar_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_bar_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_bar_list_items_locales" ADD CONSTRAINT "_articles_v_blocks_bar_list_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_bar_list_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_bar_list" ADD CONSTRAINT "_articles_v_blocks_bar_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_testimonial_items" ADD CONSTRAINT "_articles_v_blocks_testimonial_items_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_testimonial_items" ADD CONSTRAINT "_articles_v_blocks_testimonial_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_testimonial_items_locales" ADD CONSTRAINT "_articles_v_blocks_testimonial_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_testimonial_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_testimonial" ADD CONSTRAINT "_articles_v_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_container" ADD CONSTRAINT "_articles_v_blocks_container_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_container_locales" ADD CONSTRAINT "_articles_v_blocks_container_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_container"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_columns_links" ADD CONSTRAINT "find_more_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."find_more_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_columns" ADD CONSTRAINT "find_more_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."find_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_locales" ADD CONSTRAINT "find_more_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."find_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."find_more"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "find_more_rels" ADD CONSTRAINT "find_more_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_favicon_id_media_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings" ADD CONSTRAINT "website_settings_default_og_image_id_media_id_fk" FOREIGN KEY ("default_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "website_settings_locales" ADD CONSTRAINT "website_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."website_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_feature_card_order_idx" ON "pages_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_card_parent_id_idx" ON "pages_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_card_path_idx" ON "pages_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_card_image_idx" ON "pages_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_card_locales_locale_parent_id_unique" ON "pages_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_logo_grid_items_order_idx" ON "pages_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_grid_items_parent_id_idx" ON "pages_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_grid_items_image_idx" ON "pages_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_logo_grid_items_locales_locale_parent_id_unique" ON "pages_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_logo_grid_order_idx" ON "pages_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_grid_parent_id_idx" ON "pages_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_grid_path_idx" ON "pages_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_bar_list_items_order_idx" ON "pages_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_bar_list_items_parent_id_idx" ON "pages_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_bar_list_items_locales_locale_parent_id_unique" ON "pages_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_bar_list_order_idx" ON "pages_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_bar_list_parent_id_idx" ON "pages_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_bar_list_path_idx" ON "pages_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonial_items_order_idx" ON "pages_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonial_items_parent_id_idx" ON "pages_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonial_items_avatar_idx" ON "pages_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "pages_blocks_testimonial_items_locales_locale_parent_id_uniq" ON "pages_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_testimonial_order_idx" ON "pages_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonial_parent_id_idx" ON "pages_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonial_path_idx" ON "pages_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "pages_blocks_container_order_idx" ON "pages_blocks_container" USING btree ("_order");
  CREATE INDEX "pages_blocks_container_parent_id_idx" ON "pages_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_container_path_idx" ON "pages_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_container_locales_locale_parent_id_unique" ON "pages_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_card_order_idx" ON "_pages_v_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_card_parent_id_idx" ON "_pages_v_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_card_path_idx" ON "_pages_v_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_card_image_idx" ON "_pages_v_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_card_locales_locale_parent_id_unique" ON "_pages_v_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_grid_items_order_idx" ON "_pages_v_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_grid_items_parent_id_idx" ON "_pages_v_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_grid_items_image_idx" ON "_pages_v_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_logo_grid_items_locales_locale_parent_id_uni" ON "_pages_v_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_grid_order_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_grid_parent_id_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_grid_path_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_bar_list_items_order_idx" ON "_pages_v_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_bar_list_items_parent_id_idx" ON "_pages_v_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_bar_list_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_bar_list_order_idx" ON "_pages_v_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_bar_list_parent_id_idx" ON "_pages_v_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_bar_list_path_idx" ON "_pages_v_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonial_items_order_idx" ON "_pages_v_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonial_items_parent_id_idx" ON "_pages_v_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_items_avatar_idx" ON "_pages_v_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_testimonial_items_locales_locale_parent_id_u" ON "_pages_v_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_order_idx" ON "_pages_v_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonial_parent_id_idx" ON "_pages_v_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_path_idx" ON "_pages_v_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_container_order_idx" ON "_pages_v_blocks_container" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_container_parent_id_idx" ON "_pages_v_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_container_path_idx" ON "_pages_v_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_container_locales_locale_parent_id_unique" ON "_pages_v_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_feature_card_order_idx" ON "articles_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "articles_blocks_feature_card_parent_id_idx" ON "articles_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_feature_card_path_idx" ON "articles_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "articles_blocks_feature_card_image_idx" ON "articles_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "articles_blocks_feature_card_locales_locale_parent_id_unique" ON "articles_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_logo_grid_items_order_idx" ON "articles_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_logo_grid_items_parent_id_idx" ON "articles_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_logo_grid_items_image_idx" ON "articles_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "articles_blocks_logo_grid_items_locales_locale_parent_id_uni" ON "articles_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_logo_grid_order_idx" ON "articles_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "articles_blocks_logo_grid_parent_id_idx" ON "articles_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_logo_grid_path_idx" ON "articles_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "articles_blocks_bar_list_items_order_idx" ON "articles_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_bar_list_items_parent_id_idx" ON "articles_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_bar_list_items_locales_locale_parent_id_uniq" ON "articles_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_bar_list_order_idx" ON "articles_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "articles_blocks_bar_list_parent_id_idx" ON "articles_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_bar_list_path_idx" ON "articles_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "articles_blocks_testimonial_items_order_idx" ON "articles_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_testimonial_items_parent_id_idx" ON "articles_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_testimonial_items_avatar_idx" ON "articles_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "articles_blocks_testimonial_items_locales_locale_parent_id_u" ON "articles_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_testimonial_order_idx" ON "articles_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "articles_blocks_testimonial_parent_id_idx" ON "articles_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_testimonial_path_idx" ON "articles_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "articles_blocks_container_order_idx" ON "articles_blocks_container" USING btree ("_order");
  CREATE INDEX "articles_blocks_container_parent_id_idx" ON "articles_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_container_path_idx" ON "articles_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_container_locales_locale_parent_id_unique" ON "articles_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_feature_card_order_idx" ON "_articles_v_blocks_feature_card" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_feature_card_parent_id_idx" ON "_articles_v_blocks_feature_card" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_feature_card_path_idx" ON "_articles_v_blocks_feature_card" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_feature_card_image_idx" ON "_articles_v_blocks_feature_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_feature_card_locales_locale_parent_id_uni" ON "_articles_v_blocks_feature_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_logo_grid_items_order_idx" ON "_articles_v_blocks_logo_grid_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_logo_grid_items_parent_id_idx" ON "_articles_v_blocks_logo_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_logo_grid_items_image_idx" ON "_articles_v_blocks_logo_grid_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_logo_grid_items_locales_locale_parent_id_" ON "_articles_v_blocks_logo_grid_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_logo_grid_order_idx" ON "_articles_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_logo_grid_parent_id_idx" ON "_articles_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_logo_grid_path_idx" ON "_articles_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_bar_list_items_order_idx" ON "_articles_v_blocks_bar_list_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_bar_list_items_parent_id_idx" ON "_articles_v_blocks_bar_list_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_bar_list_items_locales_locale_parent_id_u" ON "_articles_v_blocks_bar_list_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_bar_list_order_idx" ON "_articles_v_blocks_bar_list" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_bar_list_parent_id_idx" ON "_articles_v_blocks_bar_list" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_bar_list_path_idx" ON "_articles_v_blocks_bar_list" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_testimonial_items_order_idx" ON "_articles_v_blocks_testimonial_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_testimonial_items_parent_id_idx" ON "_articles_v_blocks_testimonial_items" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_testimonial_items_avatar_idx" ON "_articles_v_blocks_testimonial_items" USING btree ("avatar_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_testimonial_items_locales_locale_parent_i" ON "_articles_v_blocks_testimonial_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_testimonial_order_idx" ON "_articles_v_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_testimonial_parent_id_idx" ON "_articles_v_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_testimonial_path_idx" ON "_articles_v_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_container_order_idx" ON "_articles_v_blocks_container" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_container_parent_id_idx" ON "_articles_v_blocks_container" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_container_path_idx" ON "_articles_v_blocks_container" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_container_locales_locale_parent_id_unique" ON "_articles_v_blocks_container_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "find_more_columns_links_order_idx" ON "find_more_columns_links" USING btree ("_order");
  CREATE INDEX "find_more_columns_links_parent_id_idx" ON "find_more_columns_links" USING btree ("_parent_id");
  CREATE INDEX "find_more_columns_order_idx" ON "find_more_columns" USING btree ("_order");
  CREATE INDEX "find_more_columns_parent_id_idx" ON "find_more_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "find_more_locales_locale_parent_id_unique" ON "find_more_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "find_more_rels_order_idx" ON "find_more_rels" USING btree ("order");
  CREATE INDEX "find_more_rels_parent_idx" ON "find_more_rels" USING btree ("parent_id");
  CREATE INDEX "find_more_rels_path_idx" ON "find_more_rels" USING btree ("path");
  CREATE INDEX "find_more_rels_pages_id_idx" ON "find_more_rels" USING btree ("pages_id");
  CREATE INDEX "find_more_rels_articles_id_idx" ON "find_more_rels" USING btree ("articles_id");
  CREATE INDEX "website_settings_favicon_idx" ON "website_settings" USING btree ("favicon_id");
  CREATE INDEX "website_settings_default_og_image_idx" ON "website_settings" USING btree ("default_og_image_id");
  CREATE UNIQUE INDEX "website_settings_locales_locale_parent_id_unique" ON "website_settings_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_content_columns" DROP COLUMN "link_appearance";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_content_columns" DROP COLUMN "link_appearance";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "articles_blocks_content_columns" DROP COLUMN "link_appearance";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "_articles_v_blocks_content_columns" DROP COLUMN "link_appearance";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "contacts_blocks_content_columns" DROP COLUMN "link_appearance";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "enable_link";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "link_type";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "link_new_tab";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "link_url";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "link_label";
  ALTER TABLE "subjects_blocks_content_columns" DROP COLUMN "link_appearance";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_articles_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_articles_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_contacts_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_contacts_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_subjects_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_subjects_blocks_content_columns_link_appearance";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  DROP TABLE "pages_blocks_feature_card" CASCADE;
  DROP TABLE "pages_blocks_feature_card_locales" CASCADE;
  DROP TABLE "pages_blocks_logo_grid_items" CASCADE;
  DROP TABLE "pages_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "pages_blocks_logo_grid" CASCADE;
  DROP TABLE "pages_blocks_bar_list_items" CASCADE;
  DROP TABLE "pages_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "pages_blocks_bar_list" CASCADE;
  DROP TABLE "pages_blocks_testimonial_items" CASCADE;
  DROP TABLE "pages_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "pages_blocks_testimonial" CASCADE;
  DROP TABLE "pages_blocks_container" CASCADE;
  DROP TABLE "pages_blocks_container_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_card" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_card_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_bar_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_bar_list" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonial_items" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonial" CASCADE;
  DROP TABLE "_pages_v_blocks_container" CASCADE;
  DROP TABLE "_pages_v_blocks_container_locales" CASCADE;
  DROP TABLE "articles_blocks_feature_card" CASCADE;
  DROP TABLE "articles_blocks_feature_card_locales" CASCADE;
  DROP TABLE "articles_blocks_logo_grid_items" CASCADE;
  DROP TABLE "articles_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "articles_blocks_logo_grid" CASCADE;
  DROP TABLE "articles_blocks_bar_list_items" CASCADE;
  DROP TABLE "articles_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "articles_blocks_bar_list" CASCADE;
  DROP TABLE "articles_blocks_testimonial_items" CASCADE;
  DROP TABLE "articles_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "articles_blocks_testimonial" CASCADE;
  DROP TABLE "articles_blocks_container" CASCADE;
  DROP TABLE "articles_blocks_container_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_feature_card" CASCADE;
  DROP TABLE "_articles_v_blocks_feature_card_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_logo_grid_items" CASCADE;
  DROP TABLE "_articles_v_blocks_logo_grid_items_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_articles_v_blocks_bar_list_items" CASCADE;
  DROP TABLE "_articles_v_blocks_bar_list_items_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_bar_list" CASCADE;
  DROP TABLE "_articles_v_blocks_testimonial_items" CASCADE;
  DROP TABLE "_articles_v_blocks_testimonial_items_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_testimonial" CASCADE;
  DROP TABLE "_articles_v_blocks_container" CASCADE;
  DROP TABLE "_articles_v_blocks_container_locales" CASCADE;
  DROP TABLE "find_more_columns_links" CASCADE;
  DROP TABLE "find_more_columns" CASCADE;
  DROP TABLE "find_more" CASCADE;
  DROP TABLE "find_more_locales" CASCADE;
  DROP TABLE "find_more_rels" CASCADE;
  DROP TABLE "website_settings" CASCADE;
  DROP TABLE "website_settings_locales" CASCADE;
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "link_type" "enum_pages_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "pages_blocks_content_columns" ADD COLUMN "link_appearance" "enum_pages_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "link_type" "enum__pages_v_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD COLUMN "link_appearance" "enum__pages_v_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "link_type" "enum_articles_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "articles_blocks_content_columns" ADD COLUMN "link_appearance" "enum_articles_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "link_type" "enum__articles_v_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_articles_v_blocks_content_columns" ADD COLUMN "link_appearance" "enum__articles_v_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "link_type" "enum_contacts_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "contacts_blocks_content_columns" ADD COLUMN "link_appearance" "enum_contacts_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "enable_link" boolean;
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "link_type" "enum_subjects_blocks_content_columns_link_type" DEFAULT 'reference';
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "link_new_tab" boolean;
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "link_url" varchar;
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "link_label" varchar;
  ALTER TABLE "subjects_blocks_content_columns" ADD COLUMN "link_appearance" "enum_subjects_blocks_content_columns_link_appearance" DEFAULT 'default';
  ALTER TABLE "pages_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_button_link" DROP COLUMN "align";
  ALTER TABLE "pages" DROP COLUMN "show_find_more";
  ALTER TABLE "_pages_v_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_button_link" DROP COLUMN "align";
  ALTER TABLE "_pages_v" DROP COLUMN "version_show_find_more";
  ALTER TABLE "articles_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_button_link" DROP COLUMN "align";
  ALTER TABLE "_articles_v_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_button_link" DROP COLUMN "align";
  ALTER TABLE "contacts_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "contacts_blocks_button_link" DROP COLUMN "align";
  ALTER TABLE "subjects_blocks_button_link" DROP COLUMN "style";
  ALTER TABLE "subjects_blocks_button_link" DROP COLUMN "align";
  DROP TYPE "public"."enum_pages_blocks_button_link_style";
  DROP TYPE "public"."enum_pages_blocks_button_link_align";
  DROP TYPE "public"."enum_pages_blocks_feature_card_tag";
  DROP TYPE "public"."enum_pages_blocks_feature_card_link_type";
  DROP TYPE "public"."enum_pages_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_logo_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_container_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_button_link_style";
  DROP TYPE "public"."enum__pages_v_blocks_button_link_align";
  DROP TYPE "public"."enum__pages_v_blocks_feature_card_tag";
  DROP TYPE "public"."enum__pages_v_blocks_feature_card_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_logo_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_container_background_color";
  DROP TYPE "public"."enum_articles_blocks_button_link_style";
  DROP TYPE "public"."enum_articles_blocks_button_link_align";
  DROP TYPE "public"."enum_articles_blocks_feature_card_tag";
  DROP TYPE "public"."enum_articles_blocks_feature_card_link_type";
  DROP TYPE "public"."enum_articles_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum_articles_blocks_logo_grid_columns";
  DROP TYPE "public"."enum_articles_blocks_container_background_color";
  DROP TYPE "public"."enum__articles_v_blocks_button_link_style";
  DROP TYPE "public"."enum__articles_v_blocks_button_link_align";
  DROP TYPE "public"."enum__articles_v_blocks_feature_card_tag";
  DROP TYPE "public"."enum__articles_v_blocks_feature_card_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_logo_grid_items_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_logo_grid_columns";
  DROP TYPE "public"."enum__articles_v_blocks_container_background_color";
  DROP TYPE "public"."enum_contacts_blocks_button_link_style";
  DROP TYPE "public"."enum_contacts_blocks_button_link_align";
  DROP TYPE "public"."enum_subjects_blocks_button_link_style";
  DROP TYPE "public"."enum_subjects_blocks_button_link_align";
  DROP TYPE "public"."enum_find_more_columns_links_link_type";`)
}
