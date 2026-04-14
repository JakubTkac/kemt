import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_width" AS ENUM('full', 'contained');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_width" AS ENUM('full', 'contained');
  ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum_pages_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum_pages_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum_pages_blocks_file_link_icon_color";
  ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum_pages_blocks_file_link_icon_color" USING "icon_color"::"public"."enum_pages_blocks_file_link_icon_color";
  ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum__pages_v_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum__pages_v_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum__pages_v_blocks_file_link_icon_color";
  ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum__pages_v_blocks_file_link_icon_color" USING "icon_color"::"public"."enum__pages_v_blocks_file_link_icon_color";
  ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum_articles_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum_articles_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum_articles_blocks_file_link_icon_color";
  ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum_articles_blocks_file_link_icon_color" USING "icon_color"::"public"."enum_articles_blocks_file_link_icon_color";
  ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum__articles_v_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum__articles_v_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum__articles_v_blocks_file_link_icon_color";
  ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum__articles_v_blocks_file_link_icon_color" USING "icon_color"::"public"."enum__articles_v_blocks_file_link_icon_color";
  ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum_contacts_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum_contacts_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum_contacts_blocks_file_link_icon_color";
  ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum_contacts_blocks_file_link_icon_color" USING "icon_color"::"public"."enum_contacts_blocks_file_link_icon_color";
  ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE text;
  ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
  DROP TYPE "public"."enum_subjects_blocks_file_link_icon_color";
  CREATE TYPE "public"."enum_subjects_blocks_file_link_icon_color" AS ENUM('dark', 'primary');
  ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."enum_subjects_blocks_file_link_icon_color";
  ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DATA TYPE "public"."enum_subjects_blocks_file_link_icon_color" USING "icon_color"::"public"."enum_subjects_blocks_file_link_icon_color";
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "width" "enum_pages_blocks_hero_width" DEFAULT 'full';
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "width" "enum__pages_v_blocks_hero_width" DEFAULT 'full';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'primaryLight';
  ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'secondary';
  ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'outline';
  ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "width";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "width";
  DROP TYPE "public"."enum_pages_blocks_hero_width";
  DROP TYPE "public"."enum__pages_v_blocks_hero_width";`)
}
