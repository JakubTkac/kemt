import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_compact_card_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum_pages_blocks_compact_card_link_type" DEFAULT 'custom',
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_compact_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_compact_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"link_type" "enum__pages_v_blocks_compact_card_link_type" DEFAULT 'custom',
  	"link_url" varchar,
  	"link_new_tab" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_compact_card_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "_pages_v_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "articles_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "_articles_v_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "contacts_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "subjects_blocks_map" ALTER COLUMN "height" SET DEFAULT 600;
  ALTER TABLE "pages_blocks_compact_card" ADD CONSTRAINT "pages_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_compact_card" ADD CONSTRAINT "pages_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_compact_card_locales" ADD CONSTRAINT "pages_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_compact_card" ADD CONSTRAINT "_pages_v_blocks_compact_card_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_compact_card" ADD CONSTRAINT "_pages_v_blocks_compact_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_compact_card_locales" ADD CONSTRAINT "_pages_v_blocks_compact_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_compact_card"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_compact_card_order_idx" ON "pages_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_compact_card_parent_id_idx" ON "pages_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_compact_card_path_idx" ON "pages_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_compact_card_image_idx" ON "pages_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_compact_card_locales_locale_parent_id_unique" ON "pages_blocks_compact_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_compact_card_order_idx" ON "_pages_v_blocks_compact_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_compact_card_parent_id_idx" ON "_pages_v_blocks_compact_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_compact_card_path_idx" ON "_pages_v_blocks_compact_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_compact_card_image_idx" ON "_pages_v_blocks_compact_card" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_compact_card_locales_locale_parent_id_unique" ON "_pages_v_blocks_compact_card_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_compact_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_compact_card_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_compact_card" CASCADE;
  DROP TABLE "pages_blocks_compact_card_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_compact_card" CASCADE;
  DROP TABLE "_pages_v_blocks_compact_card_locales" CASCADE;
  ALTER TABLE "pages_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  ALTER TABLE "_pages_v_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  ALTER TABLE "articles_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  ALTER TABLE "_articles_v_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  ALTER TABLE "contacts_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  ALTER TABLE "subjects_blocks_map" ALTER COLUMN "height" SET DEFAULT 450;
  DROP TYPE "public"."enum_pages_blocks_compact_card_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_compact_card_link_type";`)
}
