import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // 1. Create new enum types + icon block tables + new columns (everything except NoticeCard enum)
  await db.execute(sql`
  CREATE TYPE "public"."enum_pages_blocks_hero_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_hero_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_pages_blocks_hero_height" AS ENUM('compact', 'default', 'tall');
  CREATE TYPE "public"."enum_pages_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_pages_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum_pages_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum_pages_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_height" AS ENUM('compact', 'default', 'tall');
  CREATE TYPE "public"."enum__pages_v_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_block_icon" AS ENUM('users', 'user', 'handshake', 'heart', 'accessibility', 'graduationCap', 'bookOpen', 'flask', 'microscope', 'brain', 'atom', 'library', 'monitor', 'code', 'server', 'wifi', 'cpu', 'database', 'shield', 'mail', 'phone', 'messageCircle', 'megaphone', 'globe', 'trophy', 'award', 'star', 'target', 'trendingUp', 'chartBar', 'calendar', 'clock', 'mapPin', 'building', 'briefcase', 'lightbulb', 'palette', 'puzzle', 'settings', 'link', 'externalLink', 'download', 'file', 'image', 'camera', 'video');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_block_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_block_shape" AS ENUM('none', 'circle', 'square', 'rounded', 'diamond', 'hexagon');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_block_size" AS ENUM('xs', 'sm', 'default', 'md', 'lg', 'xl');
  CREATE TYPE "public"."enum_articles_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_articles_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum__articles_v_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__articles_v_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_contacts_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_contacts_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TYPE "public"."enum_subjects_blocks_content_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_content_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_subjects_blocks_content_column_gap" AS ENUM('tight', 'default', 'wide');
  CREATE TABLE "pages_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_icon_block_icon",
  	"style" "enum_pages_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum_pages_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum_pages_blocks_icon_block_size" DEFAULT 'default',
  	"block_name" varchar
  );
  CREATE TABLE "_pages_v_blocks_icon_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_icon_block_icon",
  	"style" "enum__pages_v_blocks_icon_block_style" DEFAULT 'primary',
  	"shape" "enum__pages_v_blocks_icon_block_shape" DEFAULT 'circle',
  	"size" "enum__pages_v_blocks_icon_block_size" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "style" "enum_pages_blocks_hero_style" DEFAULT 'primary';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "padding" "enum_pages_blocks_hero_padding" DEFAULT 'none';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "height" "enum_pages_blocks_hero_height" DEFAULT 'default';
  ALTER TABLE "pages_blocks_content" ADD COLUMN "style" "enum_pages_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "pages_blocks_content" ADD COLUMN "padding" "enum_pages_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "pages_blocks_content" ADD COLUMN "column_gap" "enum_pages_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "style" "enum__pages_v_blocks_hero_style" DEFAULT 'primary';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "padding" "enum__pages_v_blocks_hero_padding" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "height" "enum__pages_v_blocks_hero_height" DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_content" ADD COLUMN "style" "enum__pages_v_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_content" ADD COLUMN "padding" "enum__pages_v_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_content" ADD COLUMN "column_gap" "enum__pages_v_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "articles_blocks_content" ADD COLUMN "style" "enum_articles_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "articles_blocks_content" ADD COLUMN "padding" "enum_articles_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "articles_blocks_content" ADD COLUMN "column_gap" "enum_articles_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "_articles_v_blocks_content" ADD COLUMN "style" "enum__articles_v_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_content" ADD COLUMN "padding" "enum__articles_v_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_content" ADD COLUMN "column_gap" "enum__articles_v_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "contacts_blocks_content" ADD COLUMN "style" "enum_contacts_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "contacts_blocks_content" ADD COLUMN "padding" "enum_contacts_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "contacts_blocks_content" ADD COLUMN "column_gap" "enum_contacts_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "subjects_blocks_content" ADD COLUMN "style" "enum_subjects_blocks_content_style" DEFAULT 'none';
  ALTER TABLE "subjects_blocks_content" ADD COLUMN "padding" "enum_subjects_blocks_content_padding" DEFAULT 'none';
  ALTER TABLE "subjects_blocks_content" ADD COLUMN "column_gap" "enum_subjects_blocks_content_column_gap" DEFAULT 'default';
  ALTER TABLE "pages_blocks_icon_block" ADD CONSTRAINT "pages_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_block" ADD CONSTRAINT "_pages_v_blocks_icon_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_icon_block_order_idx" ON "pages_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_block_parent_id_idx" ON "pages_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_block_path_idx" ON "pages_blocks_icon_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_icon_block_order_idx" ON "_pages_v_blocks_icon_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_block_parent_id_idx" ON "_pages_v_blocks_icon_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_block_path_idx" ON "_pages_v_blocks_icon_block" USING btree ("_path");`)

  // 2. NoticeCard enum migration — cast to text, remap old values, recreate enum, cast back
  // Each table must be done separately to avoid issues

  // pages_blocks_notice_card
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum_pages_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'dark' WHERE "variant" = 'default';`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'primary' WHERE "variant" = 'inverted';`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'secondary' WHERE "variant" = 'light';`)
  await db.execute(sql`CREATE TYPE "public"."enum_pages_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::"public"."enum_pages_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_notice_card_variant" USING "variant"::"public"."enum_pages_blocks_notice_card_variant";`)

  // _pages_v_blocks_notice_card
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum__pages_v_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'dark' WHERE "variant" = 'default';`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'primary' WHERE "variant" = 'inverted';`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'secondary' WHERE "variant" = 'light';`)
  await db.execute(sql`CREATE TYPE "public"."enum__pages_v_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::"public"."enum__pages_v_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_notice_card_variant" USING "variant"::"public"."enum__pages_v_blocks_notice_card_variant";`)

  // articles_blocks_notice_card
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum_articles_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'dark' WHERE "variant" = 'default';`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'primary' WHERE "variant" = 'inverted';`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'secondary' WHERE "variant" = 'light';`)
  await db.execute(sql`CREATE TYPE "public"."enum_articles_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::"public"."enum_articles_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_articles_blocks_notice_card_variant" USING "variant"::"public"."enum_articles_blocks_notice_card_variant";`)

  // _articles_v_blocks_notice_card
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum__articles_v_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'dark' WHERE "variant" = 'default';`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'primary' WHERE "variant" = 'inverted';`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'secondary' WHERE "variant" = 'light';`)
  await db.execute(sql`CREATE TYPE "public"."enum__articles_v_blocks_notice_card_variant" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'dark'::"public"."enum__articles_v_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__articles_v_blocks_notice_card_variant" USING "variant"::"public"."enum__articles_v_blocks_notice_card_variant";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "pages_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_icon_block" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_icon_block" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_block" CASCADE;
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "padding";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "height";
  ALTER TABLE "pages_blocks_content" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "pages_blocks_content" DROP COLUMN "column_gap";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "padding";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "height";
  ALTER TABLE "_pages_v_blocks_content" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "_pages_v_blocks_content" DROP COLUMN "column_gap";
  ALTER TABLE "articles_blocks_content" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "articles_blocks_content" DROP COLUMN "column_gap";
  ALTER TABLE "_articles_v_blocks_content" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "_articles_v_blocks_content" DROP COLUMN "column_gap";
  ALTER TABLE "contacts_blocks_content" DROP COLUMN "style";
  ALTER TABLE "contacts_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "contacts_blocks_content" DROP COLUMN "column_gap";
  ALTER TABLE "subjects_blocks_content" DROP COLUMN "style";
  ALTER TABLE "subjects_blocks_content" DROP COLUMN "padding";
  ALTER TABLE "subjects_blocks_content" DROP COLUMN "column_gap";
  DROP TYPE "public"."enum_pages_blocks_hero_style";
  DROP TYPE "public"."enum_pages_blocks_hero_padding";
  DROP TYPE "public"."enum_pages_blocks_hero_height";
  DROP TYPE "public"."enum_pages_blocks_content_style";
  DROP TYPE "public"."enum_pages_blocks_content_padding";
  DROP TYPE "public"."enum_pages_blocks_content_column_gap";
  DROP TYPE "public"."enum_pages_blocks_icon_block_icon";
  DROP TYPE "public"."enum_pages_blocks_icon_block_style";
  DROP TYPE "public"."enum_pages_blocks_icon_block_shape";
  DROP TYPE "public"."enum_pages_blocks_icon_block_size";
  DROP TYPE "public"."enum__pages_v_blocks_hero_style";
  DROP TYPE "public"."enum__pages_v_blocks_hero_padding";
  DROP TYPE "public"."enum__pages_v_blocks_hero_height";
  DROP TYPE "public"."enum__pages_v_blocks_content_style";
  DROP TYPE "public"."enum__pages_v_blocks_content_padding";
  DROP TYPE "public"."enum__pages_v_blocks_content_column_gap";
  DROP TYPE "public"."enum__pages_v_blocks_icon_block_icon";
  DROP TYPE "public"."enum__pages_v_blocks_icon_block_style";
  DROP TYPE "public"."enum__pages_v_blocks_icon_block_shape";
  DROP TYPE "public"."enum__pages_v_blocks_icon_block_size";
  DROP TYPE "public"."enum_articles_blocks_content_style";
  DROP TYPE "public"."enum_articles_blocks_content_padding";
  DROP TYPE "public"."enum_articles_blocks_content_column_gap";
  DROP TYPE "public"."enum__articles_v_blocks_content_style";
  DROP TYPE "public"."enum__articles_v_blocks_content_padding";
  DROP TYPE "public"."enum__articles_v_blocks_content_column_gap";
  DROP TYPE "public"."enum_contacts_blocks_content_style";
  DROP TYPE "public"."enum_contacts_blocks_content_padding";
  DROP TYPE "public"."enum_contacts_blocks_content_column_gap";
  DROP TYPE "public"."enum_subjects_blocks_content_style";
  DROP TYPE "public"."enum_subjects_blocks_content_padding";
  DROP TYPE "public"."enum_subjects_blocks_content_column_gap";`)

  // Revert NoticeCard enums
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum_pages_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'default' WHERE "variant" = 'dark';`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'inverted' WHERE "variant" = 'primary';`)
  await db.execute(sql`UPDATE "pages_blocks_notice_card" SET "variant" = 'light' WHERE "variant" = 'secondary';`)
  await db.execute(sql`CREATE TYPE "public"."enum_pages_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::"public"."enum_pages_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "pages_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_notice_card_variant" USING "variant"::"public"."enum_pages_blocks_notice_card_variant";`)

  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum__pages_v_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'default' WHERE "variant" = 'dark';`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'inverted' WHERE "variant" = 'primary';`)
  await db.execute(sql`UPDATE "_pages_v_blocks_notice_card" SET "variant" = 'light' WHERE "variant" = 'secondary';`)
  await db.execute(sql`CREATE TYPE "public"."enum__pages_v_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::"public"."enum__pages_v_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "_pages_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_notice_card_variant" USING "variant"::"public"."enum__pages_v_blocks_notice_card_variant";`)

  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum_articles_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'default' WHERE "variant" = 'dark';`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'inverted' WHERE "variant" = 'primary';`)
  await db.execute(sql`UPDATE "articles_blocks_notice_card" SET "variant" = 'light' WHERE "variant" = 'secondary';`)
  await db.execute(sql`CREATE TYPE "public"."enum_articles_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::"public"."enum_articles_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "articles_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_articles_blocks_notice_card_variant" USING "variant"::"public"."enum_articles_blocks_notice_card_variant";`)

  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE text;`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::text;`)
  await db.execute(sql`DROP TYPE "public"."enum__articles_v_blocks_notice_card_variant";`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'default' WHERE "variant" = 'dark';`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'inverted' WHERE "variant" = 'primary';`)
  await db.execute(sql`UPDATE "_articles_v_blocks_notice_card" SET "variant" = 'light' WHERE "variant" = 'secondary';`)
  await db.execute(sql`CREATE TYPE "public"."enum__articles_v_blocks_notice_card_variant" AS ENUM('default', 'inverted', 'light', 'outline');`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DEFAULT 'default'::"public"."enum__articles_v_blocks_notice_card_variant";`)
  await db.execute(sql`ALTER TABLE "_articles_v_blocks_notice_card" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__articles_v_blocks_notice_card_variant" USING "variant"::"public"."enum__articles_v_blocks_notice_card_variant";`)
}
