import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Add columns as nullable first (so existing rows don't violate NOT NULL).
  // IF NOT EXISTS makes this idempotent in case a previous failed run left partial state.
  await db.execute(sql`
    ALTER TABLE "email_templates_locales" ADD COLUMN IF NOT EXISTS "event_updated_subject" varchar;
    ALTER TABLE "email_templates_locales" ADD COLUMN IF NOT EXISTS "event_updated_intro" jsonb;
    ALTER TABLE "email_templates_locales" ADD COLUMN IF NOT EXISTS "event_updated_cta" varchar;
  `)

  // Backfill existing rows with locale-aware defaults
  await db.execute(sql`
    UPDATE "email_templates_locales"
    SET "event_updated_subject" = CASE
      WHEN "_locale" = 'en' THEN 'Date/time change: {{title}}'
      ELSE 'Zmena termínu: {{title}}'
    END
    WHERE "event_updated_subject" IS NULL;
  `)

  await db.execute(sql`
    UPDATE "email_templates_locales"
    SET "event_updated_cta" = CASE
      WHEN "_locale" = 'en' THEN 'View updated details'
      ELSE 'Zobraziť aktualizované detaily'
    END
    WHERE "event_updated_cta" IS NULL;
  `)

  // Now enforce NOT NULL on the required column
  await db.execute(sql`
    ALTER TABLE "email_templates_locales" ALTER COLUMN "event_updated_subject" SET NOT NULL;
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "email_templates_locales" DROP COLUMN IF EXISTS "event_updated_subject";
    ALTER TABLE "email_templates_locales" DROP COLUMN IF EXISTS "event_updated_intro";
    ALTER TABLE "email_templates_locales" DROP COLUMN IF EXISTS "event_updated_cta";
  `)
}
