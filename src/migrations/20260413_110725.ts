import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Cast icon columns to text first so we can update values freely
  await db.execute(sql`
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
  `)

  // Now map old values to new ones (columns are text now, no enum constraint)
  await db.execute(sql`
    UPDATE "pages_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "pages_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "_pages_v_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "_pages_v_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "articles_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "articles_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "_articles_v_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "_articles_v_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "contacts_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "contacts_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "subjects_blocks_file_link" SET "icon" = 'file' WHERE "icon" = 'document';
    UPDATE "subjects_blocks_file_link" SET "icon" = 'link' WHERE "icon" = 'arrow';
  `)

  await db.execute(sql`
    UPDATE "pages_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "pages_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
    UPDATE "_pages_v_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "_pages_v_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
    UPDATE "articles_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "articles_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
    UPDATE "_articles_v_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "_articles_v_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
    UPDATE "contacts_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "contacts_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
    UPDATE "subjects_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'arrow';
    UPDATE "subjects_blocks_page_links_items" SET "icon" = 'link' WHERE "icon" = 'chevron';
  `)

  // Also drop defaults that reference old enum types, so the types can be dropped later
  await db.execute(sql`
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" DROP DEFAULT;
  `)

  await db.execute(sql`
    CREATE TYPE "public"."enum_pages_blocks_container_padding" AS ENUM('default', 'small', 'medium', 'large', 'xl', 'none');
    CREATE TYPE "public"."enum_pages_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum_pages_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum_pages_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__pages_v_blocks_container_padding" AS ENUM('default', 'small', 'medium', 'large', 'xl', 'none');
    CREATE TYPE "public"."enum__pages_v_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__pages_v_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__pages_v_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum_articles_blocks_container_padding" AS ENUM('default', 'small', 'medium', 'large', 'xl', 'none');
    CREATE TYPE "public"."enum_articles_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum_articles_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum_articles_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__articles_v_blocks_container_padding" AS ENUM('default', 'small', 'medium', 'large', 'xl', 'none');
    CREATE TYPE "public"."enum__articles_v_blocks_notice_card_cards_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__articles_v_blocks_link_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    CREATE TYPE "public"."enum__articles_v_blocks_icon_card_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "pages_blocks_notice_card_cards" DROP CONSTRAINT "pages_blocks_notice_card_cards_icon_id_media_id_fk";

    ALTER TABLE "pages_blocks_link_card" DROP CONSTRAINT "pages_blocks_link_card_icon_id_media_id_fk";

    ALTER TABLE "pages_blocks_icon_card" DROP CONSTRAINT "pages_blocks_icon_card_icon_id_media_id_fk";

    ALTER TABLE "_pages_v_blocks_notice_card_cards" DROP CONSTRAINT "_pages_v_blocks_notice_card_cards_icon_id_media_id_fk";

    ALTER TABLE "_pages_v_blocks_link_card" DROP CONSTRAINT "_pages_v_blocks_link_card_icon_id_media_id_fk";

    ALTER TABLE "_pages_v_blocks_icon_card" DROP CONSTRAINT "_pages_v_blocks_icon_card_icon_id_media_id_fk";

    ALTER TABLE "articles_blocks_notice_card_cards" DROP CONSTRAINT "articles_blocks_notice_card_cards_icon_id_media_id_fk";

    ALTER TABLE "articles_blocks_link_card" DROP CONSTRAINT "articles_blocks_link_card_icon_id_media_id_fk";

    ALTER TABLE "articles_blocks_icon_card" DROP CONSTRAINT "articles_blocks_icon_card_icon_id_media_id_fk";

    ALTER TABLE "_articles_v_blocks_notice_card_cards" DROP CONSTRAINT "_articles_v_blocks_notice_card_cards_icon_id_media_id_fk";

    ALTER TABLE "_articles_v_blocks_link_card" DROP CONSTRAINT "_articles_v_blocks_link_card_icon_id_media_id_fk";

    ALTER TABLE "_articles_v_blocks_icon_card" DROP CONSTRAINT "_articles_v_blocks_icon_card_icon_id_media_id_fk";

    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_file_link_icon";
    CREATE TYPE "public"."enum_pages_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum_pages_blocks_file_link_icon";
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_file_link_icon" USING "icon"::"public"."enum_pages_blocks_file_link_icon";
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_pages_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum_pages_blocks_page_links_items_icon";
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_page_links_items_icon" USING "icon"::"public"."enum_pages_blocks_page_links_items_icon";
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_file_link_icon";
    CREATE TYPE "public"."enum__pages_v_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum__pages_v_blocks_file_link_icon";
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_file_link_icon" USING "icon"::"public"."enum__pages_v_blocks_file_link_icon";
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum__pages_v_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum__pages_v_blocks_page_links_items_icon";
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_page_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_page_links_items_icon";
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_file_link_icon";
    CREATE TYPE "public"."enum_articles_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum_articles_blocks_file_link_icon";
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_articles_blocks_file_link_icon" USING "icon"::"public"."enum_articles_blocks_file_link_icon";
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_articles_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum_articles_blocks_page_links_items_icon";
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_articles_blocks_page_links_items_icon" USING "icon"::"public"."enum_articles_blocks_page_links_items_icon";
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_file_link_icon";
    CREATE TYPE "public"."enum__articles_v_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum__articles_v_blocks_file_link_icon";
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__articles_v_blocks_file_link_icon" USING "icon"::"public"."enum__articles_v_blocks_file_link_icon";
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum__articles_v_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum__articles_v_blocks_page_links_items_icon";
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__articles_v_blocks_page_links_items_icon" USING "icon"::"public"."enum__articles_v_blocks_page_links_items_icon";
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum_contacts_blocks_file_link_icon";
    CREATE TYPE "public"."enum_contacts_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum_contacts_blocks_file_link_icon";
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_contacts_blocks_file_link_icon" USING "icon"::"public"."enum_contacts_blocks_file_link_icon";
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum_contacts_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_contacts_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum_contacts_blocks_page_links_items_icon";
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_contacts_blocks_page_links_items_icon" USING "icon"::"public"."enum_contacts_blocks_page_links_items_icon";
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::text;
    DROP TYPE IF EXISTS "public"."enum_subjects_blocks_file_link_icon";
    CREATE TYPE "public"."enum_subjects_blocks_file_link_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'file'::"public"."enum_subjects_blocks_file_link_icon";
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_subjects_blocks_file_link_icon" USING "icon"::"public"."enum_subjects_blocks_file_link_icon";
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::text;
    DROP TYPE IF EXISTS "public"."enum_subjects_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_subjects_blocks_page_links_items_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'link'::"public"."enum_subjects_blocks_page_links_items_icon";
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_subjects_blocks_page_links_items_icon" USING "icon"::"public"."enum_subjects_blocks_page_links_items_icon";
    DROP INDEX "pages_blocks_notice_card_cards_icon_idx";
    DROP INDEX "pages_blocks_link_card_icon_idx";
    DROP INDEX "pages_blocks_icon_card_icon_idx";
    DROP INDEX "_pages_v_blocks_notice_card_cards_icon_idx";
    DROP INDEX "_pages_v_blocks_link_card_icon_idx";
    DROP INDEX "_pages_v_blocks_icon_card_icon_idx";
    DROP INDEX "articles_blocks_notice_card_cards_icon_idx";
    DROP INDEX "articles_blocks_link_card_icon_idx";
    DROP INDEX "articles_blocks_icon_card_icon_idx";
    DROP INDEX "_articles_v_blocks_notice_card_cards_icon_idx";
    DROP INDEX "_articles_v_blocks_link_card_icon_idx";
    DROP INDEX "_articles_v_blocks_icon_card_icon_idx";
    ALTER TABLE "pages_blocks_container" ADD COLUMN "padding" "enum_pages_blocks_container_padding" DEFAULT 'default';
    ALTER TABLE "pages_blocks_notice_card_cards" ADD COLUMN "image_id" integer;
    ALTER TABLE "pages_blocks_notice_card_cards" ADD COLUMN "icon" "enum_pages_blocks_notice_card_cards_icon";
    ALTER TABLE "pages_blocks_notice_card_cards_locales" ADD COLUMN "title" varchar;
    ALTER TABLE "pages_blocks_link_card" ADD COLUMN "icon" "enum_pages_blocks_link_card_icon";
    ALTER TABLE "pages_blocks_icon_card" ADD COLUMN "icon" "enum_pages_blocks_icon_card_icon";
    ALTER TABLE "_pages_v_blocks_container" ADD COLUMN "padding" "enum__pages_v_blocks_container_padding" DEFAULT 'default';
    ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD COLUMN "image_id" integer;
    ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD COLUMN "icon" "enum__pages_v_blocks_notice_card_cards_icon";
    ALTER TABLE "_pages_v_blocks_notice_card_cards_locales" ADD COLUMN "title" varchar;
    ALTER TABLE "_pages_v_blocks_link_card" ADD COLUMN "icon" "enum__pages_v_blocks_link_card_icon";
    ALTER TABLE "_pages_v_blocks_icon_card" ADD COLUMN "icon" "enum__pages_v_blocks_icon_card_icon";
    ALTER TABLE "articles_blocks_container" ADD COLUMN "padding" "enum_articles_blocks_container_padding" DEFAULT 'default';
    ALTER TABLE "articles_blocks_notice_card_cards" ADD COLUMN "image_id" integer;
    ALTER TABLE "articles_blocks_notice_card_cards" ADD COLUMN "icon" "enum_articles_blocks_notice_card_cards_icon";
    ALTER TABLE "articles_blocks_notice_card_cards_locales" ADD COLUMN "title" varchar;
    ALTER TABLE "articles_blocks_link_card" ADD COLUMN "icon" "enum_articles_blocks_link_card_icon";
    ALTER TABLE "articles_blocks_icon_card" ADD COLUMN "icon" "enum_articles_blocks_icon_card_icon";
    ALTER TABLE "_articles_v_blocks_container" ADD COLUMN "padding" "enum__articles_v_blocks_container_padding" DEFAULT 'default';
    ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD COLUMN "image_id" integer;
    ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD COLUMN "icon" "enum__articles_v_blocks_notice_card_cards_icon";
    ALTER TABLE "_articles_v_blocks_notice_card_cards_locales" ADD COLUMN "title" varchar;
    ALTER TABLE "_articles_v_blocks_link_card" ADD COLUMN "icon" "enum__articles_v_blocks_link_card_icon";
    ALTER TABLE "_articles_v_blocks_icon_card" ADD COLUMN "icon" "enum__articles_v_blocks_icon_card_icon";
    ALTER TABLE "pages_blocks_notice_card_cards" ADD CONSTRAINT "pages_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD CONSTRAINT "_pages_v_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_notice_card_cards" ADD CONSTRAINT "articles_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD CONSTRAINT "_articles_v_blocks_notice_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    CREATE INDEX "pages_blocks_notice_card_cards_image_idx" ON "pages_blocks_notice_card_cards" USING btree ("image_id");
    CREATE INDEX "_pages_v_blocks_notice_card_cards_image_idx" ON "_pages_v_blocks_notice_card_cards" USING btree ("image_id");
    CREATE INDEX "articles_blocks_notice_card_cards_image_idx" ON "articles_blocks_notice_card_cards" USING btree ("image_id");
    CREATE INDEX "_articles_v_blocks_notice_card_cards_image_idx" ON "_articles_v_blocks_notice_card_cards" USING btree ("image_id");
    ALTER TABLE "pages_blocks_notice_card_cards" DROP COLUMN "icon_id";
    ALTER TABLE "pages_blocks_link_card" DROP COLUMN "icon_id";
    ALTER TABLE "pages_blocks_icon_card" DROP COLUMN "icon_id";
    ALTER TABLE "_pages_v_blocks_notice_card_cards" DROP COLUMN "icon_id";
    ALTER TABLE "_pages_v_blocks_link_card" DROP COLUMN "icon_id";
    ALTER TABLE "_pages_v_blocks_icon_card" DROP COLUMN "icon_id";
    ALTER TABLE "articles_blocks_notice_card_cards" DROP COLUMN "icon_id";
    ALTER TABLE "articles_blocks_link_card" DROP COLUMN "icon_id";
    ALTER TABLE "articles_blocks_icon_card" DROP COLUMN "icon_id";
    ALTER TABLE "_articles_v_blocks_notice_card_cards" DROP COLUMN "icon_id";
    ALTER TABLE "_articles_v_blocks_link_card" DROP COLUMN "icon_id";
    ALTER TABLE "_articles_v_blocks_icon_card" DROP COLUMN "icon_id";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_notice_card_cards" DROP CONSTRAINT "pages_blocks_notice_card_cards_image_id_media_id_fk";

    ALTER TABLE "_pages_v_blocks_notice_card_cards" DROP CONSTRAINT "_pages_v_blocks_notice_card_cards_image_id_media_id_fk";

    ALTER TABLE "articles_blocks_notice_card_cards" DROP CONSTRAINT "articles_blocks_notice_card_cards_image_id_media_id_fk";

    ALTER TABLE "_articles_v_blocks_notice_card_cards" DROP CONSTRAINT "_articles_v_blocks_notice_card_cards_image_id_media_id_fk";

    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_file_link_icon";
    CREATE TYPE "public"."enum_pages_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum_pages_blocks_file_link_icon";
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_file_link_icon" USING "icon"::"public"."enum_pages_blocks_file_link_icon";
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_pages_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum_pages_blocks_page_links_items_icon";
    ALTER TABLE "pages_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_pages_blocks_page_links_items_icon" USING "icon"::"public"."enum_pages_blocks_page_links_items_icon";
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_file_link_icon";
    CREATE TYPE "public"."enum__pages_v_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum__pages_v_blocks_file_link_icon";
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_file_link_icon" USING "icon"::"public"."enum__pages_v_blocks_file_link_icon";
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum__pages_v_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum__pages_v_blocks_page_links_items_icon";
    ALTER TABLE "_pages_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__pages_v_blocks_page_links_items_icon" USING "icon"::"public"."enum__pages_v_blocks_page_links_items_icon";
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_file_link_icon";
    CREATE TYPE "public"."enum_articles_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum_articles_blocks_file_link_icon";
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_articles_blocks_file_link_icon" USING "icon"::"public"."enum_articles_blocks_file_link_icon";
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_articles_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum_articles_blocks_page_links_items_icon";
    ALTER TABLE "articles_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_articles_blocks_page_links_items_icon" USING "icon"::"public"."enum_articles_blocks_page_links_items_icon";
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_file_link_icon";
    CREATE TYPE "public"."enum__articles_v_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum__articles_v_blocks_file_link_icon";
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__articles_v_blocks_file_link_icon" USING "icon"::"public"."enum__articles_v_blocks_file_link_icon";
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum__articles_v_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum__articles_v_blocks_page_links_items_icon";
    ALTER TABLE "_articles_v_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum__articles_v_blocks_page_links_items_icon" USING "icon"::"public"."enum__articles_v_blocks_page_links_items_icon";
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum_contacts_blocks_file_link_icon";
    CREATE TYPE "public"."enum_contacts_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum_contacts_blocks_file_link_icon";
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_contacts_blocks_file_link_icon" USING "icon"::"public"."enum_contacts_blocks_file_link_icon";
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum_contacts_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_contacts_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum_contacts_blocks_page_links_items_icon";
    ALTER TABLE "contacts_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_contacts_blocks_page_links_items_icon" USING "icon"::"public"."enum_contacts_blocks_page_links_items_icon";
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
    DROP TYPE IF EXISTS "public"."enum_subjects_blocks_file_link_icon";
    CREATE TYPE "public"."enum_subjects_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum_subjects_blocks_file_link_icon";
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_subjects_blocks_file_link_icon" USING "icon"::"public"."enum_subjects_blocks_file_link_icon";
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::text;
    DROP TYPE IF EXISTS "public"."enum_subjects_blocks_page_links_items_icon";
    CREATE TYPE "public"."enum_subjects_blocks_page_links_items_icon" AS ENUM('arrow', 'externalLink', 'download', 'chevron');
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DEFAULT 'arrow'::"public"."enum_subjects_blocks_page_links_items_icon";
    ALTER TABLE "subjects_blocks_page_links_items" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_subjects_blocks_page_links_items_icon" USING "icon"::"public"."enum_subjects_blocks_page_links_items_icon";
    DROP INDEX "pages_blocks_notice_card_cards_image_idx";
    DROP INDEX "_pages_v_blocks_notice_card_cards_image_idx";
    DROP INDEX "articles_blocks_notice_card_cards_image_idx";
    DROP INDEX "_articles_v_blocks_notice_card_cards_image_idx";
    ALTER TABLE "pages_blocks_notice_card_cards" ADD COLUMN "icon_id" integer;
    ALTER TABLE "pages_blocks_link_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "pages_blocks_icon_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_pages_v_blocks_link_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_pages_v_blocks_icon_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "articles_blocks_notice_card_cards" ADD COLUMN "icon_id" integer;
    ALTER TABLE "articles_blocks_link_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "articles_blocks_icon_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_articles_v_blocks_link_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "_articles_v_blocks_icon_card" ADD COLUMN "icon_id" integer;
    ALTER TABLE "pages_blocks_notice_card_cards" ADD CONSTRAINT "pages_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "pages_blocks_link_card" ADD CONSTRAINT "pages_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "pages_blocks_icon_card" ADD CONSTRAINT "pages_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_notice_card_cards" ADD CONSTRAINT "_pages_v_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_link_card" ADD CONSTRAINT "_pages_v_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_icon_card" ADD CONSTRAINT "_pages_v_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_notice_card_cards" ADD CONSTRAINT "articles_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_link_card" ADD CONSTRAINT "articles_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_icon_card" ADD CONSTRAINT "articles_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_notice_card_cards" ADD CONSTRAINT "_articles_v_blocks_notice_card_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_link_card" ADD CONSTRAINT "_articles_v_blocks_link_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_icon_card" ADD CONSTRAINT "_articles_v_blocks_icon_card_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    CREATE INDEX "pages_blocks_notice_card_cards_icon_idx" ON "pages_blocks_notice_card_cards" USING btree ("icon_id");
    CREATE INDEX "pages_blocks_link_card_icon_idx" ON "pages_blocks_link_card" USING btree ("icon_id");
    CREATE INDEX "pages_blocks_icon_card_icon_idx" ON "pages_blocks_icon_card" USING btree ("icon_id");
    CREATE INDEX "_pages_v_blocks_notice_card_cards_icon_idx" ON "_pages_v_blocks_notice_card_cards" USING btree ("icon_id");
    CREATE INDEX "_pages_v_blocks_link_card_icon_idx" ON "_pages_v_blocks_link_card" USING btree ("icon_id");
    CREATE INDEX "_pages_v_blocks_icon_card_icon_idx" ON "_pages_v_blocks_icon_card" USING btree ("icon_id");
    CREATE INDEX "articles_blocks_notice_card_cards_icon_idx" ON "articles_blocks_notice_card_cards" USING btree ("icon_id");
    CREATE INDEX "articles_blocks_link_card_icon_idx" ON "articles_blocks_link_card" USING btree ("icon_id");
    CREATE INDEX "articles_blocks_icon_card_icon_idx" ON "articles_blocks_icon_card" USING btree ("icon_id");
    CREATE INDEX "_articles_v_blocks_notice_card_cards_icon_idx" ON "_articles_v_blocks_notice_card_cards" USING btree ("icon_id");
    CREATE INDEX "_articles_v_blocks_link_card_icon_idx" ON "_articles_v_blocks_link_card" USING btree ("icon_id");
    CREATE INDEX "_articles_v_blocks_icon_card_icon_idx" ON "_articles_v_blocks_icon_card" USING btree ("icon_id");
    ALTER TABLE "pages_blocks_container" DROP COLUMN "padding";
    ALTER TABLE "pages_blocks_notice_card_cards" DROP COLUMN "image_id";
    ALTER TABLE "pages_blocks_notice_card_cards" DROP COLUMN "icon";
    ALTER TABLE "pages_blocks_notice_card_cards_locales" DROP COLUMN "title";
    ALTER TABLE "pages_blocks_link_card" DROP COLUMN "icon";
    ALTER TABLE "pages_blocks_icon_card" DROP COLUMN "icon";
    ALTER TABLE "_pages_v_blocks_container" DROP COLUMN "padding";
    ALTER TABLE "_pages_v_blocks_notice_card_cards" DROP COLUMN "image_id";
    ALTER TABLE "_pages_v_blocks_notice_card_cards" DROP COLUMN "icon";
    ALTER TABLE "_pages_v_blocks_notice_card_cards_locales" DROP COLUMN "title";
    ALTER TABLE "_pages_v_blocks_link_card" DROP COLUMN "icon";
    ALTER TABLE "_pages_v_blocks_icon_card" DROP COLUMN "icon";
    ALTER TABLE "articles_blocks_container" DROP COLUMN "padding";
    ALTER TABLE "articles_blocks_notice_card_cards" DROP COLUMN "image_id";
    ALTER TABLE "articles_blocks_notice_card_cards" DROP COLUMN "icon";
    ALTER TABLE "articles_blocks_notice_card_cards_locales" DROP COLUMN "title";
    ALTER TABLE "articles_blocks_link_card" DROP COLUMN "icon";
    ALTER TABLE "articles_blocks_icon_card" DROP COLUMN "icon";
    ALTER TABLE "_articles_v_blocks_container" DROP COLUMN "padding";
    ALTER TABLE "_articles_v_blocks_notice_card_cards" DROP COLUMN "image_id";
    ALTER TABLE "_articles_v_blocks_notice_card_cards" DROP COLUMN "icon";
    ALTER TABLE "_articles_v_blocks_notice_card_cards_locales" DROP COLUMN "title";
    ALTER TABLE "_articles_v_blocks_link_card" DROP COLUMN "icon";
    ALTER TABLE "_articles_v_blocks_icon_card" DROP COLUMN "icon";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_container_padding";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_notice_card_cards_icon";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_link_card_icon";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_icon_card_icon";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_container_padding";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_notice_card_cards_icon";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_link_card_icon";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_icon_card_icon";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_container_padding";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_notice_card_cards_icon";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_link_card_icon";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_icon_card_icon";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_container_padding";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_notice_card_cards_icon";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_link_card_icon";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_icon_card_icon";`)
}
