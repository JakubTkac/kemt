import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_section_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_section_background_color" AS ENUM('none', 'dark', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "pages_blocks_cta_locales" RENAME COLUMN "rich_text" TO "description";
  ALTER TABLE "_pages_v_blocks_cta_locales" RENAME COLUMN "rich_text" TO "description";
  ALTER TABLE "articles_blocks_cta_locales" RENAME COLUMN "rich_text" TO "description";
  ALTER TABLE "_articles_v_blocks_cta_locales" RENAME COLUMN "rich_text" TO "description";
  ALTER TABLE "pages_blocks_cta_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_section" ADD COLUMN "background_color" "enum_pages_blocks_section_background_color" DEFAULT 'none';
  ALTER TABLE "pages_blocks_section" ADD COLUMN "custom_background_color" varchar;
  ALTER TABLE "pages_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "_pages_v_blocks_cta_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "background_color" "enum__pages_v_blocks_section_background_color" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "custom_background_color" varchar;
  ALTER TABLE "_pages_v_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "articles_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "articles_blocks_cta_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "_articles_v_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "_articles_v_blocks_cta_locales" ADD COLUMN "heading" varchar;
  ALTER TABLE "contacts_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "subjects_blocks_collapsible" ADD COLUMN "image_id" integer;
  ALTER TABLE "pages_blocks_collapsible" ADD CONSTRAINT "pages_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_collapsible" ADD CONSTRAINT "_pages_v_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_blocks_collapsible" ADD CONSTRAINT "articles_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_collapsible" ADD CONSTRAINT "_articles_v_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "contacts_blocks_collapsible" ADD CONSTRAINT "contacts_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "subjects_blocks_collapsible" ADD CONSTRAINT "subjects_blocks_collapsible_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_collapsible_image_idx" ON "pages_blocks_collapsible" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_collapsible_image_idx" ON "_pages_v_blocks_collapsible" USING btree ("image_id");
  CREATE INDEX "articles_blocks_collapsible_image_idx" ON "articles_blocks_collapsible" USING btree ("image_id");
  CREATE INDEX "_articles_v_blocks_collapsible_image_idx" ON "_articles_v_blocks_collapsible" USING btree ("image_id");
  CREATE INDEX "contacts_blocks_collapsible_image_idx" ON "contacts_blocks_collapsible" USING btree ("image_id");
  CREATE INDEX "subjects_blocks_collapsible_image_idx" ON "subjects_blocks_collapsible" USING btree ("image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cta_locales" RENAME COLUMN "description" TO "rich_text";
  ALTER TABLE "_pages_v_blocks_cta_locales" RENAME COLUMN "description" TO "rich_text";
  ALTER TABLE "articles_blocks_cta_locales" RENAME COLUMN "description" TO "rich_text";
  ALTER TABLE "_articles_v_blocks_cta_locales" RENAME COLUMN "description" TO "rich_text";
  ALTER TABLE "pages_blocks_collapsible" DROP CONSTRAINT "pages_blocks_collapsible_image_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_collapsible" DROP CONSTRAINT "_pages_v_blocks_collapsible_image_id_media_id_fk";
  
  ALTER TABLE "articles_blocks_collapsible" DROP CONSTRAINT "articles_blocks_collapsible_image_id_media_id_fk";
  
  ALTER TABLE "_articles_v_blocks_collapsible" DROP CONSTRAINT "_articles_v_blocks_collapsible_image_id_media_id_fk";
  
  ALTER TABLE "contacts_blocks_collapsible" DROP CONSTRAINT "contacts_blocks_collapsible_image_id_media_id_fk";
  
  ALTER TABLE "subjects_blocks_collapsible" DROP CONSTRAINT "subjects_blocks_collapsible_image_id_media_id_fk";
  
  DROP INDEX "pages_blocks_collapsible_image_idx";
  DROP INDEX "_pages_v_blocks_collapsible_image_idx";
  DROP INDEX "articles_blocks_collapsible_image_idx";
  DROP INDEX "_articles_v_blocks_collapsible_image_idx";
  DROP INDEX "contacts_blocks_collapsible_image_idx";
  DROP INDEX "subjects_blocks_collapsible_image_idx";
  ALTER TABLE "pages_blocks_cta_locales" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_section" DROP COLUMN "background_color";
  ALTER TABLE "pages_blocks_section" DROP COLUMN "custom_background_color";
  ALTER TABLE "pages_blocks_collapsible" DROP COLUMN "image_id";
  ALTER TABLE "_pages_v_blocks_cta_locales" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "background_color";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "custom_background_color";
  ALTER TABLE "_pages_v_blocks_collapsible" DROP COLUMN "image_id";
  ALTER TABLE "articles_blocks_collapsible" DROP COLUMN "image_id";
  ALTER TABLE "articles_blocks_cta_locales" DROP COLUMN "heading";
  ALTER TABLE "_articles_v_blocks_collapsible" DROP COLUMN "image_id";
  ALTER TABLE "_articles_v_blocks_cta_locales" DROP COLUMN "heading";
  ALTER TABLE "contacts_blocks_collapsible" DROP COLUMN "image_id";
  ALTER TABLE "subjects_blocks_collapsible" DROP COLUMN "image_id";
  DROP TYPE "public"."enum_pages_blocks_section_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_section_background_color";`)
}
