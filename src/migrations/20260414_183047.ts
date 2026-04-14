import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_file_link_icon_color" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  ALTER TYPE "public"."enum_pages_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum_pages_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TYPE "public"."enum__pages_v_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum__pages_v_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TYPE "public"."enum_articles_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum_articles_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TYPE "public"."enum__articles_v_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum__articles_v_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TYPE "public"."enum_contacts_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum_contacts_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TYPE "public"."enum_subjects_blocks_content_columns_size" ADD VALUE 'oneQuarter' BEFORE 'oneThird';
  ALTER TYPE "public"."enum_subjects_blocks_content_columns_size" ADD VALUE 'threeQuarters' BEFORE 'full';
  ALTER TABLE "pages_blocks_file_link" ADD COLUMN "icon_color" "enum_pages_blocks_file_link_icon_color" DEFAULT 'primary';
  ALTER TABLE "_pages_v_blocks_file_link" ADD COLUMN "icon_color" "enum__pages_v_blocks_file_link_icon_color" DEFAULT 'primary';
  ALTER TABLE "articles_blocks_file_link" ADD COLUMN "icon_color" "enum_articles_blocks_file_link_icon_color" DEFAULT 'primary';
  ALTER TABLE "_articles_v_blocks_file_link" ADD COLUMN "icon_color" "enum__articles_v_blocks_file_link_icon_color" DEFAULT 'primary';
  ALTER TABLE "contacts_blocks_file_link" ADD COLUMN "icon_color" "enum_contacts_blocks_file_link_icon_color" DEFAULT 'primary';
  ALTER TABLE "subjects_blocks_file_link" ADD COLUMN "icon_color" "enum_subjects_blocks_file_link_icon_color" DEFAULT 'primary';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum_pages_blocks_content_columns_size";
  CREATE TYPE "public"."enum_pages_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum_pages_blocks_content_columns_size";
  ALTER TABLE "pages_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum_pages_blocks_content_columns_size" USING "size"::"public"."enum_pages_blocks_content_columns_size";
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum__pages_v_blocks_content_columns_size";
  CREATE TYPE "public"."enum__pages_v_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum__pages_v_blocks_content_columns_size";
  ALTER TABLE "_pages_v_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum__pages_v_blocks_content_columns_size" USING "size"::"public"."enum__pages_v_blocks_content_columns_size";
  ALTER TABLE "articles_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "articles_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum_articles_blocks_content_columns_size";
  CREATE TYPE "public"."enum_articles_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "articles_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum_articles_blocks_content_columns_size";
  ALTER TABLE "articles_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum_articles_blocks_content_columns_size" USING "size"::"public"."enum_articles_blocks_content_columns_size";
  ALTER TABLE "_articles_v_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "_articles_v_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum__articles_v_blocks_content_columns_size";
  CREATE TYPE "public"."enum__articles_v_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "_articles_v_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum__articles_v_blocks_content_columns_size";
  ALTER TABLE "_articles_v_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum__articles_v_blocks_content_columns_size" USING "size"::"public"."enum__articles_v_blocks_content_columns_size";
  ALTER TABLE "contacts_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "contacts_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum_contacts_blocks_content_columns_size";
  CREATE TYPE "public"."enum_contacts_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "contacts_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum_contacts_blocks_content_columns_size";
  ALTER TABLE "contacts_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum_contacts_blocks_content_columns_size" USING "size"::"public"."enum_contacts_blocks_content_columns_size";
  ALTER TABLE "subjects_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE text;
  ALTER TABLE "subjects_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::text;
  DROP TYPE "public"."enum_subjects_blocks_content_columns_size";
  CREATE TYPE "public"."enum_subjects_blocks_content_columns_size" AS ENUM('oneThird', 'half', 'twoThirds', 'full');
  ALTER TABLE "subjects_blocks_content_columns" ALTER COLUMN "size" SET DEFAULT 'oneThird'::"public"."enum_subjects_blocks_content_columns_size";
  ALTER TABLE "subjects_blocks_content_columns" ALTER COLUMN "size" SET DATA TYPE "public"."enum_subjects_blocks_content_columns_size" USING "size"::"public"."enum_subjects_blocks_content_columns_size";
  ALTER TABLE "pages_blocks_file_link" DROP COLUMN "icon_color";
  ALTER TABLE "_pages_v_blocks_file_link" DROP COLUMN "icon_color";
  ALTER TABLE "articles_blocks_file_link" DROP COLUMN "icon_color";
  ALTER TABLE "_articles_v_blocks_file_link" DROP COLUMN "icon_color";
  ALTER TABLE "contacts_blocks_file_link" DROP COLUMN "icon_color";
  ALTER TABLE "subjects_blocks_file_link" DROP COLUMN "icon_color";
  DROP TYPE "public"."enum_pages_blocks_file_link_icon_color";
  DROP TYPE "public"."enum__pages_v_blocks_file_link_icon_color";
  DROP TYPE "public"."enum_articles_blocks_file_link_icon_color";
  DROP TYPE "public"."enum__articles_v_blocks_file_link_icon_color";
  DROP TYPE "public"."enum_contacts_blocks_file_link_icon_color";
  DROP TYPE "public"."enum_subjects_blocks_file_link_icon_color";`)
}
