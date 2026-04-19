import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "block_translations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "block_translations_locales" (
  	"map_placeholder_title" varchar,
  	"map_deferred_description" varchar,
  	"map_load_button_label" varchar,
  	"map_open_external_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "auto_cycle" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "auto_cycle_interval" numeric DEFAULT 6;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "auto_cycle" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "auto_cycle_interval" numeric DEFAULT 6;
  ALTER TABLE "block_translations_locales" ADD CONSTRAINT "block_translations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."block_translations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "block_translations_locales_locale_parent_id_unique" ON "block_translations_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "block_translations" CASCADE;
  DROP TABLE "block_translations_locales" CASCADE;
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "auto_cycle";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "auto_cycle_interval";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "auto_cycle";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "auto_cycle_interval";`)
}
