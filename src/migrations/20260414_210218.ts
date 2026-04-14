import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum_pages_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320');
  CREATE TYPE "public"."enum_pages_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum_articles_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum_articles_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320');
  CREATE TYPE "public"."enum_articles_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  CREATE TYPE "public"."enum__articles_v_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum__articles_v_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320');
  CREATE TYPE "public"."enum__articles_v_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary');
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "image_min_width" "enum_pages_blocks_image_text_image_min_width" DEFAULT '25';
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "image_size" "enum_pages_blocks_image_text_image_size" DEFAULT 'auto';
  ALTER TABLE "pages_blocks_timeline" ADD COLUMN "dot_style" "enum_pages_blocks_timeline_dot_style" DEFAULT 'dark';
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "image_min_width" "enum__pages_v_blocks_image_text_image_min_width" DEFAULT '25';
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "image_size" "enum__pages_v_blocks_image_text_image_size" DEFAULT 'auto';
  ALTER TABLE "_pages_v_blocks_timeline" ADD COLUMN "dot_style" "enum__pages_v_blocks_timeline_dot_style" DEFAULT 'dark';
  ALTER TABLE "articles_blocks_image_text" ADD COLUMN "image_min_width" "enum_articles_blocks_image_text_image_min_width" DEFAULT '25';
  ALTER TABLE "articles_blocks_image_text" ADD COLUMN "image_size" "enum_articles_blocks_image_text_image_size" DEFAULT 'auto';
  ALTER TABLE "articles_blocks_timeline" ADD COLUMN "dot_style" "enum_articles_blocks_timeline_dot_style" DEFAULT 'dark';
  ALTER TABLE "_articles_v_blocks_image_text" ADD COLUMN "image_min_width" "enum__articles_v_blocks_image_text_image_min_width" DEFAULT '25';
  ALTER TABLE "_articles_v_blocks_image_text" ADD COLUMN "image_size" "enum__articles_v_blocks_image_text_image_size" DEFAULT 'auto';
  ALTER TABLE "_articles_v_blocks_timeline" ADD COLUMN "dot_style" "enum__articles_v_blocks_timeline_dot_style" DEFAULT 'dark';
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "image_width";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "image_width";
  ALTER TABLE "articles_blocks_image_text" DROP COLUMN "image_width";
  ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN "image_width";
  DROP TYPE "public"."enum_pages_blocks_image_text_image_width";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_image_width";
  DROP TYPE "public"."enum_articles_blocks_image_text_image_width";
  DROP TYPE "public"."enum__articles_v_blocks_image_text_image_width";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_image_text_image_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum__pages_v_blocks_image_text_image_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum_articles_blocks_image_text_image_width" AS ENUM('25', '33', '40', '50');
  CREATE TYPE "public"."enum__articles_v_blocks_image_text_image_width" AS ENUM('25', '33', '40', '50');
  ALTER TABLE "pages_blocks_image_text" ADD COLUMN "image_width" "enum_pages_blocks_image_text_image_width" DEFAULT '25';
  ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN "image_width" "enum__pages_v_blocks_image_text_image_width" DEFAULT '25';
  ALTER TABLE "articles_blocks_image_text" ADD COLUMN "image_width" "enum_articles_blocks_image_text_image_width" DEFAULT '25';
  ALTER TABLE "_articles_v_blocks_image_text" ADD COLUMN "image_width" "enum__articles_v_blocks_image_text_image_width" DEFAULT '25';
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "image_min_width";
  ALTER TABLE "pages_blocks_image_text" DROP COLUMN "image_size";
  ALTER TABLE "pages_blocks_timeline" DROP COLUMN "dot_style";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "image_min_width";
  ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN "image_size";
  ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN "dot_style";
  ALTER TABLE "articles_blocks_image_text" DROP COLUMN "image_min_width";
  ALTER TABLE "articles_blocks_image_text" DROP COLUMN "image_size";
  ALTER TABLE "articles_blocks_timeline" DROP COLUMN "dot_style";
  ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN "image_min_width";
  ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN "image_size";
  ALTER TABLE "_articles_v_blocks_timeline" DROP COLUMN "dot_style";
  DROP TYPE "public"."enum_pages_blocks_image_text_image_min_width";
  DROP TYPE "public"."enum_pages_blocks_image_text_image_size";
  DROP TYPE "public"."enum_pages_blocks_timeline_dot_style";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_image_min_width";
  DROP TYPE "public"."enum__pages_v_blocks_image_text_image_size";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_dot_style";
  DROP TYPE "public"."enum_articles_blocks_image_text_image_min_width";
  DROP TYPE "public"."enum_articles_blocks_image_text_image_size";
  DROP TYPE "public"."enum_articles_blocks_timeline_dot_style";
  DROP TYPE "public"."enum__articles_v_blocks_image_text_image_min_width";
  DROP TYPE "public"."enum__articles_v_blocks_image_text_image_size";
  DROP TYPE "public"."enum__articles_v_blocks_timeline_dot_style";`)
}
