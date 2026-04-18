import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    INSERT INTO "ui_translations" ("created_at", "updated_at")
    SELECT NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM "ui_translations");

    INSERT INTO "article_translations" ("created_at", "updated_at")
    SELECT NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM "article_translations");

    INSERT INTO "event_translations" ("created_at", "updated_at")
    SELECT NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM "event_translations");

    INSERT INTO "find_more" ("created_at", "updated_at")
    SELECT NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM "find_more");

    INSERT INTO "website_settings" ("department_name", "created_at", "updated_at")
    SELECT 'KPS', NOW(), NOW()
    WHERE NOT EXISTS (SELECT 1 FROM "website_settings");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DELETE FROM "website_settings"
    WHERE "department_name" = 'KPS'
      AND NOT EXISTS (SELECT 1 FROM "website_settings_locales" WHERE "_parent_id" = "website_settings"."id");

    DELETE FROM "find_more"
    WHERE NOT EXISTS (SELECT 1 FROM "find_more_locales" WHERE "_parent_id" = "find_more"."id")
      AND NOT EXISTS (SELECT 1 FROM "find_more_columns" WHERE "_parent_id" = "find_more"."id")
      AND NOT EXISTS (SELECT 1 FROM "find_more_rels" WHERE "parent_id" = "find_more"."id");

    DELETE FROM "event_translations"
    WHERE NOT EXISTS (SELECT 1 FROM "event_translations_locales" WHERE "_parent_id" = "event_translations"."id");

    DELETE FROM "article_translations"
    WHERE NOT EXISTS (SELECT 1 FROM "article_translations_locales" WHERE "_parent_id" = "article_translations"."id");

    DELETE FROM "ui_translations"
    WHERE NOT EXISTS (SELECT 1 FROM "ui_translations_locales" WHERE "_parent_id" = "ui_translations"."id");
  `)
}
