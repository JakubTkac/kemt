import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_side_nav_items_c1_c2_c3_type" AS ENUM('reference', 'archive', 'custom', 'group');
  CREATE TYPE "public"."enum_side_nav_items_c1_c2_c3_archive_page" AS ENUM('articles', 'contacts', 'subjects', 'events');
  CREATE TYPE "public"."enum_side_nav_items_c1_c2_type" AS ENUM('reference', 'archive', 'custom', 'group');
  CREATE TYPE "public"."enum_side_nav_items_c1_c2_archive_page" AS ENUM('articles', 'contacts', 'subjects', 'events');
  CREATE TYPE "public"."enum_side_nav_items_c1_type" AS ENUM('reference', 'archive', 'custom', 'group');
  CREATE TYPE "public"."enum_side_nav_items_c1_archive_page" AS ENUM('articles', 'contacts', 'subjects', 'events');
  CREATE TYPE "public"."enum_side_nav_items_type" AS ENUM('reference', 'archive', 'custom', 'group');
  CREATE TYPE "public"."enum_side_nav_items_archive_page" AS ENUM('articles', 'contacts', 'subjects', 'events');
  CREATE TABLE "side_nav_items_c1_c2_c3" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_side_nav_items_c1_c2_c3_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"archive_page" "enum_side_nav_items_c1_c2_c3_archive_page",
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "side_nav_items_c1_c2_c3_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "side_nav_items_c1_c2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_side_nav_items_c1_c2_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"archive_page" "enum_side_nav_items_c1_c2_archive_page",
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "side_nav_items_c1_c2_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "side_nav_items_c1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_side_nav_items_c1_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"archive_page" "enum_side_nav_items_c1_archive_page",
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "side_nav_items_c1_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "side_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_side_nav_items_type" DEFAULT 'reference' NOT NULL,
  	"page_id" integer,
  	"archive_page" "enum_side_nav_items_archive_page",
  	"new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "side_nav_items_locales" (
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "side_nav" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "side_nav_items_c1_c2_c3" ADD CONSTRAINT "side_nav_items_c1_c2_c3_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_c2_c3" ADD CONSTRAINT "side_nav_items_c1_c2_c3_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items_c1_c2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_c2_c3_locales" ADD CONSTRAINT "side_nav_items_c1_c2_c3_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items_c1_c2_c3"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_c2" ADD CONSTRAINT "side_nav_items_c1_c2_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_c2" ADD CONSTRAINT "side_nav_items_c1_c2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items_c1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_c2_locales" ADD CONSTRAINT "side_nav_items_c1_c2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items_c1_c2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1" ADD CONSTRAINT "side_nav_items_c1_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1" ADD CONSTRAINT "side_nav_items_c1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_c1_locales" ADD CONSTRAINT "side_nav_items_c1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items_c1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items" ADD CONSTRAINT "side_nav_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "side_nav_items" ADD CONSTRAINT "side_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "side_nav_items_locales" ADD CONSTRAINT "side_nav_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."side_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "side_nav_items_c1_c2_c3_order_idx" ON "side_nav_items_c1_c2_c3" USING btree ("_order");
  CREATE INDEX "side_nav_items_c1_c2_c3_parent_id_idx" ON "side_nav_items_c1_c2_c3" USING btree ("_parent_id");
  CREATE INDEX "side_nav_items_c1_c2_c3_page_idx" ON "side_nav_items_c1_c2_c3" USING btree ("page_id");
  CREATE UNIQUE INDEX "side_nav_items_c1_c2_c3_locales_locale_parent_id_unique" ON "side_nav_items_c1_c2_c3_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "side_nav_items_c1_c2_order_idx" ON "side_nav_items_c1_c2" USING btree ("_order");
  CREATE INDEX "side_nav_items_c1_c2_parent_id_idx" ON "side_nav_items_c1_c2" USING btree ("_parent_id");
  CREATE INDEX "side_nav_items_c1_c2_page_idx" ON "side_nav_items_c1_c2" USING btree ("page_id");
  CREATE UNIQUE INDEX "side_nav_items_c1_c2_locales_locale_parent_id_unique" ON "side_nav_items_c1_c2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "side_nav_items_c1_order_idx" ON "side_nav_items_c1" USING btree ("_order");
  CREATE INDEX "side_nav_items_c1_parent_id_idx" ON "side_nav_items_c1" USING btree ("_parent_id");
  CREATE INDEX "side_nav_items_c1_page_idx" ON "side_nav_items_c1" USING btree ("page_id");
  CREATE UNIQUE INDEX "side_nav_items_c1_locales_locale_parent_id_unique" ON "side_nav_items_c1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "side_nav_items_order_idx" ON "side_nav_items" USING btree ("_order");
  CREATE INDEX "side_nav_items_parent_id_idx" ON "side_nav_items" USING btree ("_parent_id");
  CREATE INDEX "side_nav_items_page_idx" ON "side_nav_items" USING btree ("page_id");
  CREATE UNIQUE INDEX "side_nav_items_locales_locale_parent_id_unique" ON "side_nav_items_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "side_nav_items_c1_c2_c3" CASCADE;
  DROP TABLE "side_nav_items_c1_c2_c3_locales" CASCADE;
  DROP TABLE "side_nav_items_c1_c2" CASCADE;
  DROP TABLE "side_nav_items_c1_c2_locales" CASCADE;
  DROP TABLE "side_nav_items_c1" CASCADE;
  DROP TABLE "side_nav_items_c1_locales" CASCADE;
  DROP TABLE "side_nav_items" CASCADE;
  DROP TABLE "side_nav_items_locales" CASCADE;
  DROP TABLE "side_nav" CASCADE;
  DROP TYPE "public"."enum_side_nav_items_c1_c2_c3_type";
  DROP TYPE "public"."enum_side_nav_items_c1_c2_c3_archive_page";
  DROP TYPE "public"."enum_side_nav_items_c1_c2_type";
  DROP TYPE "public"."enum_side_nav_items_c1_c2_archive_page";
  DROP TYPE "public"."enum_side_nav_items_c1_type";
  DROP TYPE "public"."enum_side_nav_items_c1_archive_page";
  DROP TYPE "public"."enum_side_nav_items_type";
  DROP TYPE "public"."enum_side_nav_items_archive_page";`)
}
