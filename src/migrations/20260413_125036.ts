import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__pages_v_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_articles_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum__articles_v_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_contacts_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  CREATE TYPE "public"."enum_subjects_blocks_media_block_media_type" AS ENUM('upload', 'embed');
  ALTER TABLE "contacts_blocks_media_block" ALTER COLUMN "media_id" DROP NOT NULL;
  ALTER TABLE "subjects_blocks_media_block" ALTER COLUMN "media_id" DROP NOT NULL;
  ALTER TABLE "pages_blocks_media_block" ADD COLUMN "media_type" "enum_pages_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "pages_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "pages_blocks_map" ADD COLUMN "place_query" varchar;
  ALTER TABLE "_pages_v_blocks_media_block" ADD COLUMN "media_type" "enum__pages_v_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "_pages_v_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "_pages_v_blocks_map" ADD COLUMN "place_query" varchar;
  ALTER TABLE "articles_blocks_media_block" ADD COLUMN "media_type" "enum_articles_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "articles_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "articles_blocks_map" ADD COLUMN "place_query" varchar;
  ALTER TABLE "_articles_v_blocks_media_block" ADD COLUMN "media_type" "enum__articles_v_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "_articles_v_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "_articles_v_blocks_map" ADD COLUMN "place_query" varchar;
  ALTER TABLE "contacts_blocks_media_block" ADD COLUMN "media_type" "enum_contacts_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "contacts_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "contacts_blocks_map" ADD COLUMN "place_query" varchar;
  ALTER TABLE "subjects_blocks_media_block" ADD COLUMN "media_type" "enum_subjects_blocks_media_block_media_type" DEFAULT 'upload';
  ALTER TABLE "subjects_blocks_media_block" ADD COLUMN "embed_url" varchar;
  ALTER TABLE "subjects_blocks_map" ADD COLUMN "place_query" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contacts_blocks_media_block" ALTER COLUMN "media_id" SET NOT NULL;
  ALTER TABLE "subjects_blocks_media_block" ALTER COLUMN "media_id" SET NOT NULL;
  ALTER TABLE "pages_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "pages_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "pages_blocks_map" DROP COLUMN "place_query";
  ALTER TABLE "_pages_v_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "_pages_v_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "_pages_v_blocks_map" DROP COLUMN "place_query";
  ALTER TABLE "articles_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "articles_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "articles_blocks_map" DROP COLUMN "place_query";
  ALTER TABLE "_articles_v_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "_articles_v_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "_articles_v_blocks_map" DROP COLUMN "place_query";
  ALTER TABLE "contacts_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "contacts_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "contacts_blocks_map" DROP COLUMN "place_query";
  ALTER TABLE "subjects_blocks_media_block" DROP COLUMN "media_type";
  ALTER TABLE "subjects_blocks_media_block" DROP COLUMN "embed_url";
  ALTER TABLE "subjects_blocks_map" DROP COLUMN "place_query";
  DROP TYPE "public"."enum_pages_blocks_media_block_media_type";
  DROP TYPE "public"."enum__pages_v_blocks_media_block_media_type";
  DROP TYPE "public"."enum_articles_blocks_media_block_media_type";
  DROP TYPE "public"."enum__articles_v_blocks_media_block_media_type";
  DROP TYPE "public"."enum_contacts_blocks_media_block_media_type";
  DROP TYPE "public"."enum_subjects_blocks_media_block_media_type";`)
}
