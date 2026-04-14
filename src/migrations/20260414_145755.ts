import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_section_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum_pages_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_section_style" AS ENUM('none', 'dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_section_padding" AS ENUM('none', 'sm', 'default', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'secondary', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_gallery_button_style" AS ENUM('dark', 'primary', 'secondary', 'outline');
  ALTER TABLE "pages_blocks_section" ADD COLUMN "style" "enum_pages_blocks_section_style" DEFAULT 'none';
  ALTER TABLE "pages_blocks_section" ADD COLUMN "padding" "enum_pages_blocks_section_padding" DEFAULT 'none';
  ALTER TABLE "pages_blocks_gallery" ADD COLUMN "button_style" "enum_pages_blocks_gallery_button_style" DEFAULT 'outline';
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "style" "enum__pages_v_blocks_section_style" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "padding" "enum__pages_v_blocks_section_padding" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_gallery" ADD COLUMN "button_style" "enum__pages_v_blocks_gallery_button_style" DEFAULT 'outline';
  ALTER TABLE "articles_blocks_gallery" ADD COLUMN "button_style" "enum_articles_blocks_gallery_button_style" DEFAULT 'outline';
  ALTER TABLE "_articles_v_blocks_gallery" ADD COLUMN "button_style" "enum__articles_v_blocks_gallery_button_style" DEFAULT 'outline';
  ALTER TABLE "subjects_blocks_gallery" ADD COLUMN "button_style" "enum_subjects_blocks_gallery_button_style" DEFAULT 'outline';
  ALTER TABLE "pages_blocks_section" DROP COLUMN "background_color";
  ALTER TABLE "pages_blocks_section" DROP COLUMN "custom_background_color";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "background_color";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "custom_background_color";
  DROP TYPE "public"."enum_pages_blocks_section_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_section_background_color";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_section_background_color" AS ENUM('none', 'black', 'darkGray', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_section_background_color" AS ENUM('none', 'black', 'darkGray', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "pages_blocks_section" ADD COLUMN "background_color" "enum_pages_blocks_section_background_color" DEFAULT 'none';
  ALTER TABLE "pages_blocks_section" ADD COLUMN "custom_background_color" varchar;
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "background_color" "enum__pages_v_blocks_section_background_color" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_section" ADD COLUMN "custom_background_color" varchar;
  ALTER TABLE "pages_blocks_section" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_section" DROP COLUMN "padding";
  ALTER TABLE "pages_blocks_gallery" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_section" DROP COLUMN "padding";
  ALTER TABLE "_pages_v_blocks_gallery" DROP COLUMN "button_style";
  ALTER TABLE "articles_blocks_gallery" DROP COLUMN "button_style";
  ALTER TABLE "_articles_v_blocks_gallery" DROP COLUMN "button_style";
  ALTER TABLE "subjects_blocks_gallery" DROP COLUMN "button_style";
  DROP TYPE "public"."enum_pages_blocks_section_style";
  DROP TYPE "public"."enum_pages_blocks_section_padding";
  DROP TYPE "public"."enum_pages_blocks_gallery_button_style";
  DROP TYPE "public"."enum__pages_v_blocks_section_style";
  DROP TYPE "public"."enum__pages_v_blocks_section_padding";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_button_style";
  DROP TYPE "public"."enum_articles_blocks_gallery_button_style";
  DROP TYPE "public"."enum__articles_v_blocks_gallery_button_style";
  DROP TYPE "public"."enum_subjects_blocks_gallery_button_style";`)
}
