import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_translations_locales" ADD COLUMN "map_placeholder_title" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "map_deferred_description" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "map_load_button_label" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "map_open_external_label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "ui_translations_locales" DROP COLUMN "map_placeholder_title";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "map_deferred_description";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "map_load_button_label";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "map_open_external_label";`)
}
