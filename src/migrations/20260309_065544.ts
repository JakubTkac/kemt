import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('sk', 'en');
  CREATE TYPE "public"."enum_pages_blocks_hero_slides_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_pages_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_pages_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_items_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum_pages_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum_pages_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum_pages_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum_pages_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_page_type" AS ENUM('default', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_slides_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_items_variant" AS ENUM('image', 'text');
  CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum__pages_v_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum__pages_v_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum__pages_v_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum__pages_v_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_page_type" AS ENUM('default', 'articleIndex', 'articleDetail', 'contactIndex', 'contactDetail', 'subjectIndex', 'subjectDetail');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('sk', 'en');
  CREATE TYPE "public"."enum_articles_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum_articles_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_articles_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum_articles_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum_articles_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum_articles_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum_articles_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum__articles_v_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum__articles_v_blocks_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_cta_links_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum__articles_v_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum__articles_v_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum__articles_v_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_published_locale" AS ENUM('sk', 'en');
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_contacts_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum_contacts_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum_contacts_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_contacts_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum_contacts_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum_contacts_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_heading_level" AS ENUM('h1', 'h2', 'h3', 'h4', 'h5', 'h6');
  CREATE TYPE "public"."enum_subjects_blocks_heading_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_table_sort_direction" AS ENUM('asc', 'desc');
  CREATE TYPE "public"."enum_subjects_blocks_button_link_size" AS ENUM('full', 'auto');
  CREATE TYPE "public"."enum_subjects_blocks_button_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_blocks_banner_style" AS ENUM('info', 'warning', 'error', 'success');
  CREATE TYPE "public"."enum_subjects_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
  CREATE TYPE "public"."enum_subjects_blocks_page_links_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_subjects_semester" AS ENUM('ZS', 'LS', 'ZS_LS');
  CREATE TYPE "public"."enum_subjects_profile_subject_type" AS ENUM('PP', 'DPP');
  CREATE TYPE "public"."enum_subjects_degree_level" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_subjects_recommended_year" AS ENUM('1', '2', '3', '4');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TYPE "public"."enum_footer_social_links_platform" AS ENUM('facebook', 'linkedin', 'youtube', 'instagram', 'rss', 'twitter');
  CREATE TYPE "public"."enum_footer_columns_type" AS ENUM('links', 'text');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_c4_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_c3_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_c2_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_c1_type" AS ENUM('reference', 'custom', 'group');
  CREATE TYPE "public"."enum_nav_items_type" AS ENUM('reference', 'custom', 'group');
  CREATE TABLE "pages_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_type" "enum_pages_blocks_hero_slides_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"video_id" integer,
  	"video_autoplay" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_hero_slides_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_pages_blocks_heading_level" DEFAULT 'h2',
  	"alignment" "enum_pages_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_heading_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_cta_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum_pages_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_content_columns_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"view_all_url" varchar DEFAULT '/articles',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_latest_articles_locales" (
  	"heading" varchar,
  	"view_all_label" varchar DEFAULT 'Všetky články',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "pages_blocks_stats_block_items_locales" (
  	"value" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_block_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  
  CREATE TABLE "pages_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_section_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visible_rows" numeric DEFAULT 1,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_collapsible_locales" (
  	"title" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"file_info" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_listing_locales" (
  	"heading" varchar DEFAULT 'Kontaktné údaje',
  	"search_placeholder" varchar DEFAULT 'Hľadať kontakt...',
  	"uncategorized_label" varchar DEFAULT 'Nezaradené',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_article_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"per_page" numeric DEFAULT 12,
  	"rss_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_article_listing_locales" (
  	"heading" varchar DEFAULT 'Články',
  	"search_placeholder" varchar DEFAULT 'Hľadať články',
  	"date_published_label" varchar DEFAULT 'Dátum publikovania',
  	"date_from_label" varchar DEFAULT 'od',
  	"date_to_label" varchar DEFAULT 'do',
  	"no_results_label" varchar DEFAULT 'Žiadne články.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum_pages_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar
  );
  
  CREATE TABLE "pages_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum_pages_blocks_table_sort_direction" DEFAULT 'asc',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_pages_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum_pages_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_button_link_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_banner_style" DEFAULT 'info',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_banner_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum_pages_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "pages_blocks_page_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"page_type" "enum_pages_page_type" DEFAULT 'default',
  	"show_breadcrumbs" boolean DEFAULT false,
  	"show_side_nav" boolean DEFAULT false,
  	"show_table_of_contents" boolean DEFAULT false,
  	"show_child_pages" boolean DEFAULT false,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"contacts_id" integer,
  	"subjects_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_type" "enum__pages_v_blocks_hero_slides_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"video_id" integer,
  	"video_autoplay" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slides_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"level" "enum__pages_v_blocks_heading_level" DEFAULT 'h2',
  	"alignment" "enum__pages_v_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_heading_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_cta_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum__pages_v_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_content_columns_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_latest_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"view_all_url" varchar DEFAULT '/articles',
  	"category_id" integer,
  	"limit" numeric DEFAULT 3,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_latest_articles_locales" (
  	"heading" varchar,
  	"view_all_label" varchar DEFAULT 'Všetky články',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_stats_block_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_block_items_locales" (
  	"value" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_stats_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_block_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_pages_v_blocks_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_section_locales" (
  	"heading" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visible_rows" numeric DEFAULT 1,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_collapsible_locales" (
  	"title" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"file_info" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_contact_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_listing_locales" (
  	"heading" varchar DEFAULT 'Kontaktné údaje',
  	"search_placeholder" varchar DEFAULT 'Hľadať kontakt...',
  	"uncategorized_label" varchar DEFAULT 'Nezaradené',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_article_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"per_page" numeric DEFAULT 12,
  	"rss_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_article_listing_locales" (
  	"heading" varchar DEFAULT 'Články',
  	"search_placeholder" varchar DEFAULT 'Hľadať články',
  	"date_published_label" varchar DEFAULT 'Dátum publikovania',
  	"date_from_label" varchar DEFAULT 'od',
  	"date_to_label" varchar DEFAULT 'do',
  	"no_results_label" varchar DEFAULT 'Žiadne články.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum__pages_v_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum__pages_v_blocks_table_sort_direction" DEFAULT 'asc',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__pages_v_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum__pages_v_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_button_link_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_banner_style" DEFAULT 'info',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_banner_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum__pages_v_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_page_type" "enum__pages_v_version_page_type" DEFAULT 'default',
  	"version_show_breadcrumbs" boolean DEFAULT false,
  	"version_show_side_nav" boolean DEFAULT false,
  	"version_show_table_of_contents" boolean DEFAULT false,
  	"version_show_child_pages" boolean DEFAULT false,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"contacts_id" integer,
  	"subjects_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" jsonb,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_square_url" varchar,
  	"sizes_square_width" numeric,
  	"sizes_square_height" numeric,
  	"sizes_square_mime_type" varchar,
  	"sizes_square_filesize" numeric,
  	"sizes_square_filename" varchar,
  	"sizes_small_url" varchar,
  	"sizes_small_width" numeric,
  	"sizes_small_height" numeric,
  	"sizes_small_mime_type" varchar,
  	"sizes_small_filesize" numeric,
  	"sizes_small_filename" varchar,
  	"sizes_medium_url" varchar,
  	"sizes_medium_width" numeric,
  	"sizes_medium_height" numeric,
  	"sizes_medium_mime_type" varchar,
  	"sizes_medium_filesize" numeric,
  	"sizes_medium_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_xlarge_url" varchar,
  	"sizes_xlarge_width" numeric,
  	"sizes_xlarge_height" numeric,
  	"sizes_xlarge_mime_type" varchar,
  	"sizes_xlarge_filesize" numeric,
  	"sizes_xlarge_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "article_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "article_categories_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_articles_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum_articles_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_articles_blocks_content_columns_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "articles_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_articles_blocks_heading_level" DEFAULT 'h2',
  	"alignment" "enum_articles_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_heading_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "articles_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visible_rows" numeric DEFAULT 1,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum_articles_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar
  );
  
  CREATE TABLE "articles_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "articles_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum_articles_blocks_table_sort_direction" DEFAULT 'asc',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_collapsible_locales" (
  	"title" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"file_info" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_articles_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_articles_blocks_cta_links_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "articles_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_cta_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_articles_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum_articles_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_button_link_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_articles_blocks_banner_style" DEFAULT 'info',
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_banner_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_articles_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum_articles_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "articles_blocks_page_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "articles_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"category_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "articles_locales" (
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"contacts_id" integer,
  	"subjects_id" integer
  );
  
  CREATE TABLE "_articles_v_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__articles_v_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum__articles_v_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__articles_v_blocks_content_columns_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"level" "enum__articles_v_blocks_heading_level" DEFAULT 'h2',
  	"alignment" "enum__articles_v_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_heading_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visible_rows" numeric DEFAULT 1,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum__articles_v_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum__articles_v_blocks_table_sort_direction" DEFAULT 'asc',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_collapsible_locales" (
  	"title" varchar,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"file_info" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__articles_v_blocks_cta_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__articles_v_blocks_cta_links_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_cta_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__articles_v_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum__articles_v_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_button_link_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__articles_v_blocks_banner_style" DEFAULT 'info',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_banner_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__articles_v_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum__articles_v_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_page_links_items_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_hero_image_id" integer,
  	"version_category_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__articles_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_articles_v_locales" (
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_articles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"contacts_id" integer,
  	"subjects_id" integer
  );
  
  CREATE TABLE "contact_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contact_categories_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_contacts_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum_contacts_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_contacts_blocks_content_columns_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "contacts_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_contacts_blocks_heading_level" DEFAULT 'h2' NOT NULL,
  	"alignment" "enum_contacts_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_heading_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum_contacts_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar
  );
  
  CREATE TABLE "contacts_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum_contacts_blocks_table_sort_direction" DEFAULT 'asc',
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_collapsible_locales" (
  	"title" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer NOT NULL,
  	"file_info" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_subject_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_contacts_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum_contacts_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_button_link_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_contacts_blocks_banner_style" DEFAULT 'info' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts_blocks_banner_locales" (
  	"content" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_contacts_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum_contacts_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "contacts_blocks_page_links_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "contacts_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "contacts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"full_name" varchar,
  	"titles_before_name" varchar,
  	"first_name" varchar NOT NULL,
  	"last_name" varchar NOT NULL,
  	"titles_after_name" varchar,
  	"photo_id" integer,
  	"email" varchar,
  	"phone" varchar,
  	"office" varchar,
  	"orcid" varchar,
  	"publons" varchar,
  	"wos" varchar,
  	"scopus" varchar,
  	"mais_id" varchar,
  	"display_subjects" boolean DEFAULT false,
  	"display_schedule" boolean DEFAULT false,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contacts_locales" (
  	"subtitle" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contacts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer,
  	"subjects_id" integer,
  	"contact_categories_id" integer
  );
  
  CREATE TABLE "completion_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "completion_types_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "subject_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "subject_types_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "obligation_types" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "obligation_types_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "study_programs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "study_programs_locales" (
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_content_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_subjects_blocks_content_columns_size" DEFAULT 'oneThird',
  	"enable_link" boolean,
  	"link_type" "enum_subjects_blocks_content_columns_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_subjects_blocks_content_columns_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "subjects_blocks_content_columns_locales" (
  	"rich_text" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_subjects_blocks_heading_level" DEFAULT 'h2' NOT NULL,
  	"alignment" "enum_subjects_blocks_heading_alignment" DEFAULT 'left',
  	"accent_line" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_heading_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_media_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"col_span" numeric DEFAULT 1,
  	"row_span" numeric DEFAULT 1,
  	"background_color" "enum_subjects_blocks_table_rows_cells_background_color" DEFAULT 'none',
  	"custom_background_color" varchar
  );
  
  CREATE TABLE "subjects_blocks_table_rows_cells_locales" (
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_row" boolean DEFAULT true,
  	"striped_rows" boolean DEFAULT false,
  	"enable_sorting" boolean DEFAULT false,
  	"initial_sort_field" numeric DEFAULT 0,
  	"sort_direction" "enum_subjects_blocks_table_sort_direction" DEFAULT 'asc',
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_collapsible" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_collapsible_locales" (
  	"title" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_file_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer NOT NULL,
  	"file_info" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_file_link_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visible_rows" numeric DEFAULT 1,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_contact_reference" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_button_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_subjects_blocks_button_link_size" DEFAULT 'full',
  	"link_type" "enum_subjects_blocks_button_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_button_link_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_subjects_blocks_banner_style" DEFAULT 'info' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects_blocks_banner_locales" (
  	"content" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_page_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_subjects_blocks_page_links_items_icon" DEFAULT 'arrow',
  	"link_type" "enum_subjects_blocks_page_links_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar
  );
  
  CREATE TABLE "subjects_blocks_page_links_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "subjects_blocks_page_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "subjects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"display_title" varchar,
  	"code" varchar NOT NULL,
  	"abbreviation" varchar,
  	"credits" numeric,
  	"semester" "enum_subjects_semester",
  	"completion_type_id" integer,
  	"subject_type_id" integer,
  	"obligation_type_id" integer,
  	"profile_subject_type" "enum_subjects_profile_subject_type",
  	"degree_level" "enum_subjects_degree_level",
  	"recommended_year" "enum_subjects_recommended_year",
  	"weekly_hours" varchar,
  	"semester_hours" varchar,
  	"teacher_names" varchar,
  	"recommended_literature" varchar,
  	"total_graded_students" numeric,
  	"grade_distribution_a" varchar,
  	"grade_distribution_b" varchar,
  	"grade_distribution_c" varchar,
  	"grade_distribution_d" varchar,
  	"grade_distribution_e" varchar,
  	"grade_distribution_fx" varchar,
  	"mais_id" varchar,
  	"last_scraped_at" timestamp(3) with time zone,
  	"last_modified_mais" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "subjects_locales" (
  	"name" varchar NOT NULL,
  	"teaching_form" varchar,
  	"study_method" varchar,
  	"language" varchar,
  	"learning_outcomes" varchar,
  	"course_outline" varchar,
  	"prerequisites" varchar,
  	"completion_conditions" varchar,
  	"notes" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "subjects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"contacts_id" integer,
  	"study_programs_id" integer,
  	"pages_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_checkbox_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_country" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_country_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message_locales" (
  	"message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select_options_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_state" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_state_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea_locales" (
  	"label" varchar,
  	"default_value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar
  );
  
  CREATE TABLE "forms_emails_locales" (
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_locales" (
  	"submit_button_label" varchar,
  	"confirmation_message" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"priority" numeric,
  	"slug" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "search_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "search_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"articles_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"article_categories_id" integer,
  	"articles_id" integer,
  	"contact_categories_id" integer,
  	"contacts_id" integer,
  	"completion_types_id" integer,
  	"subject_types_id" integer,
  	"obligation_types_id" integer,
  	"study_programs_id" integer,
  	"subjects_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"search_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_desktop_id" integer NOT NULL,
  	"logo_mobile_id" integer NOT NULL,
  	"study_link_url" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_locales" (
  	"logo_text_full" varchar DEFAULT 'Fakulta elektrotechniky a informatiky' NOT NULL,
  	"logo_text_short" varchar DEFAULT 'FEI' NOT NULL,
  	"study_link_label" varchar DEFAULT 'Študuj na FEI' NOT NULL,
  	"search_label" varchar DEFAULT 'Hľadať',
  	"close_search_label" varchar DEFAULT 'Zatvoriť vyhľadávanie',
  	"menu_label" varchar DEFAULT 'Menu',
  	"close_menu_label" varchar DEFAULT 'Zavrieť',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_footer_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_columns_type" DEFAULT 'links' NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"content" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_bottom_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_bottom_links_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"branding_logo_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"branding_title" varchar DEFAULT 'Fakulta elektrotechniky a informatiky
  Technickej univerzity v Košiciach',
  	"bottom_copyright" varchar DEFAULT '© 2025 Technická univerzita v Košiciach, všetky práva sú vyhradené.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_c5_c6_c7_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_c5_c6_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_c6_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_c5_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_c5_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_c4_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_c4_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2_c3" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_c3_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_c3_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1_c2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_c2_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_c2_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items_c1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_c1_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_c1_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_nav_items_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"url" varchar,
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "nav_items_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "mais_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"faculty_id" varchar,
  	"department_id" varchar,
  	"academic_year_id" varchar,
  	"bachelor_program_id" varchar,
  	"master_program_id" varchar,
  	"doctorate_program_id" varchar,
  	"winter_period_id" varchar,
  	"summer_period_id" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "article_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "article_translations_locales" (
  	"breadcrumb" varchar DEFAULT 'Články',
  	"listing_heading" varchar DEFAULT 'Články',
  	"search_placeholder" varchar DEFAULT 'Hľadať články',
  	"date_published_label" varchar DEFAULT 'Dátum publikovania',
  	"date_from_label" varchar DEFAULT 'od',
  	"date_to_label" varchar DEFAULT 'do',
  	"no_results" varchar DEFAULT 'Žiadne články.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "contact_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "contact_translations_locales" (
  	"breadcrumb" varchar DEFAULT 'Kontakty',
  	"contact_details_heading" varchar DEFAULT 'Kontaktné údaje',
  	"phone_number_label" varchar DEFAULT 'Telefónne číslo',
  	"email_label" varchar DEFAULT 'E-mail',
  	"office_label" varchar DEFAULT 'Kancelária',
  	"publications_heading" varchar DEFAULT 'Publikácie',
  	"taught_subjects_heading" varchar DEFAULT 'Vyučované predmety',
  	"schedule_heading" varchar DEFAULT 'Rozvrh',
  	"listing_heading" varchar DEFAULT 'Kontakty',
  	"search_placeholder" varchar DEFAULT 'Hľadať kontakt...',
  	"uncategorized_label" varchar DEFAULT 'Nezaradené',
  	"no_results" varchar DEFAULT 'Žiadne kontakty.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "subject_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "subject_translations_locales" (
  	"breadcrumb" varchar DEFAULT 'Predmety',
  	"credits" varchar DEFAULT 'kreditov',
  	"credits_short" varchar DEFAULT 'kr.',
  	"semester_winter" varchar DEFAULT 'Zimný semester',
  	"semester_summer" varchar DEFAULT 'Letný semester',
  	"semester_both" varchar DEFAULT 'Zimný + Letný semester',
  	"degree1" varchar DEFAULT '1. stupeň (Bc.)',
  	"degree2" varchar DEFAULT '2. stupeň (Ing.)',
  	"degree3" varchar DEFAULT '3. stupeň (PhD.)',
  	"profile_subject" varchar DEFAULT 'Profilový predmet',
  	"further_profile_subject" varchar DEFAULT 'Ďalší profilový predmet',
  	"study_programs_heading" varchar DEFAULT 'Študijné programy',
  	"teaching_info_heading" varchar DEFAULT 'Informácie o výučbe',
  	"teaching_form_label" varchar DEFAULT 'Forma výučby',
  	"study_method_label" varchar DEFAULT 'Metóda štúdia',
  	"language_label" varchar DEFAULT 'Jazyk',
  	"weekly_hours_label" varchar DEFAULT 'Hodiny za týždeň (denná)',
  	"semester_hours_label" varchar DEFAULT 'Hodiny za semester (externá)',
  	"teachers_heading" varchar DEFAULT 'Vyučujúci',
  	"schedule_heading" varchar DEFAULT 'Rozvrh',
  	"prerequisites_heading" varchar DEFAULT 'Podmieňujúce predmety',
  	"learning_outcomes_heading" varchar DEFAULT 'Výsledky vzdelávania',
  	"course_outline_heading" varchar DEFAULT 'Stručná osnova predmetu',
  	"completion_conditions_heading" varchar DEFAULT 'Podmienky na absolvovanie',
  	"recommended_literature_heading" varchar DEFAULT 'Odporúčaná literatúra',
  	"notes_heading" varchar DEFAULT 'Poznámky',
  	"grade_distribution_heading" varchar DEFAULT 'Hodnotenie',
  	"total_graded_students_label" varchar DEFAULT 'Celkový počet hodnotených študentov',
  	"listing_heading" varchar DEFAULT 'Predmety',
  	"search_placeholder" varchar DEFAULT 'Hľadať podľa názvu alebo kódu',
  	"no_results" varchar DEFAULT 'Žiadne predmety.',
  	"program_filter" varchar DEFAULT 'Študijný program',
  	"completion_type_filter" varchar DEFAULT 'Typ ukončenia',
  	"subject_type_filter" varchar DEFAULT 'Typ predmetu',
  	"obligation_type_filter" varchar DEFAULT 'Typ povinnosti',
  	"all_option" varchar DEFAULT 'Všetky',
  	"semester_filter" varchar DEFAULT 'Semester',
  	"degree_filter" varchar DEFAULT 'Stupeň',
  	"year_filter" varchar DEFAULT 'Ročník',
  	"semester_winter_short" varchar DEFAULT 'Zimný',
  	"semester_summer_short" varchar DEFAULT 'Letný',
  	"semester_both_short" varchar DEFAULT 'Oba',
  	"degree1_short" varchar DEFAULT 'Bc.',
  	"degree2_short" varchar DEFAULT 'Ing.',
  	"degree3_short" varchar DEFAULT 'PhD.',
  	"year1" varchar DEFAULT '1. ročník',
  	"year2" varchar DEFAULT '2. ročník',
  	"year3" varchar DEFAULT '3. ročník',
  	"year4" varchar DEFAULT '4. ročník',
  	"profile_filter" varchar DEFAULT 'Profilový predmet',
  	"profile_p_p" varchar DEFAULT 'Profilový',
  	"profile_d_p_p" varchar DEFAULT 'Ďalší prof.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "ui_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "ui_translations_locales" (
  	"not_found_message" varchar DEFAULT 'Táto stránka sa nenašla.',
  	"not_found_button" varchar DEFAULT 'Domov',
  	"search_no_results" varchar DEFAULT 'Žiadne výsledky.',
  	"search_group_pages" varchar DEFAULT 'Stránky',
  	"search_group_contacts" varchar DEFAULT 'Kontakt',
  	"search_group_articles" varchar DEFAULT 'Články',
  	"search_group_subjects" varchar DEFAULT 'Predmety',
  	"search_email_prefix" varchar DEFAULT 'Email: ',
  	"search_phone_prefix" varchar DEFAULT 'Tel.č.: ',
  	"gallery_show_more" varchar DEFAULT 'Zobraziť viac',
  	"gallery_show_less" varchar DEFAULT 'Zobraziť menej',
  	"download_label" varchar DEFAULT 'Stiahnuť',
  	"copy_label" varchar DEFAULT 'Kopírovať',
  	"copied_label" varchar DEFAULT 'Skopírované!',
  	"pagination_previous" varchar DEFAULT 'Predchádzajúca',
  	"pagination_next" varchar DEFAULT 'Nasledujúca',
  	"form_loading" varchar DEFAULT 'Načítava sa, čakajte prosím...',
  	"form_error" varchar DEFAULT 'Niečo sa pokazilo.',
  	"form_server_error" varchar DEFAULT 'Interná chyba servera',
  	"form_field_required" varchar DEFAULT 'Toto pole je povinné',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides" ADD CONSTRAINT "pages_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slides_locales" ADD CONSTRAINT "pages_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_heading" ADD CONSTRAINT "pages_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_heading_locales" ADD CONSTRAINT "pages_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_links" ADD CONSTRAINT "pages_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_locales" ADD CONSTRAINT "pages_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_columns" ADD CONSTRAINT "pages_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_columns_locales" ADD CONSTRAINT "pages_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image" ADD CONSTRAINT "pages_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image" ADD CONSTRAINT "pages_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_block" ADD CONSTRAINT "pages_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_articles" ADD CONSTRAINT "pages_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_articles" ADD CONSTRAINT "pages_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_articles_locales" ADD CONSTRAINT "pages_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_block_items" ADD CONSTRAINT "pages_blocks_stats_block_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_block_items" ADD CONSTRAINT "pages_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_block_items_locales" ADD CONSTRAINT "pages_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_block" ADD CONSTRAINT "pages_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_block_locales" ADD CONSTRAINT "pages_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items" ADD CONSTRAINT "pages_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links_items_locales" ADD CONSTRAINT "pages_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quick_links" ADD CONSTRAINT "pages_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_section" ADD CONSTRAINT "pages_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_section_locales" ADD CONSTRAINT "pages_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_collapsible" ADD CONSTRAINT "pages_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_collapsible_locales" ADD CONSTRAINT "pages_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_file_link" ADD CONSTRAINT "pages_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_file_link" ADD CONSTRAINT "pages_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_file_link_locales" ADD CONSTRAINT "pages_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_listing" ADD CONSTRAINT "pages_blocks_contact_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_listing_locales" ADD CONSTRAINT "pages_blocks_contact_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_listing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_listing" ADD CONSTRAINT "pages_blocks_article_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_article_listing_locales" ADD CONSTRAINT "pages_blocks_article_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_article_listing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows_cells" ADD CONSTRAINT "pages_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows_cells_locales" ADD CONSTRAINT "pages_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows" ADD CONSTRAINT "pages_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table" ADD CONSTRAINT "pages_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_reference" ADD CONSTRAINT "pages_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_subject_reference" ADD CONSTRAINT "pages_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_button_link" ADD CONSTRAINT "pages_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_button_link_locales" ADD CONSTRAINT "pages_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_banner" ADD CONSTRAINT "pages_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_banner_locales" ADD CONSTRAINT "pages_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_links_items" ADD CONSTRAINT "pages_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_links_items_locales" ADD CONSTRAINT "pages_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_links" ADD CONSTRAINT "pages_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slides_locales" ADD CONSTRAINT "_pages_v_blocks_hero_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_heading" ADD CONSTRAINT "_pages_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_heading_locales" ADD CONSTRAINT "_pages_v_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_links" ADD CONSTRAINT "_pages_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD CONSTRAINT "_pages_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_columns" ADD CONSTRAINT "_pages_v_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_columns_locales" ADD CONSTRAINT "_pages_v_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image" ADD CONSTRAINT "_pages_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image" ADD CONSTRAINT "_pages_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_block" ADD CONSTRAINT "_pages_v_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD CONSTRAINT "_pages_v_blocks_latest_articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD CONSTRAINT "_pages_v_blocks_latest_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_articles_locales" ADD CONSTRAINT "_pages_v_blocks_latest_articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_latest_articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD CONSTRAINT "_pages_v_blocks_stats_block_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_items" ADD CONSTRAINT "_pages_v_blocks_stats_block_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_items_locales" ADD CONSTRAINT "_pages_v_blocks_stats_block_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_block_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block" ADD CONSTRAINT "_pages_v_blocks_stats_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_block_locales" ADD CONSTRAINT "_pages_v_blocks_stats_block_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links_items_locales" ADD CONSTRAINT "_pages_v_blocks_quick_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_quick_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quick_links" ADD CONSTRAINT "_pages_v_blocks_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_section" ADD CONSTRAINT "_pages_v_blocks_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_section_locales" ADD CONSTRAINT "_pages_v_blocks_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collapsible" ADD CONSTRAINT "_pages_v_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collapsible_locales" ADD CONSTRAINT "_pages_v_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_file_link" ADD CONSTRAINT "_pages_v_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_file_link" ADD CONSTRAINT "_pages_v_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_file_link_locales" ADD CONSTRAINT "_pages_v_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_listing" ADD CONSTRAINT "_pages_v_blocks_contact_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_listing_locales" ADD CONSTRAINT "_pages_v_blocks_contact_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_listing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_listing" ADD CONSTRAINT "_pages_v_blocks_article_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_article_listing_locales" ADD CONSTRAINT "_pages_v_blocks_article_listing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_article_listing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD CONSTRAINT "_pages_v_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows_cells_locales" ADD CONSTRAINT "_pages_v_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows" ADD CONSTRAINT "_pages_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table" ADD CONSTRAINT "_pages_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_reference" ADD CONSTRAINT "_pages_v_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_subject_reference" ADD CONSTRAINT "_pages_v_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_button_link" ADD CONSTRAINT "_pages_v_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_button_link_locales" ADD CONSTRAINT "_pages_v_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_banner" ADD CONSTRAINT "_pages_v_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_banner_locales" ADD CONSTRAINT "_pages_v_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_links_items" ADD CONSTRAINT "_pages_v_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_links_items_locales" ADD CONSTRAINT "_pages_v_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_links" ADD CONSTRAINT "_pages_v_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "article_categories_locales" ADD CONSTRAINT "article_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."article_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_content_columns" ADD CONSTRAINT "articles_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_content_columns_locales" ADD CONSTRAINT "articles_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_content" ADD CONSTRAINT "articles_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_heading" ADD CONSTRAINT "articles_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_heading_locales" ADD CONSTRAINT "articles_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_image" ADD CONSTRAINT "articles_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_image" ADD CONSTRAINT "articles_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_media_block" ADD CONSTRAINT "articles_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_media_block" ADD CONSTRAINT "articles_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_gallery_images" ADD CONSTRAINT "articles_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_gallery_images" ADD CONSTRAINT "articles_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_gallery" ADD CONSTRAINT "articles_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table_rows_cells" ADD CONSTRAINT "articles_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table_rows_cells_locales" ADD CONSTRAINT "articles_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table_rows" ADD CONSTRAINT "articles_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_table" ADD CONSTRAINT "articles_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_collapsible" ADD CONSTRAINT "articles_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_collapsible_locales" ADD CONSTRAINT "articles_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_file_link" ADD CONSTRAINT "articles_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_file_link" ADD CONSTRAINT "articles_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_file_link_locales" ADD CONSTRAINT "articles_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_contact_reference" ADD CONSTRAINT "articles_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_subject_reference" ADD CONSTRAINT "articles_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_cta_links" ADD CONSTRAINT "articles_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_cta" ADD CONSTRAINT "articles_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_cta_locales" ADD CONSTRAINT "articles_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_button_link" ADD CONSTRAINT "articles_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_button_link_locales" ADD CONSTRAINT "articles_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_banner" ADD CONSTRAINT "articles_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_banner_locales" ADD CONSTRAINT "articles_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_page_links_items" ADD CONSTRAINT "articles_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_page_links_items_locales" ADD CONSTRAINT "articles_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_page_links" ADD CONSTRAINT "articles_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_category_id_article_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_locales" ADD CONSTRAINT "articles_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_locales" ADD CONSTRAINT "articles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_content_columns" ADD CONSTRAINT "_articles_v_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_content_columns_locales" ADD CONSTRAINT "_articles_v_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_content" ADD CONSTRAINT "_articles_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_heading" ADD CONSTRAINT "_articles_v_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_heading_locales" ADD CONSTRAINT "_articles_v_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_image" ADD CONSTRAINT "_articles_v_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_image" ADD CONSTRAINT "_articles_v_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_media_block" ADD CONSTRAINT "_articles_v_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_media_block" ADD CONSTRAINT "_articles_v_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_gallery_images" ADD CONSTRAINT "_articles_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_gallery_images" ADD CONSTRAINT "_articles_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_gallery" ADD CONSTRAINT "_articles_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD CONSTRAINT "_articles_v_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table_rows_cells_locales" ADD CONSTRAINT "_articles_v_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table_rows" ADD CONSTRAINT "_articles_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_table" ADD CONSTRAINT "_articles_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_collapsible" ADD CONSTRAINT "_articles_v_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_collapsible_locales" ADD CONSTRAINT "_articles_v_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_file_link" ADD CONSTRAINT "_articles_v_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_file_link" ADD CONSTRAINT "_articles_v_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_file_link_locales" ADD CONSTRAINT "_articles_v_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_contact_reference" ADD CONSTRAINT "_articles_v_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_subject_reference" ADD CONSTRAINT "_articles_v_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_cta_links" ADD CONSTRAINT "_articles_v_blocks_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_cta" ADD CONSTRAINT "_articles_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_cta_locales" ADD CONSTRAINT "_articles_v_blocks_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_button_link" ADD CONSTRAINT "_articles_v_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_button_link_locales" ADD CONSTRAINT "_articles_v_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_banner" ADD CONSTRAINT "_articles_v_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_banner_locales" ADD CONSTRAINT "_articles_v_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_page_links_items" ADD CONSTRAINT "_articles_v_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_page_links_items_locales" ADD CONSTRAINT "_articles_v_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_page_links" ADD CONSTRAINT "_articles_v_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_category_id_article_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_locales" ADD CONSTRAINT "_articles_v_locales_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_locales" ADD CONSTRAINT "_articles_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_categories_locales" ADD CONSTRAINT "contact_categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_content_columns" ADD CONSTRAINT "contacts_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_content_columns_locales" ADD CONSTRAINT "contacts_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_content" ADD CONSTRAINT "contacts_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_heading" ADD CONSTRAINT "contacts_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_heading_locales" ADD CONSTRAINT "contacts_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image" ADD CONSTRAINT "contacts_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_image" ADD CONSTRAINT "contacts_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_media_block" ADD CONSTRAINT "contacts_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_media_block" ADD CONSTRAINT "contacts_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_table_rows_cells" ADD CONSTRAINT "contacts_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_table_rows_cells_locales" ADD CONSTRAINT "contacts_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_table_rows" ADD CONSTRAINT "contacts_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_table" ADD CONSTRAINT "contacts_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_collapsible" ADD CONSTRAINT "contacts_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_collapsible_locales" ADD CONSTRAINT "contacts_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_file_link" ADD CONSTRAINT "contacts_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_file_link" ADD CONSTRAINT "contacts_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_file_link_locales" ADD CONSTRAINT "contacts_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_subject_reference" ADD CONSTRAINT "contacts_blocks_subject_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_button_link" ADD CONSTRAINT "contacts_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_button_link_locales" ADD CONSTRAINT "contacts_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_banner" ADD CONSTRAINT "contacts_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_banner_locales" ADD CONSTRAINT "contacts_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_page_links_items" ADD CONSTRAINT "contacts_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_page_links_items_locales" ADD CONSTRAINT "contacts_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_blocks_page_links" ADD CONSTRAINT "contacts_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts" ADD CONSTRAINT "contacts_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_locales" ADD CONSTRAINT "contacts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contacts_rels" ADD CONSTRAINT "contacts_rels_contact_categories_fk" FOREIGN KEY ("contact_categories_id") REFERENCES "public"."contact_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "completion_types_locales" ADD CONSTRAINT "completion_types_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."completion_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subject_types_locales" ADD CONSTRAINT "subject_types_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subject_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "obligation_types_locales" ADD CONSTRAINT "obligation_types_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."obligation_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "study_programs_locales" ADD CONSTRAINT "study_programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."study_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_content_columns" ADD CONSTRAINT "subjects_blocks_content_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_content_columns_locales" ADD CONSTRAINT "subjects_blocks_content_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_content_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_content" ADD CONSTRAINT "subjects_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_heading" ADD CONSTRAINT "subjects_blocks_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_heading_locales" ADD CONSTRAINT "subjects_blocks_heading_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_heading"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image" ADD CONSTRAINT "subjects_blocks_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_image" ADD CONSTRAINT "subjects_blocks_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_media_block" ADD CONSTRAINT "subjects_blocks_media_block_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_media_block" ADD CONSTRAINT "subjects_blocks_media_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_table_rows_cells" ADD CONSTRAINT "subjects_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_table_rows_cells_locales" ADD CONSTRAINT "subjects_blocks_table_rows_cells_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_table_rows_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_table_rows" ADD CONSTRAINT "subjects_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_table" ADD CONSTRAINT "subjects_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_collapsible" ADD CONSTRAINT "subjects_blocks_collapsible_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_collapsible_locales" ADD CONSTRAINT "subjects_blocks_collapsible_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_collapsible"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_file_link" ADD CONSTRAINT "subjects_blocks_file_link_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_file_link" ADD CONSTRAINT "subjects_blocks_file_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_file_link_locales" ADD CONSTRAINT "subjects_blocks_file_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_file_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_gallery_images" ADD CONSTRAINT "subjects_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_gallery_images" ADD CONSTRAINT "subjects_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_gallery" ADD CONSTRAINT "subjects_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_contact_reference" ADD CONSTRAINT "subjects_blocks_contact_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_button_link" ADD CONSTRAINT "subjects_blocks_button_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_button_link_locales" ADD CONSTRAINT "subjects_blocks_button_link_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_button_link"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_banner" ADD CONSTRAINT "subjects_blocks_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_banner_locales" ADD CONSTRAINT "subjects_blocks_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_page_links_items" ADD CONSTRAINT "subjects_blocks_page_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_page_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_page_links_items_locales" ADD CONSTRAINT "subjects_blocks_page_links_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_page_links_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_blocks_page_links" ADD CONSTRAINT "subjects_blocks_page_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects" ADD CONSTRAINT "subjects_completion_type_id_completion_types_id_fk" FOREIGN KEY ("completion_type_id") REFERENCES "public"."completion_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects" ADD CONSTRAINT "subjects_subject_type_id_subject_types_id_fk" FOREIGN KEY ("subject_type_id") REFERENCES "public"."subject_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects" ADD CONSTRAINT "subjects_obligation_type_id_obligation_types_id_fk" FOREIGN KEY ("obligation_type_id") REFERENCES "public"."obligation_types"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_locales" ADD CONSTRAINT "subjects_locales_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_locales" ADD CONSTRAINT "subjects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_study_programs_fk" FOREIGN KEY ("study_programs_id") REFERENCES "public"."study_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subjects_rels" ADD CONSTRAINT "subjects_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox_locales" ADD CONSTRAINT "forms_blocks_checkbox_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_checkbox"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_country" ADD CONSTRAINT "forms_blocks_country_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_country_locales" ADD CONSTRAINT "forms_blocks_country_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_country"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email_locales" ADD CONSTRAINT "forms_blocks_email_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_email"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message_locales" ADD CONSTRAINT "forms_blocks_message_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_message"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number_locales" ADD CONSTRAINT "forms_blocks_number_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_number"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options_locales" ADD CONSTRAINT "forms_blocks_select_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_locales" ADD CONSTRAINT "forms_blocks_select_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_state" ADD CONSTRAINT "forms_blocks_state_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_state_locales" ADD CONSTRAINT "forms_blocks_state_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_state"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text_locales" ADD CONSTRAINT "forms_blocks_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea_locales" ADD CONSTRAINT "forms_blocks_textarea_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_textarea"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails_locales" ADD CONSTRAINT "forms_emails_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_emails"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_locales" ADD CONSTRAINT "forms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search" ADD CONSTRAINT "search_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "search_locales" ADD CONSTRAINT "search_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_article_categories_fk" FOREIGN KEY ("article_categories_id") REFERENCES "public"."article_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contact_categories_fk" FOREIGN KEY ("contact_categories_id") REFERENCES "public"."contact_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_completion_types_fk" FOREIGN KEY ("completion_types_id") REFERENCES "public"."completion_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subject_types_fk" FOREIGN KEY ("subject_types_id") REFERENCES "public"."subject_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_obligation_types_fk" FOREIGN KEY ("obligation_types_id") REFERENCES "public"."obligation_types"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_study_programs_fk" FOREIGN KEY ("study_programs_id") REFERENCES "public"."study_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_search_fk" FOREIGN KEY ("search_id") REFERENCES "public"."search"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_desktop_id_media_id_fk" FOREIGN KEY ("logo_desktop_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_mobile_id_media_id_fk" FOREIGN KEY ("logo_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_social_links" ADD CONSTRAINT "footer_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_bottom_links" ADD CONSTRAINT "footer_bottom_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_bottom_links_locales" ADD CONSTRAINT "footer_bottom_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_bottom_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_branding_logo_id_media_id_fk" FOREIGN KEY ("branding_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6_c7_c8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6_c7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6_c7_c8"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_c7_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6_c7"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_c6_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_c6_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5_c6"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_c5_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_c5_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4_c5"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_c4_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_c4_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3_c4"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3" ADD CONSTRAINT "nav_items_c1_c2_c3_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3" ADD CONSTRAINT "nav_items_c1_c2_c3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_c3_locales" ADD CONSTRAINT "nav_items_c1_c2_c3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2_c3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2" ADD CONSTRAINT "nav_items_c1_c2_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2" ADD CONSTRAINT "nav_items_c1_c2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_c2_locales" ADD CONSTRAINT "nav_items_c1_c2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1_c2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1" ADD CONSTRAINT "nav_items_c1_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items_c1" ADD CONSTRAINT "nav_items_c1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_c1_locales" ADD CONSTRAINT "nav_items_c1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items_c1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items" ADD CONSTRAINT "nav_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_items" ADD CONSTRAINT "nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_items_locales" ADD CONSTRAINT "nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "article_translations_locales" ADD CONSTRAINT "article_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."article_translations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_translations_locales" ADD CONSTRAINT "contact_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contact_translations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "subject_translations_locales" ADD CONSTRAINT "subject_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subject_translations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ui_translations_locales" ADD CONSTRAINT "ui_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ui_translations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_slides_order_idx" ON "pages_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slides_parent_id_idx" ON "pages_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slides_image_idx" ON "pages_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_hero_slides_video_idx" ON "pages_blocks_hero_slides" USING btree ("video_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_slides_locales_locale_parent_id_unique" ON "pages_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_heading_order_idx" ON "pages_blocks_heading" USING btree ("_order");
  CREATE INDEX "pages_blocks_heading_parent_id_idx" ON "pages_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_path_idx" ON "pages_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_heading_locales_locale_parent_id_unique" ON "pages_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cta_links_order_idx" ON "pages_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_links_parent_id_idx" ON "pages_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_cta_locales_locale_parent_id_unique" ON "pages_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_content_columns_order_idx" ON "pages_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_columns_parent_id_idx" ON "pages_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_content_columns_locales_locale_parent_id_unique" ON "pages_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_order_idx" ON "pages_blocks_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_parent_id_idx" ON "pages_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_path_idx" ON "pages_blocks_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_image_idx" ON "pages_blocks_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_media_block_order_idx" ON "pages_blocks_media_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_block_parent_id_idx" ON "pages_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_block_path_idx" ON "pages_blocks_media_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_block_media_idx" ON "pages_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "pages_blocks_latest_articles_order_idx" ON "pages_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "pages_blocks_latest_articles_parent_id_idx" ON "pages_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_latest_articles_path_idx" ON "pages_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "pages_blocks_latest_articles_category_idx" ON "pages_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "pages_blocks_latest_articles_locales_locale_parent_id_unique" ON "pages_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_block_items_order_idx" ON "pages_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_block_items_parent_id_idx" ON "pages_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_block_items_icon_idx" ON "pages_blocks_stats_block_items" USING btree ("icon_id");
  CREATE UNIQUE INDEX "pages_blocks_stats_block_items_locales_locale_parent_id_uniq" ON "pages_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_stats_block_order_idx" ON "pages_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_block_parent_id_idx" ON "pages_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_block_path_idx" ON "pages_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_stats_block_locales_locale_parent_id_unique" ON "pages_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_quick_links_items_order_idx" ON "pages_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_items_parent_id_idx" ON "pages_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_items_image_idx" ON "pages_blocks_quick_links_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_quick_links_items_locales_locale_parent_id_uniq" ON "pages_blocks_quick_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_quick_links_order_idx" ON "pages_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_quick_links_parent_id_idx" ON "pages_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quick_links_path_idx" ON "pages_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "pages_blocks_section_order_idx" ON "pages_blocks_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_section_parent_id_idx" ON "pages_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_section_path_idx" ON "pages_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_section_locales_locale_parent_id_unique" ON "pages_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_collapsible_order_idx" ON "pages_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "pages_blocks_collapsible_parent_id_idx" ON "pages_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_collapsible_path_idx" ON "pages_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_collapsible_locales_locale_parent_id_unique" ON "pages_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_file_link_order_idx" ON "pages_blocks_file_link" USING btree ("_order");
  CREATE INDEX "pages_blocks_file_link_parent_id_idx" ON "pages_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_file_link_path_idx" ON "pages_blocks_file_link" USING btree ("_path");
  CREATE INDEX "pages_blocks_file_link_file_idx" ON "pages_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "pages_blocks_file_link_locales_locale_parent_id_unique" ON "pages_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_contact_listing_order_idx" ON "pages_blocks_contact_listing" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_listing_parent_id_idx" ON "pages_blocks_contact_listing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_listing_path_idx" ON "pages_blocks_contact_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_contact_listing_locales_locale_parent_id_unique" ON "pages_blocks_contact_listing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_article_listing_order_idx" ON "pages_blocks_article_listing" USING btree ("_order");
  CREATE INDEX "pages_blocks_article_listing_parent_id_idx" ON "pages_blocks_article_listing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_article_listing_path_idx" ON "pages_blocks_article_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_article_listing_locales_locale_parent_id_unique" ON "pages_blocks_article_listing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_table_rows_cells_order_idx" ON "pages_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_rows_cells_parent_id_idx" ON "pages_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_table_rows_cells_locales_locale_parent_id_uniqu" ON "pages_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_table_rows_order_idx" ON "pages_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_rows_parent_id_idx" ON "pages_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_order_idx" ON "pages_blocks_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_parent_id_idx" ON "pages_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_path_idx" ON "pages_blocks_table" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_reference_order_idx" ON "pages_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_reference_parent_id_idx" ON "pages_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_reference_path_idx" ON "pages_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "pages_blocks_subject_reference_order_idx" ON "pages_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "pages_blocks_subject_reference_parent_id_idx" ON "pages_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_subject_reference_path_idx" ON "pages_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "pages_blocks_button_link_order_idx" ON "pages_blocks_button_link" USING btree ("_order");
  CREATE INDEX "pages_blocks_button_link_parent_id_idx" ON "pages_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_button_link_path_idx" ON "pages_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_button_link_locales_locale_parent_id_unique" ON "pages_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_banner_order_idx" ON "pages_blocks_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_banner_parent_id_idx" ON "pages_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_banner_path_idx" ON "pages_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_banner_locales_locale_parent_id_unique" ON "pages_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_page_links_items_order_idx" ON "pages_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_links_items_parent_id_idx" ON "pages_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_page_links_items_locales_locale_parent_id_uniqu" ON "pages_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_page_links_order_idx" ON "pages_blocks_page_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_links_parent_id_idx" ON "pages_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_links_path_idx" ON "pages_blocks_page_links" USING btree ("_path");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_articles_id_idx" ON "pages_rels" USING btree ("articles_id");
  CREATE INDEX "pages_rels_contacts_id_idx" ON "pages_rels" USING btree ("contacts_id");
  CREATE INDEX "pages_rels_subjects_id_idx" ON "pages_rels" USING btree ("subjects_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_order_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slides_parent_id_idx" ON "_pages_v_blocks_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_image_idx" ON "_pages_v_blocks_hero_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_hero_slides_video_idx" ON "_pages_v_blocks_hero_slides" USING btree ("video_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_slides_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_heading_order_idx" ON "_pages_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_heading_parent_id_idx" ON "_pages_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_path_idx" ON "_pages_v_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_heading_locales_locale_parent_id_unique" ON "_pages_v_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_links_order_idx" ON "_pages_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_links_parent_id_idx" ON "_pages_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_content_columns_order_idx" ON "_pages_v_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_columns_parent_id_idx" ON "_pages_v_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_content_columns_locales_locale_parent_id_uni" ON "_pages_v_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_order_idx" ON "_pages_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_parent_id_idx" ON "_pages_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_path_idx" ON "_pages_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_image_idx" ON "_pages_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_media_block_order_idx" ON "_pages_v_blocks_media_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_block_parent_id_idx" ON "_pages_v_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_block_path_idx" ON "_pages_v_blocks_media_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_block_media_idx" ON "_pages_v_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_latest_articles_order_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_latest_articles_parent_id_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_latest_articles_path_idx" ON "_pages_v_blocks_latest_articles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_latest_articles_category_idx" ON "_pages_v_blocks_latest_articles" USING btree ("category_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_latest_articles_locales_locale_parent_id_uni" ON "_pages_v_blocks_latest_articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_block_items_order_idx" ON "_pages_v_blocks_stats_block_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_block_items_parent_id_idx" ON "_pages_v_blocks_stats_block_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_block_items_icon_idx" ON "_pages_v_blocks_stats_block_items" USING btree ("icon_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_block_items_locales_locale_parent_id_u" ON "_pages_v_blocks_stats_block_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_block_order_idx" ON "_pages_v_blocks_stats_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_block_parent_id_idx" ON "_pages_v_blocks_stats_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_block_path_idx" ON "_pages_v_blocks_stats_block" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_stats_block_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_block_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_order_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_items_parent_id_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_items_image_idx" ON "_pages_v_blocks_quick_links_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_quick_links_items_locales_locale_parent_id_u" ON "_pages_v_blocks_quick_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_order_idx" ON "_pages_v_blocks_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quick_links_parent_id_idx" ON "_pages_v_blocks_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quick_links_path_idx" ON "_pages_v_blocks_quick_links" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_section_order_idx" ON "_pages_v_blocks_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_section_parent_id_idx" ON "_pages_v_blocks_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_section_path_idx" ON "_pages_v_blocks_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_section_locales_locale_parent_id_unique" ON "_pages_v_blocks_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_collapsible_order_idx" ON "_pages_v_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_collapsible_parent_id_idx" ON "_pages_v_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_collapsible_path_idx" ON "_pages_v_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_collapsible_locales_locale_parent_id_unique" ON "_pages_v_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_file_link_order_idx" ON "_pages_v_blocks_file_link" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_file_link_parent_id_idx" ON "_pages_v_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_file_link_path_idx" ON "_pages_v_blocks_file_link" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_file_link_file_idx" ON "_pages_v_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_file_link_locales_locale_parent_id_unique" ON "_pages_v_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_listing_order_idx" ON "_pages_v_blocks_contact_listing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_listing_parent_id_idx" ON "_pages_v_blocks_contact_listing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_listing_path_idx" ON "_pages_v_blocks_contact_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_contact_listing_locales_locale_parent_id_uni" ON "_pages_v_blocks_contact_listing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_article_listing_order_idx" ON "_pages_v_blocks_article_listing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_article_listing_parent_id_idx" ON "_pages_v_blocks_article_listing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_article_listing_path_idx" ON "_pages_v_blocks_article_listing" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_article_listing_locales_locale_parent_id_uni" ON "_pages_v_blocks_article_listing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_table_rows_cells_order_idx" ON "_pages_v_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_rows_cells_parent_id_idx" ON "_pages_v_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_table_rows_cells_locales_locale_parent_id_un" ON "_pages_v_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_table_rows_order_idx" ON "_pages_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_rows_parent_id_idx" ON "_pages_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_order_idx" ON "_pages_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_parent_id_idx" ON "_pages_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_path_idx" ON "_pages_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_reference_order_idx" ON "_pages_v_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_reference_parent_id_idx" ON "_pages_v_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_reference_path_idx" ON "_pages_v_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_subject_reference_order_idx" ON "_pages_v_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_subject_reference_parent_id_idx" ON "_pages_v_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_subject_reference_path_idx" ON "_pages_v_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_button_link_order_idx" ON "_pages_v_blocks_button_link" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_button_link_parent_id_idx" ON "_pages_v_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_button_link_path_idx" ON "_pages_v_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_button_link_locales_locale_parent_id_unique" ON "_pages_v_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_banner_order_idx" ON "_pages_v_blocks_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_banner_parent_id_idx" ON "_pages_v_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_banner_path_idx" ON "_pages_v_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_banner_locales_locale_parent_id_unique" ON "_pages_v_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_page_links_items_order_idx" ON "_pages_v_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_links_items_parent_id_idx" ON "_pages_v_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_page_links_items_locales_locale_parent_id_un" ON "_pages_v_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_page_links_order_idx" ON "_pages_v_blocks_page_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_links_parent_id_idx" ON "_pages_v_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_links_path_idx" ON "_pages_v_blocks_page_links" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_articles_id_idx" ON "_pages_v_rels" USING btree ("articles_id");
  CREATE INDEX "_pages_v_rels_contacts_id_idx" ON "_pages_v_rels" USING btree ("contacts_id");
  CREATE INDEX "_pages_v_rels_subjects_id_idx" ON "_pages_v_rels" USING btree ("subjects_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_xlarge_sizes_xlarge_filename_idx" ON "media" USING btree ("sizes_xlarge_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "article_categories_slug_idx" ON "article_categories" USING btree ("slug");
  CREATE INDEX "article_categories_updated_at_idx" ON "article_categories" USING btree ("updated_at");
  CREATE INDEX "article_categories_created_at_idx" ON "article_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "article_categories_locales_locale_parent_id_unique" ON "article_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_content_columns_order_idx" ON "articles_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "articles_blocks_content_columns_parent_id_idx" ON "articles_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_content_columns_locales_locale_parent_id_uni" ON "articles_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_content_order_idx" ON "articles_blocks_content" USING btree ("_order");
  CREATE INDEX "articles_blocks_content_parent_id_idx" ON "articles_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_content_path_idx" ON "articles_blocks_content" USING btree ("_path");
  CREATE INDEX "articles_blocks_heading_order_idx" ON "articles_blocks_heading" USING btree ("_order");
  CREATE INDEX "articles_blocks_heading_parent_id_idx" ON "articles_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_heading_path_idx" ON "articles_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_heading_locales_locale_parent_id_unique" ON "articles_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_image_order_idx" ON "articles_blocks_image" USING btree ("_order");
  CREATE INDEX "articles_blocks_image_parent_id_idx" ON "articles_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_image_path_idx" ON "articles_blocks_image" USING btree ("_path");
  CREATE INDEX "articles_blocks_image_image_idx" ON "articles_blocks_image" USING btree ("image_id");
  CREATE INDEX "articles_blocks_media_block_order_idx" ON "articles_blocks_media_block" USING btree ("_order");
  CREATE INDEX "articles_blocks_media_block_parent_id_idx" ON "articles_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_media_block_path_idx" ON "articles_blocks_media_block" USING btree ("_path");
  CREATE INDEX "articles_blocks_media_block_media_idx" ON "articles_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "articles_blocks_gallery_images_order_idx" ON "articles_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "articles_blocks_gallery_images_parent_id_idx" ON "articles_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_gallery_images_image_idx" ON "articles_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "articles_blocks_gallery_order_idx" ON "articles_blocks_gallery" USING btree ("_order");
  CREATE INDEX "articles_blocks_gallery_parent_id_idx" ON "articles_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_gallery_path_idx" ON "articles_blocks_gallery" USING btree ("_path");
  CREATE INDEX "articles_blocks_table_rows_cells_order_idx" ON "articles_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "articles_blocks_table_rows_cells_parent_id_idx" ON "articles_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_table_rows_cells_locales_locale_parent_id_un" ON "articles_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_table_rows_order_idx" ON "articles_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "articles_blocks_table_rows_parent_id_idx" ON "articles_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_table_order_idx" ON "articles_blocks_table" USING btree ("_order");
  CREATE INDEX "articles_blocks_table_parent_id_idx" ON "articles_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_table_path_idx" ON "articles_blocks_table" USING btree ("_path");
  CREATE INDEX "articles_blocks_collapsible_order_idx" ON "articles_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "articles_blocks_collapsible_parent_id_idx" ON "articles_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_collapsible_path_idx" ON "articles_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_collapsible_locales_locale_parent_id_unique" ON "articles_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_file_link_order_idx" ON "articles_blocks_file_link" USING btree ("_order");
  CREATE INDEX "articles_blocks_file_link_parent_id_idx" ON "articles_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_file_link_path_idx" ON "articles_blocks_file_link" USING btree ("_path");
  CREATE INDEX "articles_blocks_file_link_file_idx" ON "articles_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "articles_blocks_file_link_locales_locale_parent_id_unique" ON "articles_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_contact_reference_order_idx" ON "articles_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "articles_blocks_contact_reference_parent_id_idx" ON "articles_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_contact_reference_path_idx" ON "articles_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "articles_blocks_subject_reference_order_idx" ON "articles_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "articles_blocks_subject_reference_parent_id_idx" ON "articles_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_subject_reference_path_idx" ON "articles_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "articles_blocks_cta_links_order_idx" ON "articles_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "articles_blocks_cta_links_parent_id_idx" ON "articles_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_cta_order_idx" ON "articles_blocks_cta" USING btree ("_order");
  CREATE INDEX "articles_blocks_cta_parent_id_idx" ON "articles_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_cta_path_idx" ON "articles_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_cta_locales_locale_parent_id_unique" ON "articles_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_button_link_order_idx" ON "articles_blocks_button_link" USING btree ("_order");
  CREATE INDEX "articles_blocks_button_link_parent_id_idx" ON "articles_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_button_link_path_idx" ON "articles_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_button_link_locales_locale_parent_id_unique" ON "articles_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_banner_order_idx" ON "articles_blocks_banner" USING btree ("_order");
  CREATE INDEX "articles_blocks_banner_parent_id_idx" ON "articles_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_banner_path_idx" ON "articles_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "articles_blocks_banner_locales_locale_parent_id_unique" ON "articles_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_page_links_items_order_idx" ON "articles_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "articles_blocks_page_links_items_parent_id_idx" ON "articles_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_page_links_items_locales_locale_parent_id_un" ON "articles_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_page_links_order_idx" ON "articles_blocks_page_links" USING btree ("_order");
  CREATE INDEX "articles_blocks_page_links_parent_id_idx" ON "articles_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_page_links_path_idx" ON "articles_blocks_page_links" USING btree ("_path");
  CREATE INDEX "articles_hero_image_idx" ON "articles" USING btree ("hero_image_id");
  CREATE INDEX "articles_category_idx" ON "articles" USING btree ("category_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "articles_meta_meta_image_idx" ON "articles_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "articles_locales_locale_parent_id_unique" ON "articles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_rels_order_idx" ON "articles_rels" USING btree ("order");
  CREATE INDEX "articles_rels_parent_idx" ON "articles_rels" USING btree ("parent_id");
  CREATE INDEX "articles_rels_path_idx" ON "articles_rels" USING btree ("path");
  CREATE INDEX "articles_rels_pages_id_idx" ON "articles_rels" USING btree ("pages_id");
  CREATE INDEX "articles_rels_articles_id_idx" ON "articles_rels" USING btree ("articles_id");
  CREATE INDEX "articles_rels_contacts_id_idx" ON "articles_rels" USING btree ("contacts_id");
  CREATE INDEX "articles_rels_subjects_id_idx" ON "articles_rels" USING btree ("subjects_id");
  CREATE INDEX "_articles_v_blocks_content_columns_order_idx" ON "_articles_v_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_content_columns_parent_id_idx" ON "_articles_v_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_content_columns_locales_locale_parent_id_" ON "_articles_v_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_content_order_idx" ON "_articles_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_content_parent_id_idx" ON "_articles_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_content_path_idx" ON "_articles_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_heading_order_idx" ON "_articles_v_blocks_heading" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_heading_parent_id_idx" ON "_articles_v_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_heading_path_idx" ON "_articles_v_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_heading_locales_locale_parent_id_unique" ON "_articles_v_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_image_order_idx" ON "_articles_v_blocks_image" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_image_parent_id_idx" ON "_articles_v_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_image_path_idx" ON "_articles_v_blocks_image" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_image_image_idx" ON "_articles_v_blocks_image" USING btree ("image_id");
  CREATE INDEX "_articles_v_blocks_media_block_order_idx" ON "_articles_v_blocks_media_block" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_media_block_parent_id_idx" ON "_articles_v_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_media_block_path_idx" ON "_articles_v_blocks_media_block" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_media_block_media_idx" ON "_articles_v_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "_articles_v_blocks_gallery_images_order_idx" ON "_articles_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_gallery_images_parent_id_idx" ON "_articles_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_gallery_images_image_idx" ON "_articles_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_articles_v_blocks_gallery_order_idx" ON "_articles_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_gallery_parent_id_idx" ON "_articles_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_gallery_path_idx" ON "_articles_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_table_rows_cells_order_idx" ON "_articles_v_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_table_rows_cells_parent_id_idx" ON "_articles_v_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_table_rows_cells_locales_locale_parent_id" ON "_articles_v_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_table_rows_order_idx" ON "_articles_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_table_rows_parent_id_idx" ON "_articles_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_table_order_idx" ON "_articles_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_table_parent_id_idx" ON "_articles_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_table_path_idx" ON "_articles_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_collapsible_order_idx" ON "_articles_v_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_collapsible_parent_id_idx" ON "_articles_v_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_collapsible_path_idx" ON "_articles_v_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_collapsible_locales_locale_parent_id_uniq" ON "_articles_v_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_file_link_order_idx" ON "_articles_v_blocks_file_link" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_file_link_parent_id_idx" ON "_articles_v_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_file_link_path_idx" ON "_articles_v_blocks_file_link" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_file_link_file_idx" ON "_articles_v_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_file_link_locales_locale_parent_id_unique" ON "_articles_v_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_contact_reference_order_idx" ON "_articles_v_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_contact_reference_parent_id_idx" ON "_articles_v_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_contact_reference_path_idx" ON "_articles_v_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_subject_reference_order_idx" ON "_articles_v_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_subject_reference_parent_id_idx" ON "_articles_v_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_subject_reference_path_idx" ON "_articles_v_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_cta_links_order_idx" ON "_articles_v_blocks_cta_links" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_cta_links_parent_id_idx" ON "_articles_v_blocks_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_cta_order_idx" ON "_articles_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_cta_parent_id_idx" ON "_articles_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_cta_path_idx" ON "_articles_v_blocks_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_cta_locales_locale_parent_id_unique" ON "_articles_v_blocks_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_button_link_order_idx" ON "_articles_v_blocks_button_link" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_button_link_parent_id_idx" ON "_articles_v_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_button_link_path_idx" ON "_articles_v_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_button_link_locales_locale_parent_id_uniq" ON "_articles_v_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_banner_order_idx" ON "_articles_v_blocks_banner" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_banner_parent_id_idx" ON "_articles_v_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_banner_path_idx" ON "_articles_v_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "_articles_v_blocks_banner_locales_locale_parent_id_unique" ON "_articles_v_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_page_links_items_order_idx" ON "_articles_v_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_page_links_items_parent_id_idx" ON "_articles_v_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_page_links_items_locales_locale_parent_id" ON "_articles_v_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_page_links_order_idx" ON "_articles_v_blocks_page_links" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_page_links_parent_id_idx" ON "_articles_v_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_page_links_path_idx" ON "_articles_v_blocks_page_links" USING btree ("_path");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_hero_image_idx" ON "_articles_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_articles_v_version_version_category_idx" ON "_articles_v" USING btree ("version_category_id");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_snapshot_idx" ON "_articles_v" USING btree ("snapshot");
  CREATE INDEX "_articles_v_published_locale_idx" ON "_articles_v" USING btree ("published_locale");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_autosave_idx" ON "_articles_v" USING btree ("autosave");
  CREATE INDEX "_articles_v_version_meta_version_meta_image_idx" ON "_articles_v_locales" USING btree ("version_meta_image_id","_locale");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_articles_v_locales_locale_parent_id_unique" ON "_articles_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_rels_order_idx" ON "_articles_v_rels" USING btree ("order");
  CREATE INDEX "_articles_v_rels_parent_idx" ON "_articles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_articles_v_rels_path_idx" ON "_articles_v_rels" USING btree ("path");
  CREATE INDEX "_articles_v_rels_pages_id_idx" ON "_articles_v_rels" USING btree ("pages_id");
  CREATE INDEX "_articles_v_rels_articles_id_idx" ON "_articles_v_rels" USING btree ("articles_id");
  CREATE INDEX "_articles_v_rels_contacts_id_idx" ON "_articles_v_rels" USING btree ("contacts_id");
  CREATE INDEX "_articles_v_rels_subjects_id_idx" ON "_articles_v_rels" USING btree ("subjects_id");
  CREATE UNIQUE INDEX "contact_categories_slug_idx" ON "contact_categories" USING btree ("slug");
  CREATE INDEX "contact_categories_updated_at_idx" ON "contact_categories" USING btree ("updated_at");
  CREATE INDEX "contact_categories_created_at_idx" ON "contact_categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "contact_categories_locales_locale_parent_id_unique" ON "contact_categories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_content_columns_order_idx" ON "contacts_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "contacts_blocks_content_columns_parent_id_idx" ON "contacts_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_content_columns_locales_locale_parent_id_uni" ON "contacts_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_content_order_idx" ON "contacts_blocks_content" USING btree ("_order");
  CREATE INDEX "contacts_blocks_content_parent_id_idx" ON "contacts_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_content_path_idx" ON "contacts_blocks_content" USING btree ("_path");
  CREATE INDEX "contacts_blocks_heading_order_idx" ON "contacts_blocks_heading" USING btree ("_order");
  CREATE INDEX "contacts_blocks_heading_parent_id_idx" ON "contacts_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_heading_path_idx" ON "contacts_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_heading_locales_locale_parent_id_unique" ON "contacts_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_image_order_idx" ON "contacts_blocks_image" USING btree ("_order");
  CREATE INDEX "contacts_blocks_image_parent_id_idx" ON "contacts_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_image_path_idx" ON "contacts_blocks_image" USING btree ("_path");
  CREATE INDEX "contacts_blocks_image_image_idx" ON "contacts_blocks_image" USING btree ("image_id");
  CREATE INDEX "contacts_blocks_media_block_order_idx" ON "contacts_blocks_media_block" USING btree ("_order");
  CREATE INDEX "contacts_blocks_media_block_parent_id_idx" ON "contacts_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_media_block_path_idx" ON "contacts_blocks_media_block" USING btree ("_path");
  CREATE INDEX "contacts_blocks_media_block_media_idx" ON "contacts_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "contacts_blocks_table_rows_cells_order_idx" ON "contacts_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "contacts_blocks_table_rows_cells_parent_id_idx" ON "contacts_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_table_rows_cells_locales_locale_parent_id_un" ON "contacts_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_table_rows_order_idx" ON "contacts_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "contacts_blocks_table_rows_parent_id_idx" ON "contacts_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_table_order_idx" ON "contacts_blocks_table" USING btree ("_order");
  CREATE INDEX "contacts_blocks_table_parent_id_idx" ON "contacts_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_table_path_idx" ON "contacts_blocks_table" USING btree ("_path");
  CREATE INDEX "contacts_blocks_collapsible_order_idx" ON "contacts_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "contacts_blocks_collapsible_parent_id_idx" ON "contacts_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_collapsible_path_idx" ON "contacts_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_collapsible_locales_locale_parent_id_unique" ON "contacts_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_file_link_order_idx" ON "contacts_blocks_file_link" USING btree ("_order");
  CREATE INDEX "contacts_blocks_file_link_parent_id_idx" ON "contacts_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_file_link_path_idx" ON "contacts_blocks_file_link" USING btree ("_path");
  CREATE INDEX "contacts_blocks_file_link_file_idx" ON "contacts_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "contacts_blocks_file_link_locales_locale_parent_id_unique" ON "contacts_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_subject_reference_order_idx" ON "contacts_blocks_subject_reference" USING btree ("_order");
  CREATE INDEX "contacts_blocks_subject_reference_parent_id_idx" ON "contacts_blocks_subject_reference" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_subject_reference_path_idx" ON "contacts_blocks_subject_reference" USING btree ("_path");
  CREATE INDEX "contacts_blocks_button_link_order_idx" ON "contacts_blocks_button_link" USING btree ("_order");
  CREATE INDEX "contacts_blocks_button_link_parent_id_idx" ON "contacts_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_button_link_path_idx" ON "contacts_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_button_link_locales_locale_parent_id_unique" ON "contacts_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_banner_order_idx" ON "contacts_blocks_banner" USING btree ("_order");
  CREATE INDEX "contacts_blocks_banner_parent_id_idx" ON "contacts_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_banner_path_idx" ON "contacts_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "contacts_blocks_banner_locales_locale_parent_id_unique" ON "contacts_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_page_links_items_order_idx" ON "contacts_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "contacts_blocks_page_links_items_parent_id_idx" ON "contacts_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "contacts_blocks_page_links_items_locales_locale_parent_id_un" ON "contacts_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_blocks_page_links_order_idx" ON "contacts_blocks_page_links" USING btree ("_order");
  CREATE INDEX "contacts_blocks_page_links_parent_id_idx" ON "contacts_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "contacts_blocks_page_links_path_idx" ON "contacts_blocks_page_links" USING btree ("_path");
  CREATE INDEX "contacts_photo_idx" ON "contacts" USING btree ("photo_id");
  CREATE UNIQUE INDEX "contacts_slug_idx" ON "contacts" USING btree ("slug");
  CREATE INDEX "contacts_updated_at_idx" ON "contacts" USING btree ("updated_at");
  CREATE INDEX "contacts_created_at_idx" ON "contacts" USING btree ("created_at");
  CREATE UNIQUE INDEX "contacts_locales_locale_parent_id_unique" ON "contacts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contacts_rels_order_idx" ON "contacts_rels" USING btree ("order");
  CREATE INDEX "contacts_rels_parent_idx" ON "contacts_rels" USING btree ("parent_id");
  CREATE INDEX "contacts_rels_path_idx" ON "contacts_rels" USING btree ("path");
  CREATE INDEX "contacts_rels_pages_id_idx" ON "contacts_rels" USING btree ("pages_id");
  CREATE INDEX "contacts_rels_articles_id_idx" ON "contacts_rels" USING btree ("articles_id");
  CREATE INDEX "contacts_rels_subjects_id_idx" ON "contacts_rels" USING btree ("subjects_id");
  CREATE INDEX "contacts_rels_contact_categories_id_idx" ON "contacts_rels" USING btree ("contact_categories_id");
  CREATE UNIQUE INDEX "completion_types_value_idx" ON "completion_types" USING btree ("value");
  CREATE INDEX "completion_types_updated_at_idx" ON "completion_types" USING btree ("updated_at");
  CREATE INDEX "completion_types_created_at_idx" ON "completion_types" USING btree ("created_at");
  CREATE UNIQUE INDEX "completion_types_locales_locale_parent_id_unique" ON "completion_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "subject_types_value_idx" ON "subject_types" USING btree ("value");
  CREATE INDEX "subject_types_updated_at_idx" ON "subject_types" USING btree ("updated_at");
  CREATE INDEX "subject_types_created_at_idx" ON "subject_types" USING btree ("created_at");
  CREATE UNIQUE INDEX "subject_types_locales_locale_parent_id_unique" ON "subject_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "obligation_types_value_idx" ON "obligation_types" USING btree ("value");
  CREATE INDEX "obligation_types_updated_at_idx" ON "obligation_types" USING btree ("updated_at");
  CREATE INDEX "obligation_types_created_at_idx" ON "obligation_types" USING btree ("created_at");
  CREATE UNIQUE INDEX "obligation_types_locales_locale_parent_id_unique" ON "obligation_types_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "study_programs_value_idx" ON "study_programs" USING btree ("value");
  CREATE INDEX "study_programs_updated_at_idx" ON "study_programs" USING btree ("updated_at");
  CREATE INDEX "study_programs_created_at_idx" ON "study_programs" USING btree ("created_at");
  CREATE UNIQUE INDEX "study_programs_slug_idx" ON "study_programs_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "study_programs_locales_locale_parent_id_unique" ON "study_programs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_content_columns_order_idx" ON "subjects_blocks_content_columns" USING btree ("_order");
  CREATE INDEX "subjects_blocks_content_columns_parent_id_idx" ON "subjects_blocks_content_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_content_columns_locales_locale_parent_id_uni" ON "subjects_blocks_content_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_content_order_idx" ON "subjects_blocks_content" USING btree ("_order");
  CREATE INDEX "subjects_blocks_content_parent_id_idx" ON "subjects_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_content_path_idx" ON "subjects_blocks_content" USING btree ("_path");
  CREATE INDEX "subjects_blocks_heading_order_idx" ON "subjects_blocks_heading" USING btree ("_order");
  CREATE INDEX "subjects_blocks_heading_parent_id_idx" ON "subjects_blocks_heading" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_heading_path_idx" ON "subjects_blocks_heading" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_heading_locales_locale_parent_id_unique" ON "subjects_blocks_heading_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_image_order_idx" ON "subjects_blocks_image" USING btree ("_order");
  CREATE INDEX "subjects_blocks_image_parent_id_idx" ON "subjects_blocks_image" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_image_path_idx" ON "subjects_blocks_image" USING btree ("_path");
  CREATE INDEX "subjects_blocks_image_image_idx" ON "subjects_blocks_image" USING btree ("image_id");
  CREATE INDEX "subjects_blocks_media_block_order_idx" ON "subjects_blocks_media_block" USING btree ("_order");
  CREATE INDEX "subjects_blocks_media_block_parent_id_idx" ON "subjects_blocks_media_block" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_media_block_path_idx" ON "subjects_blocks_media_block" USING btree ("_path");
  CREATE INDEX "subjects_blocks_media_block_media_idx" ON "subjects_blocks_media_block" USING btree ("media_id");
  CREATE INDEX "subjects_blocks_table_rows_cells_order_idx" ON "subjects_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "subjects_blocks_table_rows_cells_parent_id_idx" ON "subjects_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_table_rows_cells_locales_locale_parent_id_un" ON "subjects_blocks_table_rows_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_table_rows_order_idx" ON "subjects_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "subjects_blocks_table_rows_parent_id_idx" ON "subjects_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_table_order_idx" ON "subjects_blocks_table" USING btree ("_order");
  CREATE INDEX "subjects_blocks_table_parent_id_idx" ON "subjects_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_table_path_idx" ON "subjects_blocks_table" USING btree ("_path");
  CREATE INDEX "subjects_blocks_collapsible_order_idx" ON "subjects_blocks_collapsible" USING btree ("_order");
  CREATE INDEX "subjects_blocks_collapsible_parent_id_idx" ON "subjects_blocks_collapsible" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_collapsible_path_idx" ON "subjects_blocks_collapsible" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_collapsible_locales_locale_parent_id_unique" ON "subjects_blocks_collapsible_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_file_link_order_idx" ON "subjects_blocks_file_link" USING btree ("_order");
  CREATE INDEX "subjects_blocks_file_link_parent_id_idx" ON "subjects_blocks_file_link" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_file_link_path_idx" ON "subjects_blocks_file_link" USING btree ("_path");
  CREATE INDEX "subjects_blocks_file_link_file_idx" ON "subjects_blocks_file_link" USING btree ("file_id");
  CREATE UNIQUE INDEX "subjects_blocks_file_link_locales_locale_parent_id_unique" ON "subjects_blocks_file_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_gallery_images_order_idx" ON "subjects_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "subjects_blocks_gallery_images_parent_id_idx" ON "subjects_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_gallery_images_image_idx" ON "subjects_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "subjects_blocks_gallery_order_idx" ON "subjects_blocks_gallery" USING btree ("_order");
  CREATE INDEX "subjects_blocks_gallery_parent_id_idx" ON "subjects_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_gallery_path_idx" ON "subjects_blocks_gallery" USING btree ("_path");
  CREATE INDEX "subjects_blocks_contact_reference_order_idx" ON "subjects_blocks_contact_reference" USING btree ("_order");
  CREATE INDEX "subjects_blocks_contact_reference_parent_id_idx" ON "subjects_blocks_contact_reference" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_contact_reference_path_idx" ON "subjects_blocks_contact_reference" USING btree ("_path");
  CREATE INDEX "subjects_blocks_button_link_order_idx" ON "subjects_blocks_button_link" USING btree ("_order");
  CREATE INDEX "subjects_blocks_button_link_parent_id_idx" ON "subjects_blocks_button_link" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_button_link_path_idx" ON "subjects_blocks_button_link" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_button_link_locales_locale_parent_id_unique" ON "subjects_blocks_button_link_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_banner_order_idx" ON "subjects_blocks_banner" USING btree ("_order");
  CREATE INDEX "subjects_blocks_banner_parent_id_idx" ON "subjects_blocks_banner" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_banner_path_idx" ON "subjects_blocks_banner" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_blocks_banner_locales_locale_parent_id_unique" ON "subjects_blocks_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_page_links_items_order_idx" ON "subjects_blocks_page_links_items" USING btree ("_order");
  CREATE INDEX "subjects_blocks_page_links_items_parent_id_idx" ON "subjects_blocks_page_links_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "subjects_blocks_page_links_items_locales_locale_parent_id_un" ON "subjects_blocks_page_links_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_blocks_page_links_order_idx" ON "subjects_blocks_page_links" USING btree ("_order");
  CREATE INDEX "subjects_blocks_page_links_parent_id_idx" ON "subjects_blocks_page_links" USING btree ("_parent_id");
  CREATE INDEX "subjects_blocks_page_links_path_idx" ON "subjects_blocks_page_links" USING btree ("_path");
  CREATE UNIQUE INDEX "subjects_code_idx" ON "subjects" USING btree ("code");
  CREATE INDEX "subjects_completion_type_idx" ON "subjects" USING btree ("completion_type_id");
  CREATE INDEX "subjects_subject_type_idx" ON "subjects" USING btree ("subject_type_id");
  CREATE INDEX "subjects_obligation_type_idx" ON "subjects" USING btree ("obligation_type_id");
  CREATE INDEX "subjects_updated_at_idx" ON "subjects" USING btree ("updated_at");
  CREATE INDEX "subjects_created_at_idx" ON "subjects" USING btree ("created_at");
  CREATE INDEX "subjects_meta_meta_image_idx" ON "subjects_locales" USING btree ("meta_image_id","_locale");
  CREATE UNIQUE INDEX "subjects_slug_idx" ON "subjects_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "subjects_locales_locale_parent_id_unique" ON "subjects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "subjects_rels_order_idx" ON "subjects_rels" USING btree ("order");
  CREATE INDEX "subjects_rels_parent_idx" ON "subjects_rels" USING btree ("parent_id");
  CREATE INDEX "subjects_rels_path_idx" ON "subjects_rels" USING btree ("path");
  CREATE INDEX "subjects_rels_contacts_id_idx" ON "subjects_rels" USING btree ("contacts_id");
  CREATE INDEX "subjects_rels_study_programs_id_idx" ON "subjects_rels" USING btree ("study_programs_id");
  CREATE INDEX "subjects_rels_pages_id_idx" ON "subjects_rels" USING btree ("pages_id");
  CREATE INDEX "subjects_rels_articles_id_idx" ON "subjects_rels" USING btree ("articles_id");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_articles_id_idx" ON "redirects_rels" USING btree ("articles_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_checkbox_locales_locale_parent_id_unique" ON "forms_blocks_checkbox_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_country_order_idx" ON "forms_blocks_country" USING btree ("_order");
  CREATE INDEX "forms_blocks_country_parent_id_idx" ON "forms_blocks_country" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_path_idx" ON "forms_blocks_country" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_country_locales_locale_parent_id_unique" ON "forms_blocks_country_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_email_locales_locale_parent_id_unique" ON "forms_blocks_email_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_message_locales_locale_parent_id_unique" ON "forms_blocks_message_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_number_locales_locale_parent_id_unique" ON "forms_blocks_number_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_blocks_select_options_locales_locale_parent_id_unique" ON "forms_blocks_select_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_select_locales_locale_parent_id_unique" ON "forms_blocks_select_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_state_order_idx" ON "forms_blocks_state" USING btree ("_order");
  CREATE INDEX "forms_blocks_state_parent_id_idx" ON "forms_blocks_state" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_path_idx" ON "forms_blocks_state" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_state_locales_locale_parent_id_unique" ON "forms_blocks_state_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_text_locales_locale_parent_id_unique" ON "forms_blocks_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE UNIQUE INDEX "forms_blocks_textarea_locales_locale_parent_id_unique" ON "forms_blocks_textarea_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_emails_locales_locale_parent_id_unique" ON "forms_emails_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE UNIQUE INDEX "forms_locales_locale_parent_id_unique" ON "forms_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  CREATE INDEX "search_meta_meta_image_idx" ON "search" USING btree ("meta_image_id");
  CREATE INDEX "search_updated_at_idx" ON "search" USING btree ("updated_at");
  CREATE INDEX "search_created_at_idx" ON "search" USING btree ("created_at");
  CREATE UNIQUE INDEX "search_locales_locale_parent_id_unique" ON "search_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "search_rels_order_idx" ON "search_rels" USING btree ("order");
  CREATE INDEX "search_rels_parent_idx" ON "search_rels" USING btree ("parent_id");
  CREATE INDEX "search_rels_path_idx" ON "search_rels" USING btree ("path");
  CREATE INDEX "search_rels_pages_id_idx" ON "search_rels" USING btree ("pages_id");
  CREATE INDEX "search_rels_articles_id_idx" ON "search_rels" USING btree ("articles_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_article_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("article_categories_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_contact_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("contact_categories_id");
  CREATE INDEX "payload_locked_documents_rels_contacts_id_idx" ON "payload_locked_documents_rels" USING btree ("contacts_id");
  CREATE INDEX "payload_locked_documents_rels_completion_types_id_idx" ON "payload_locked_documents_rels" USING btree ("completion_types_id");
  CREATE INDEX "payload_locked_documents_rels_subject_types_id_idx" ON "payload_locked_documents_rels" USING btree ("subject_types_id");
  CREATE INDEX "payload_locked_documents_rels_obligation_types_id_idx" ON "payload_locked_documents_rels" USING btree ("obligation_types_id");
  CREATE INDEX "payload_locked_documents_rels_study_programs_id_idx" ON "payload_locked_documents_rels" USING btree ("study_programs_id");
  CREATE INDEX "payload_locked_documents_rels_subjects_id_idx" ON "payload_locked_documents_rels" USING btree ("subjects_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_search_id_idx" ON "payload_locked_documents_rels" USING btree ("search_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_logo_logo_desktop_idx" ON "header" USING btree ("logo_desktop_id");
  CREATE INDEX "header_logo_logo_mobile_idx" ON "header" USING btree ("logo_mobile_id");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_social_links_order_idx" ON "footer_social_links" USING btree ("_order");
  CREATE INDEX "footer_social_links_parent_id_idx" ON "footer_social_links" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_bottom_links_order_idx" ON "footer_bottom_links" USING btree ("_order");
  CREATE INDEX "footer_bottom_links_parent_id_idx" ON "footer_bottom_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_bottom_links_locales_locale_parent_id_unique" ON "footer_bottom_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_branding_branding_logo_idx" ON "footer" USING btree ("branding_logo_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_order_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_parent_id_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_page_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales_locale_parent_i" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_order_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_parent_id_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_page_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales_locale_parent_id_u" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_order_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_parent_id_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_page_idx" ON "nav_items_c1_c2_c3_c4_c5_c6_c7" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_c5_c6_c7_locales_locale_parent_id_uniq" ON "nav_items_c1_c2_c3_c4_c5_c6_c7_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_order_idx" ON "nav_items_c1_c2_c3_c4_c5_c6" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_parent_id_idx" ON "nav_items_c1_c2_c3_c4_c5_c6" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_c6_page_idx" ON "nav_items_c1_c2_c3_c4_c5_c6" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_c5_c6_locales_locale_parent_id_unique" ON "nav_items_c1_c2_c3_c4_c5_c6_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_order_idx" ON "nav_items_c1_c2_c3_c4_c5" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_parent_id_idx" ON "nav_items_c1_c2_c3_c4_c5" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_c5_page_idx" ON "nav_items_c1_c2_c3_c4_c5" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_c5_locales_locale_parent_id_unique" ON "nav_items_c1_c2_c3_c4_c5_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_order_idx" ON "nav_items_c1_c2_c3_c4" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_c4_parent_id_idx" ON "nav_items_c1_c2_c3_c4" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_c4_page_idx" ON "nav_items_c1_c2_c3_c4" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_c4_locales_locale_parent_id_unique" ON "nav_items_c1_c2_c3_c4_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_order_idx" ON "nav_items_c1_c2_c3" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_c3_parent_id_idx" ON "nav_items_c1_c2_c3" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_c3_page_idx" ON "nav_items_c1_c2_c3" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_c3_locales_locale_parent_id_unique" ON "nav_items_c1_c2_c3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_c2_order_idx" ON "nav_items_c1_c2" USING btree ("_order");
  CREATE INDEX "nav_items_c1_c2_parent_id_idx" ON "nav_items_c1_c2" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_c2_page_idx" ON "nav_items_c1_c2" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_c2_locales_locale_parent_id_unique" ON "nav_items_c1_c2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_c1_order_idx" ON "nav_items_c1" USING btree ("_order");
  CREATE INDEX "nav_items_c1_parent_id_idx" ON "nav_items_c1" USING btree ("_parent_id");
  CREATE INDEX "nav_items_c1_page_idx" ON "nav_items_c1" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_c1_locales_locale_parent_id_unique" ON "nav_items_c1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "nav_items_order_idx" ON "nav_items" USING btree ("_order");
  CREATE INDEX "nav_items_parent_id_idx" ON "nav_items" USING btree ("_parent_id");
  CREATE INDEX "nav_items_page_idx" ON "nav_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "nav_items_locales_locale_parent_id_unique" ON "nav_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "article_translations_locales_locale_parent_id_unique" ON "article_translations_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "contact_translations_locales_locale_parent_id_unique" ON "contact_translations_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "subject_translations_locales_locale_parent_id_unique" ON "subject_translations_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "ui_translations_locales_locale_parent_id_unique" ON "ui_translations_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_slides" CASCADE;
  DROP TABLE "pages_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_heading" CASCADE;
  DROP TABLE "pages_blocks_heading_locales" CASCADE;
  DROP TABLE "pages_blocks_cta_links" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_cta_locales" CASCADE;
  DROP TABLE "pages_blocks_content_columns" CASCADE;
  DROP TABLE "pages_blocks_content_columns_locales" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_image" CASCADE;
  DROP TABLE "pages_blocks_media_block" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "pages_blocks_latest_articles" CASCADE;
  DROP TABLE "pages_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "pages_blocks_stats_block_items" CASCADE;
  DROP TABLE "pages_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "pages_blocks_stats_block" CASCADE;
  DROP TABLE "pages_blocks_stats_block_locales" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items" CASCADE;
  DROP TABLE "pages_blocks_quick_links_items_locales" CASCADE;
  DROP TABLE "pages_blocks_quick_links" CASCADE;
  DROP TABLE "pages_blocks_section" CASCADE;
  DROP TABLE "pages_blocks_section_locales" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_collapsible" CASCADE;
  DROP TABLE "pages_blocks_collapsible_locales" CASCADE;
  DROP TABLE "pages_blocks_file_link" CASCADE;
  DROP TABLE "pages_blocks_file_link_locales" CASCADE;
  DROP TABLE "pages_blocks_contact_listing" CASCADE;
  DROP TABLE "pages_blocks_contact_listing_locales" CASCADE;
  DROP TABLE "pages_blocks_article_listing" CASCADE;
  DROP TABLE "pages_blocks_article_listing_locales" CASCADE;
  DROP TABLE "pages_blocks_table_rows_cells" CASCADE;
  DROP TABLE "pages_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "pages_blocks_table_rows" CASCADE;
  DROP TABLE "pages_blocks_table" CASCADE;
  DROP TABLE "pages_blocks_contact_reference" CASCADE;
  DROP TABLE "pages_blocks_subject_reference" CASCADE;
  DROP TABLE "pages_blocks_button_link" CASCADE;
  DROP TABLE "pages_blocks_button_link_locales" CASCADE;
  DROP TABLE "pages_blocks_banner" CASCADE;
  DROP TABLE "pages_blocks_banner_locales" CASCADE;
  DROP TABLE "pages_blocks_page_links_items" CASCADE;
  DROP TABLE "pages_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "pages_blocks_page_links" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slides_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_heading" CASCADE;
  DROP TABLE "_pages_v_blocks_heading_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_content_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_content_columns_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_image" CASCADE;
  DROP TABLE "_pages_v_blocks_media_block" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_pages_v_blocks_latest_articles" CASCADE;
  DROP TABLE "_pages_v_blocks_latest_articles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_block_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_block_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_block" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_block_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_section" CASCADE;
  DROP TABLE "_pages_v_blocks_section_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_collapsible" CASCADE;
  DROP TABLE "_pages_v_blocks_collapsible_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_file_link" CASCADE;
  DROP TABLE "_pages_v_blocks_file_link_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_listing" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_listing_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_article_listing" CASCADE;
  DROP TABLE "_pages_v_blocks_article_listing_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows_cells" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_table" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_reference" CASCADE;
  DROP TABLE "_pages_v_blocks_subject_reference" CASCADE;
  DROP TABLE "_pages_v_blocks_button_link" CASCADE;
  DROP TABLE "_pages_v_blocks_button_link_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_banner_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_page_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_page_links" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "article_categories" CASCADE;
  DROP TABLE "article_categories_locales" CASCADE;
  DROP TABLE "articles_blocks_content_columns" CASCADE;
  DROP TABLE "articles_blocks_content_columns_locales" CASCADE;
  DROP TABLE "articles_blocks_content" CASCADE;
  DROP TABLE "articles_blocks_heading" CASCADE;
  DROP TABLE "articles_blocks_heading_locales" CASCADE;
  DROP TABLE "articles_blocks_image" CASCADE;
  DROP TABLE "articles_blocks_media_block" CASCADE;
  DROP TABLE "articles_blocks_gallery_images" CASCADE;
  DROP TABLE "articles_blocks_gallery" CASCADE;
  DROP TABLE "articles_blocks_table_rows_cells" CASCADE;
  DROP TABLE "articles_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "articles_blocks_table_rows" CASCADE;
  DROP TABLE "articles_blocks_table" CASCADE;
  DROP TABLE "articles_blocks_collapsible" CASCADE;
  DROP TABLE "articles_blocks_collapsible_locales" CASCADE;
  DROP TABLE "articles_blocks_file_link" CASCADE;
  DROP TABLE "articles_blocks_file_link_locales" CASCADE;
  DROP TABLE "articles_blocks_contact_reference" CASCADE;
  DROP TABLE "articles_blocks_subject_reference" CASCADE;
  DROP TABLE "articles_blocks_cta_links" CASCADE;
  DROP TABLE "articles_blocks_cta" CASCADE;
  DROP TABLE "articles_blocks_cta_locales" CASCADE;
  DROP TABLE "articles_blocks_button_link" CASCADE;
  DROP TABLE "articles_blocks_button_link_locales" CASCADE;
  DROP TABLE "articles_blocks_banner" CASCADE;
  DROP TABLE "articles_blocks_banner_locales" CASCADE;
  DROP TABLE "articles_blocks_page_links_items" CASCADE;
  DROP TABLE "articles_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "articles_blocks_page_links" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_locales" CASCADE;
  DROP TABLE "articles_rels" CASCADE;
  DROP TABLE "_articles_v_blocks_content_columns" CASCADE;
  DROP TABLE "_articles_v_blocks_content_columns_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_content" CASCADE;
  DROP TABLE "_articles_v_blocks_heading" CASCADE;
  DROP TABLE "_articles_v_blocks_heading_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_image" CASCADE;
  DROP TABLE "_articles_v_blocks_media_block" CASCADE;
  DROP TABLE "_articles_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_articles_v_blocks_gallery" CASCADE;
  DROP TABLE "_articles_v_blocks_table_rows_cells" CASCADE;
  DROP TABLE "_articles_v_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_table_rows" CASCADE;
  DROP TABLE "_articles_v_blocks_table" CASCADE;
  DROP TABLE "_articles_v_blocks_collapsible" CASCADE;
  DROP TABLE "_articles_v_blocks_collapsible_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_file_link" CASCADE;
  DROP TABLE "_articles_v_blocks_file_link_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_contact_reference" CASCADE;
  DROP TABLE "_articles_v_blocks_subject_reference" CASCADE;
  DROP TABLE "_articles_v_blocks_cta_links" CASCADE;
  DROP TABLE "_articles_v_blocks_cta" CASCADE;
  DROP TABLE "_articles_v_blocks_cta_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_button_link" CASCADE;
  DROP TABLE "_articles_v_blocks_button_link_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_banner" CASCADE;
  DROP TABLE "_articles_v_blocks_banner_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_page_links_items" CASCADE;
  DROP TABLE "_articles_v_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_page_links" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "_articles_v_locales" CASCADE;
  DROP TABLE "_articles_v_rels" CASCADE;
  DROP TABLE "contact_categories" CASCADE;
  DROP TABLE "contact_categories_locales" CASCADE;
  DROP TABLE "contacts_blocks_content_columns" CASCADE;
  DROP TABLE "contacts_blocks_content_columns_locales" CASCADE;
  DROP TABLE "contacts_blocks_content" CASCADE;
  DROP TABLE "contacts_blocks_heading" CASCADE;
  DROP TABLE "contacts_blocks_heading_locales" CASCADE;
  DROP TABLE "contacts_blocks_image" CASCADE;
  DROP TABLE "contacts_blocks_media_block" CASCADE;
  DROP TABLE "contacts_blocks_table_rows_cells" CASCADE;
  DROP TABLE "contacts_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "contacts_blocks_table_rows" CASCADE;
  DROP TABLE "contacts_blocks_table" CASCADE;
  DROP TABLE "contacts_blocks_collapsible" CASCADE;
  DROP TABLE "contacts_blocks_collapsible_locales" CASCADE;
  DROP TABLE "contacts_blocks_file_link" CASCADE;
  DROP TABLE "contacts_blocks_file_link_locales" CASCADE;
  DROP TABLE "contacts_blocks_subject_reference" CASCADE;
  DROP TABLE "contacts_blocks_button_link" CASCADE;
  DROP TABLE "contacts_blocks_button_link_locales" CASCADE;
  DROP TABLE "contacts_blocks_banner" CASCADE;
  DROP TABLE "contacts_blocks_banner_locales" CASCADE;
  DROP TABLE "contacts_blocks_page_links_items" CASCADE;
  DROP TABLE "contacts_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "contacts_blocks_page_links" CASCADE;
  DROP TABLE "contacts" CASCADE;
  DROP TABLE "contacts_locales" CASCADE;
  DROP TABLE "contacts_rels" CASCADE;
  DROP TABLE "completion_types" CASCADE;
  DROP TABLE "completion_types_locales" CASCADE;
  DROP TABLE "subject_types" CASCADE;
  DROP TABLE "subject_types_locales" CASCADE;
  DROP TABLE "obligation_types" CASCADE;
  DROP TABLE "obligation_types_locales" CASCADE;
  DROP TABLE "study_programs" CASCADE;
  DROP TABLE "study_programs_locales" CASCADE;
  DROP TABLE "subjects_blocks_content_columns" CASCADE;
  DROP TABLE "subjects_blocks_content_columns_locales" CASCADE;
  DROP TABLE "subjects_blocks_content" CASCADE;
  DROP TABLE "subjects_blocks_heading" CASCADE;
  DROP TABLE "subjects_blocks_heading_locales" CASCADE;
  DROP TABLE "subjects_blocks_image" CASCADE;
  DROP TABLE "subjects_blocks_media_block" CASCADE;
  DROP TABLE "subjects_blocks_table_rows_cells" CASCADE;
  DROP TABLE "subjects_blocks_table_rows_cells_locales" CASCADE;
  DROP TABLE "subjects_blocks_table_rows" CASCADE;
  DROP TABLE "subjects_blocks_table" CASCADE;
  DROP TABLE "subjects_blocks_collapsible" CASCADE;
  DROP TABLE "subjects_blocks_collapsible_locales" CASCADE;
  DROP TABLE "subjects_blocks_file_link" CASCADE;
  DROP TABLE "subjects_blocks_file_link_locales" CASCADE;
  DROP TABLE "subjects_blocks_gallery_images" CASCADE;
  DROP TABLE "subjects_blocks_gallery" CASCADE;
  DROP TABLE "subjects_blocks_contact_reference" CASCADE;
  DROP TABLE "subjects_blocks_button_link" CASCADE;
  DROP TABLE "subjects_blocks_button_link_locales" CASCADE;
  DROP TABLE "subjects_blocks_banner" CASCADE;
  DROP TABLE "subjects_blocks_banner_locales" CASCADE;
  DROP TABLE "subjects_blocks_page_links_items" CASCADE;
  DROP TABLE "subjects_blocks_page_links_items_locales" CASCADE;
  DROP TABLE "subjects_blocks_page_links" CASCADE;
  DROP TABLE "subjects" CASCADE;
  DROP TABLE "subjects_locales" CASCADE;
  DROP TABLE "subjects_rels" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_checkbox_locales" CASCADE;
  DROP TABLE "forms_blocks_country" CASCADE;
  DROP TABLE "forms_blocks_country_locales" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_email_locales" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_message_locales" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_number_locales" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select_options_locales" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_select_locales" CASCADE;
  DROP TABLE "forms_blocks_state" CASCADE;
  DROP TABLE "forms_blocks_state_locales" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_text_locales" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_blocks_textarea_locales" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms_emails_locales" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_locales" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "search" CASCADE;
  DROP TABLE "search_locales" CASCADE;
  DROP TABLE "search_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "footer_social_links" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer_bottom_links" CASCADE;
  DROP TABLE "footer_bottom_links_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_c8_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_c7_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_c6_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_c5_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_c4_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3" CASCADE;
  DROP TABLE "nav_items_c1_c2_c3_locales" CASCADE;
  DROP TABLE "nav_items_c1_c2" CASCADE;
  DROP TABLE "nav_items_c1_c2_locales" CASCADE;
  DROP TABLE "nav_items_c1" CASCADE;
  DROP TABLE "nav_items_c1_locales" CASCADE;
  DROP TABLE "nav_items" CASCADE;
  DROP TABLE "nav_items_locales" CASCADE;
  DROP TABLE "nav" CASCADE;
  DROP TABLE "mais_settings" CASCADE;
  DROP TABLE "article_translations" CASCADE;
  DROP TABLE "article_translations_locales" CASCADE;
  DROP TABLE "contact_translations" CASCADE;
  DROP TABLE "contact_translations_locales" CASCADE;
  DROP TABLE "subject_translations" CASCADE;
  DROP TABLE "subject_translations_locales" CASCADE;
  DROP TABLE "ui_translations" CASCADE;
  DROP TABLE "ui_translations_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_pages_blocks_hero_slides_media_type";
  DROP TYPE "public"."enum_pages_blocks_heading_level";
  DROP TYPE "public"."enum_pages_blocks_heading_alignment";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_content_columns_size";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_pages_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_quick_links_items_variant";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum_pages_blocks_table_sort_direction";
  DROP TYPE "public"."enum_pages_blocks_button_link_size";
  DROP TYPE "public"."enum_pages_blocks_button_link_link_type";
  DROP TYPE "public"."enum_pages_blocks_banner_style";
  DROP TYPE "public"."enum_pages_blocks_page_links_items_icon";
  DROP TYPE "public"."enum_pages_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum_pages_page_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_slides_media_type";
  DROP TYPE "public"."enum__pages_v_blocks_heading_level";
  DROP TYPE "public"."enum__pages_v_blocks_heading_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_size";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_items_variant";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_table_sort_direction";
  DROP TYPE "public"."enum__pages_v_blocks_button_link_size";
  DROP TYPE "public"."enum__pages_v_blocks_button_link_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_banner_style";
  DROP TYPE "public"."enum__pages_v_blocks_page_links_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum__pages_v_version_page_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_articles_blocks_content_columns_size";
  DROP TYPE "public"."enum_articles_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_articles_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_articles_blocks_heading_level";
  DROP TYPE "public"."enum_articles_blocks_heading_alignment";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum_articles_blocks_table_sort_direction";
  DROP TYPE "public"."enum_articles_blocks_cta_links_link_type";
  DROP TYPE "public"."enum_articles_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum_articles_blocks_button_link_size";
  DROP TYPE "public"."enum_articles_blocks_button_link_link_type";
  DROP TYPE "public"."enum_articles_blocks_banner_style";
  DROP TYPE "public"."enum_articles_blocks_page_links_items_icon";
  DROP TYPE "public"."enum_articles_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_size";
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum__articles_v_blocks_heading_level";
  DROP TYPE "public"."enum__articles_v_blocks_heading_alignment";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum__articles_v_blocks_table_sort_direction";
  DROP TYPE "public"."enum__articles_v_blocks_cta_links_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_cta_links_link_appearance";
  DROP TYPE "public"."enum__articles_v_blocks_button_link_size";
  DROP TYPE "public"."enum__articles_v_blocks_button_link_link_type";
  DROP TYPE "public"."enum__articles_v_blocks_banner_style";
  DROP TYPE "public"."enum__articles_v_blocks_page_links_items_icon";
  DROP TYPE "public"."enum__articles_v_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum__articles_v_published_locale";
  DROP TYPE "public"."enum_contacts_blocks_content_columns_size";
  DROP TYPE "public"."enum_contacts_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_contacts_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_contacts_blocks_heading_level";
  DROP TYPE "public"."enum_contacts_blocks_heading_alignment";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum_contacts_blocks_table_sort_direction";
  DROP TYPE "public"."enum_contacts_blocks_button_link_size";
  DROP TYPE "public"."enum_contacts_blocks_button_link_link_type";
  DROP TYPE "public"."enum_contacts_blocks_banner_style";
  DROP TYPE "public"."enum_contacts_blocks_page_links_items_icon";
  DROP TYPE "public"."enum_contacts_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum_subjects_blocks_content_columns_size";
  DROP TYPE "public"."enum_subjects_blocks_content_columns_link_type";
  DROP TYPE "public"."enum_subjects_blocks_content_columns_link_appearance";
  DROP TYPE "public"."enum_subjects_blocks_heading_level";
  DROP TYPE "public"."enum_subjects_blocks_heading_alignment";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color";
  DROP TYPE "public"."enum_subjects_blocks_table_sort_direction";
  DROP TYPE "public"."enum_subjects_blocks_button_link_size";
  DROP TYPE "public"."enum_subjects_blocks_button_link_link_type";
  DROP TYPE "public"."enum_subjects_blocks_banner_style";
  DROP TYPE "public"."enum_subjects_blocks_page_links_items_icon";
  DROP TYPE "public"."enum_subjects_blocks_page_links_items_link_type";
  DROP TYPE "public"."enum_subjects_semester";
  DROP TYPE "public"."enum_subjects_profile_subject_type";
  DROP TYPE "public"."enum_subjects_degree_level";
  DROP TYPE "public"."enum_subjects_recommended_year";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_footer_social_links_platform";
  DROP TYPE "public"."enum_footer_columns_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_c9_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_c8_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_c7_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_c6_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_c5_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_c4_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_c3_type";
  DROP TYPE "public"."enum_nav_items_c1_c2_type";
  DROP TYPE "public"."enum_nav_items_c1_type";
  DROP TYPE "public"."enum_nav_items_type";`)
}
