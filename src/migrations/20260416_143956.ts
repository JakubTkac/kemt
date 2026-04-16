import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'none';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'none';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'none';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "header_row" SET DEFAULT false;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_day_label" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_type_lecture" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_type_lab" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_type_numerical" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_type_seminar" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_type_project" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_load_error" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_not_available" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_no_classes" varchar;
  ALTER TABLE "contact_translations_locales" ADD COLUMN "schedule_source" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_day_label" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_type_lecture" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_type_lab" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_type_numerical" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_type_seminar" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_type_project" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_load_error" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_not_available" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_no_classes" varchar;
  ALTER TABLE "subject_translations_locales" ADD COLUMN "schedule_source" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "locale_fallback_message" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "pages_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "_pages_v_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "articles_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "_articles_v_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "contacts_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "table_outline" SET DEFAULT 'default';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "table_border_width" SET DEFAULT 'thin';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "cell_border_color" SET DEFAULT 'default';
  ALTER TABLE "subjects_blocks_table" ALTER COLUMN "header_row" SET DEFAULT true;
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_day_label";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_type_lecture";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_type_lab";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_type_numerical";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_type_seminar";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_type_project";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_load_error";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_not_available";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_no_classes";
  ALTER TABLE "contact_translations_locales" DROP COLUMN "schedule_source";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_day_label";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_type_lecture";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_type_lab";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_type_numerical";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_type_seminar";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_type_project";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_load_error";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_not_available";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_no_classes";
  ALTER TABLE "subject_translations_locales" DROP COLUMN "schedule_source";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "locale_fallback_message";`)
}
