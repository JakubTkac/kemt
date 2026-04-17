import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "article_translations_locales" ADD COLUMN "categories_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "pagination_page" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "pagination_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "close_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "previous_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "next_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "home_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "search_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "main_menu_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "site_menu_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "menu_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "close_menu_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "section_navigation_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "breadcrumb_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "table_of_contents_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "legal_links_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "social_media_links_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "change_language_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "external_link_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "previous_image_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "next_image_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "previous_slide_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "next_slide_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "slide_navigation_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "image_gallery_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "hero_banner_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "go_to_item_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "play_video_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "pause_video_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "previous_month_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "next_month_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "page_links_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "rss_feed_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "rss_feed_for_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "statistics_aria_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "contact_categories_aria_label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "article_translations_locales" DROP COLUMN "categories_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "pagination_page";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "pagination_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "close_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "previous_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "next_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "home_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "search_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "main_menu_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "site_menu_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "menu_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "close_menu_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "section_navigation_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "breadcrumb_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "table_of_contents_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "legal_links_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "social_media_links_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "change_language_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "external_link_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "previous_image_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "next_image_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "previous_slide_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "next_slide_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "slide_navigation_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "image_gallery_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "hero_banner_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "go_to_item_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "play_video_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "pause_video_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "previous_month_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "next_month_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "page_links_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "rss_feed_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "rss_feed_for_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "statistics_aria_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "contact_categories_aria_label";`)
}
