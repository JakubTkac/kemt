import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Fix CTA description column type.
 * The rename migration (20260412_122858) renamed rich_text -> description
 * but didn't change the column type from jsonb to varchar.
 * On dev, db.push auto-corrected this. On production, the column stayed jsonb.
 * This migration fixes it by converting jsonb -> varchar.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_cta_locales" ALTER COLUMN "description" TYPE varchar USING "description"::text;
    ALTER TABLE "_pages_v_blocks_cta_locales" ALTER COLUMN "description" TYPE varchar USING "description"::text;
    ALTER TABLE "articles_blocks_cta_locales" ALTER COLUMN "description" TYPE varchar USING "description"::text;
    ALTER TABLE "_articles_v_blocks_cta_locales" ALTER COLUMN "description" TYPE varchar USING "description"::text;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_cta_locales" ALTER COLUMN "description" TYPE jsonb USING "description"::jsonb;
    ALTER TABLE "_pages_v_blocks_cta_locales" ALTER COLUMN "description" TYPE jsonb USING "description"::jsonb;
    ALTER TABLE "articles_blocks_cta_locales" ALTER COLUMN "description" TYPE jsonb USING "description"::jsonb;
    ALTER TABLE "_articles_v_blocks_cta_locales" ALTER COLUMN "description" TYPE jsonb USING "description"::jsonb;
  `)
}
