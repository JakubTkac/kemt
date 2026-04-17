import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // ALTER TYPE ADD VALUE must run outside a transaction block and each must be
  // its own statement — Postgres does not allow combining them with other DDL.
  await db.execute(
    sql`ALTER TYPE "public"."enum_pages_blocks_newsletter_scope" ADD VALUE IF NOT EXISTS 'event-all' BEFORE 'event'`,
  )
  await db.execute(
    sql`ALTER TYPE "public"."enum__pages_v_blocks_newsletter_scope" ADD VALUE IF NOT EXISTS 'event-all' BEFORE 'event'`,
  )
  await db.execute(
    sql`ALTER TYPE "public"."enum_articles_blocks_newsletter_scope" ADD VALUE IF NOT EXISTS 'event-all' BEFORE 'event'`,
  )
  await db.execute(
    sql`ALTER TYPE "public"."enum__articles_v_blocks_newsletter_scope" ADD VALUE IF NOT EXISTS 'event-all' BEFORE 'event'`,
  )
  await db.execute(
    sql`ALTER TYPE "public"."enum_newsletter_subscriptions_scope" ADD VALUE IF NOT EXISTS 'event-all' BEFORE 'event'`,
  )

  await db.execute(sql`
    ALTER TABLE "ui_translations_locales" ADD COLUMN IF NOT EXISTS "newsletter_throttled" varchar;
    ALTER TABLE "ui_translations_locales" ADD COLUMN IF NOT EXISTS "newsletter_rate_limited" varchar;
    ALTER TABLE "ui_translations_locales" ADD COLUMN IF NOT EXISTS "newsletter_unsub_all_prompt" varchar;
    ALTER TABLE "ui_translations_locales" ADD COLUMN IF NOT EXISTS "newsletter_unsub_all_button" varchar;
    ALTER TABLE "ui_translations_locales" ADD COLUMN IF NOT EXISTS "newsletter_unsub_all_success" varchar;
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::text;
  DROP TYPE "public"."enum_pages_blocks_newsletter_scope";
  CREATE TYPE "public"."enum_pages_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  ALTER TABLE "pages_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::"public"."enum_pages_blocks_newsletter_scope";
  ALTER TABLE "pages_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE "public"."enum_pages_blocks_newsletter_scope" USING "scope"::"public"."enum_pages_blocks_newsletter_scope";
  ALTER TABLE "_pages_v_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::text;
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_scope";
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  ALTER TABLE "_pages_v_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::"public"."enum__pages_v_blocks_newsletter_scope";
  ALTER TABLE "_pages_v_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE "public"."enum__pages_v_blocks_newsletter_scope" USING "scope"::"public"."enum__pages_v_blocks_newsletter_scope";
  ALTER TABLE "articles_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE text;
  ALTER TABLE "articles_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::text;
  DROP TYPE "public"."enum_articles_blocks_newsletter_scope";
  CREATE TYPE "public"."enum_articles_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  ALTER TABLE "articles_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::"public"."enum_articles_blocks_newsletter_scope";
  ALTER TABLE "articles_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE "public"."enum_articles_blocks_newsletter_scope" USING "scope"::"public"."enum_articles_blocks_newsletter_scope";
  ALTER TABLE "_articles_v_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE text;
  ALTER TABLE "_articles_v_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::text;
  DROP TYPE "public"."enum__articles_v_blocks_newsletter_scope";
  CREATE TYPE "public"."enum__articles_v_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  ALTER TABLE "_articles_v_blocks_newsletter" ALTER COLUMN "scope" SET DEFAULT 'article-all'::"public"."enum__articles_v_blocks_newsletter_scope";
  ALTER TABLE "_articles_v_blocks_newsletter" ALTER COLUMN "scope" SET DATA TYPE "public"."enum__articles_v_blocks_newsletter_scope" USING "scope"::"public"."enum__articles_v_blocks_newsletter_scope";
  ALTER TABLE "newsletter_subscriptions" ALTER COLUMN "scope" SET DATA TYPE text;
  DROP TYPE "public"."enum_newsletter_subscriptions_scope";
  CREATE TYPE "public"."enum_newsletter_subscriptions_scope" AS ENUM('article-all', 'article-category', 'event');
  ALTER TABLE "newsletter_subscriptions" ALTER COLUMN "scope" SET DATA TYPE "public"."enum_newsletter_subscriptions_scope" USING "scope"::"public"."enum_newsletter_subscriptions_scope";
  ALTER TABLE "ui_translations_locales" DROP COLUMN IF EXISTS "newsletter_throttled";
  ALTER TABLE "ui_translations_locales" DROP COLUMN IF EXISTS "newsletter_rate_limited";
  ALTER TABLE "ui_translations_locales" DROP COLUMN IF EXISTS "newsletter_unsub_all_prompt";
  ALTER TABLE "ui_translations_locales" DROP COLUMN IF EXISTS "newsletter_unsub_all_button";
  ALTER TABLE "ui_translations_locales" DROP COLUMN IF EXISTS "newsletter_unsub_all_success";`)
}
