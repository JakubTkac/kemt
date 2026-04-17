import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  CREATE TYPE "public"."enum_articles_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  CREATE TYPE "public"."enum__articles_v_blocks_newsletter_scope" AS ENUM('article-all', 'article-category', 'event');
  CREATE TYPE "public"."enum_newsletter_subscriptions_scope" AS ENUM('article-all', 'article-category', 'event');
  CREATE TYPE "public"."enum_newsletter_subscriptions_locale" AS ENUM('sk', 'en');
  CREATE TYPE "public"."enum_newsletter_subscriptions_status" AS ENUM('pending', 'confirmed', 'unsubscribed');
  CREATE TABLE "pages_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scope" "enum_pages_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scope" "enum__pages_v_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scope" "enum_articles_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "articles_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scope" "enum__articles_v_blocks_newsletter_scope" DEFAULT 'article-all',
  	"article_category_id" integer,
  	"event_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_articles_v_blocks_newsletter_locales" (
  	"heading" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "newsletter_subscriptions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"email" varchar NOT NULL,
  	"scope" "enum_newsletter_subscriptions_scope" NOT NULL,
  	"locale" "enum_newsletter_subscriptions_locale" DEFAULT 'sk' NOT NULL,
  	"status" "enum_newsletter_subscriptions_status" DEFAULT 'pending' NOT NULL,
  	"confirm_token" varchar,
  	"unsubscribe_token" varchar,
  	"confirmed_at" timestamp(3) with time zone,
  	"unsubscribed_at" timestamp(3) with time zone,
  	"consent_ip" varchar,
  	"consent_user_agent" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "newsletter_subscriptions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"events_id" integer,
  	"article_categories_id" integer
  );
  
  CREATE TABLE "email_templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "email_templates_locales" (
  	"confirmation_subject" varchar NOT NULL,
  	"confirmation_intro" jsonb,
  	"confirmation_cta" varchar,
  	"event_published_subject" varchar NOT NULL,
  	"event_published_intro" jsonb,
  	"event_published_cta" varchar,
  	"article_published_subject" varchar NOT NULL,
  	"article_published_intro" jsonb,
  	"article_published_cta" varchar,
  	"footer_text" jsonb,
  	"unsubscribe_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "articles" ADD COLUMN "show_newsletter_section" boolean DEFAULT true;
  ALTER TABLE "_articles_v" ADD COLUMN "version_show_newsletter_section" boolean DEFAULT true;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "newsletter_subscriptions_id" integer;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_heading" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_description" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_email_placeholder" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_email_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_submit" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_scope_all" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_scope_category" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_consent_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_privacy_link_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_success" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_error" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_submitting" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_confirmed_title" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_confirmed_body" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_unsubscribed_title" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_unsubscribed_body" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_error_title" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_error_body" varchar;
  ALTER TABLE "pages_blocks_newsletter" ADD CONSTRAINT "pages_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter" ADD CONSTRAINT "pages_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter" ADD CONSTRAINT "pages_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter_locales" ADD CONSTRAINT "pages_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter" ADD CONSTRAINT "_pages_v_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter" ADD CONSTRAINT "_pages_v_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter" ADD CONSTRAINT "_pages_v_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter_locales" ADD CONSTRAINT "_pages_v_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter" ADD CONSTRAINT "articles_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_newsletter_locales" ADD CONSTRAINT "articles_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_article_category_id_article_categories_id_fk" FOREIGN KEY ("article_category_id") REFERENCES "public"."article_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter" ADD CONSTRAINT "_articles_v_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_newsletter_locales" ADD CONSTRAINT "_articles_v_blocks_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "newsletter_subscriptions_rels" ADD CONSTRAINT "newsletter_subscriptions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."newsletter_subscriptions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "newsletter_subscriptions_rels" ADD CONSTRAINT "newsletter_subscriptions_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "newsletter_subscriptions_rels" ADD CONSTRAINT "newsletter_subscriptions_rels_article_categories_fk" FOREIGN KEY ("article_categories_id") REFERENCES "public"."article_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "email_templates_locales" ADD CONSTRAINT "email_templates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."email_templates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_newsletter_order_idx" ON "pages_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "pages_blocks_newsletter_parent_id_idx" ON "pages_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_newsletter_path_idx" ON "pages_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "pages_blocks_newsletter_article_category_idx" ON "pages_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "pages_blocks_newsletter_event_idx" ON "pages_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "pages_blocks_newsletter_locales_locale_parent_id_unique" ON "pages_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_order_idx" ON "_pages_v_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_newsletter_parent_id_idx" ON "_pages_v_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_path_idx" ON "_pages_v_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_newsletter_article_category_idx" ON "_pages_v_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "_pages_v_blocks_newsletter_event_idx" ON "_pages_v_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_newsletter_locales_locale_parent_id_unique" ON "_pages_v_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "articles_blocks_newsletter_order_idx" ON "articles_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "articles_blocks_newsletter_parent_id_idx" ON "articles_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "articles_blocks_newsletter_path_idx" ON "articles_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "articles_blocks_newsletter_article_category_idx" ON "articles_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "articles_blocks_newsletter_event_idx" ON "articles_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "articles_blocks_newsletter_locales_locale_parent_id_unique" ON "articles_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_articles_v_blocks_newsletter_order_idx" ON "_articles_v_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "_articles_v_blocks_newsletter_parent_id_idx" ON "_articles_v_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_blocks_newsletter_path_idx" ON "_articles_v_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "_articles_v_blocks_newsletter_article_category_idx" ON "_articles_v_blocks_newsletter" USING btree ("article_category_id");
  CREATE INDEX "_articles_v_blocks_newsletter_event_idx" ON "_articles_v_blocks_newsletter" USING btree ("event_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_newsletter_locales_locale_parent_id_uniqu" ON "_articles_v_blocks_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "newsletter_subscriptions_email_idx" ON "newsletter_subscriptions" USING btree ("email");
  CREATE INDEX "newsletter_subscriptions_status_idx" ON "newsletter_subscriptions" USING btree ("status");
  CREATE INDEX "newsletter_subscriptions_confirm_token_idx" ON "newsletter_subscriptions" USING btree ("confirm_token");
  CREATE INDEX "newsletter_subscriptions_unsubscribe_token_idx" ON "newsletter_subscriptions" USING btree ("unsubscribe_token");
  CREATE INDEX "newsletter_subscriptions_updated_at_idx" ON "newsletter_subscriptions" USING btree ("updated_at");
  CREATE INDEX "newsletter_subscriptions_created_at_idx" ON "newsletter_subscriptions" USING btree ("created_at");
  CREATE INDEX "newsletter_subscriptions_rels_order_idx" ON "newsletter_subscriptions_rels" USING btree ("order");
  CREATE INDEX "newsletter_subscriptions_rels_parent_idx" ON "newsletter_subscriptions_rels" USING btree ("parent_id");
  CREATE INDEX "newsletter_subscriptions_rels_path_idx" ON "newsletter_subscriptions_rels" USING btree ("path");
  CREATE INDEX "newsletter_subscriptions_rels_events_id_idx" ON "newsletter_subscriptions_rels" USING btree ("events_id");
  CREATE INDEX "newsletter_subscriptions_rels_article_categories_id_idx" ON "newsletter_subscriptions_rels" USING btree ("article_categories_id");
  CREATE UNIQUE INDEX "email_templates_locales_locale_parent_id_unique" ON "email_templates_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_newsletter_subscriptions_fk" FOREIGN KEY ("newsletter_subscriptions_id") REFERENCES "public"."newsletter_subscriptions"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_newsletter_subscriptions_i_idx" ON "payload_locked_documents_rels" USING btree ("newsletter_subscriptions_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "articles_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_articles_v_blocks_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "newsletter_subscriptions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "newsletter_subscriptions_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_templates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "email_templates_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_newsletter" CASCADE;
  DROP TABLE "pages_blocks_newsletter_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter_locales" CASCADE;
  DROP TABLE "articles_blocks_newsletter" CASCADE;
  DROP TABLE "articles_blocks_newsletter_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_newsletter" CASCADE;
  DROP TABLE "_articles_v_blocks_newsletter_locales" CASCADE;
  DROP TABLE "newsletter_subscriptions" CASCADE;
  DROP TABLE "newsletter_subscriptions_rels" CASCADE;
  DROP TABLE "email_templates" CASCADE;
  DROP TABLE "email_templates_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_newsletter_subscriptions_fk";
  
  DROP INDEX "payload_locked_documents_rels_newsletter_subscriptions_i_idx";
  ALTER TABLE "articles" DROP COLUMN "show_newsletter_section";
  ALTER TABLE "_articles_v" DROP COLUMN "version_show_newsletter_section";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "newsletter_subscriptions_id";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_heading";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_description";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_email_placeholder";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_email_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_submit";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_scope_all";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_scope_category";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_consent_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_privacy_link_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_success";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_error";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_submitting";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_confirmed_title";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_confirmed_body";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_unsubscribed_title";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_unsubscribed_body";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_error_title";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_error_body";
  DROP TYPE "public"."enum_pages_blocks_newsletter_scope";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_scope";
  DROP TYPE "public"."enum_articles_blocks_newsletter_scope";
  DROP TYPE "public"."enum__articles_v_blocks_newsletter_scope";
  DROP TYPE "public"."enum_newsletter_subscriptions_scope";
  DROP TYPE "public"."enum_newsletter_subscriptions_locale";
  DROP TYPE "public"."enum_newsletter_subscriptions_status";`)
}
