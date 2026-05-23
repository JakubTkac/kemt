import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

const localizedLinkLabelTables = [
  ['pages_blocks_cta_links', 'pages_blocks_cta_links_locales', false],
  ['pages_blocks_notice_card_cards', 'pages_blocks_notice_card_cards_locales', false],
  ['_pages_v_blocks_cta_links', '_pages_v_blocks_cta_links_locales', false],
  ['_pages_v_blocks_notice_card_cards', '_pages_v_blocks_notice_card_cards_locales', false],
  ['articles_blocks_cta_links', 'articles_blocks_cta_links_locales', false],
  ['articles_blocks_notice_card_cards', 'articles_blocks_notice_card_cards_locales', false],
  ['_articles_v_blocks_cta_links', '_articles_v_blocks_cta_links_locales', false],
  ['_articles_v_blocks_notice_card_cards', '_articles_v_blocks_notice_card_cards_locales', false],
  ['contacts_blocks_cta_links', 'contacts_blocks_cta_links_locales', true],
  ['contacts_blocks_notice_card_cards', 'contacts_blocks_notice_card_cards_locales', false],
  ['subjects_blocks_cta_links', 'subjects_blocks_cta_links_locales', true],
  ['subjects_blocks_notice_card_cards', 'subjects_blocks_notice_card_cards_locales', false],
  ['footer_columns_links', 'footer_columns_links_locales', false],
  ['footer_bottom_links', 'footer_bottom_links_locales', true],
  ['find_more_columns_links', 'find_more_columns_links_locales', true],
] as const

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "header_locales" ADD COLUMN IF NOT EXISTS "study_link_label" varchar;`)
  await db.execute(sql`
    UPDATE "header_locales" AS locale
    SET "study_link_label" = COALESCE(locale."study_link_label", "header"."study_link_label", '')
    FROM "header"
    WHERE locale."_parent_id" = "header"."id";
  `)
  await db.execute(sql`ALTER TABLE "header_locales" ALTER COLUMN "study_link_label" SET NOT NULL;`)
  await db.execute(sql`ALTER TABLE "header" DROP COLUMN IF EXISTS "study_link_label";`)

  for (const [sourceTable, localeTable, required] of localizedLinkLabelTables) {
    await db.execute(sql.raw(`ALTER TABLE "${localeTable}" ADD COLUMN IF NOT EXISTS "link_label" varchar;`))
    await db.execute(sql.raw(`
      UPDATE "${localeTable}" AS locale
      SET "link_label" = COALESCE(locale."link_label", source."link_label"${required ? ", ''" : ''})
      FROM "${sourceTable}" AS source
      WHERE locale."_parent_id" = source."id";
    `))
    if (required) {
      await db.execute(sql.raw(`ALTER TABLE "${localeTable}" ALTER COLUMN "link_label" SET NOT NULL;`))
    }
    await db.execute(sql.raw(`ALTER TABLE "${sourceTable}" DROP COLUMN IF EXISTS "link_label";`))
  }
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`ALTER TABLE "header" ADD COLUMN IF NOT EXISTS "study_link_label" varchar;`)
  await db.execute(sql`
    UPDATE "header" AS source
    SET "study_link_label" = COALESCE(locale."study_link_label", '')
    FROM (
      SELECT DISTINCT ON ("_parent_id") "_parent_id", "study_link_label"
      FROM "header_locales"
      WHERE "study_link_label" IS NOT NULL
      ORDER BY "_parent_id", ("_locale" = 'sk') DESC
    ) AS locale
    WHERE locale."_parent_id" = source."id";
  `)
  await db.execute(sql`ALTER TABLE "header" ALTER COLUMN "study_link_label" SET NOT NULL;`)
  await db.execute(sql`ALTER TABLE "header_locales" DROP COLUMN IF EXISTS "study_link_label";`)

  for (const [sourceTable, localeTable, required] of localizedLinkLabelTables) {
    await db.execute(sql.raw(`ALTER TABLE "${sourceTable}" ADD COLUMN IF NOT EXISTS "link_label" varchar;`))
    await db.execute(sql.raw(`
      UPDATE "${sourceTable}" AS source
      SET "link_label" = COALESCE(locale."link_label"${required ? ", ''" : ''})
      FROM (
        SELECT DISTINCT ON ("_parent_id") "_parent_id", "link_label"
        FROM "${localeTable}"
        WHERE "link_label" IS NOT NULL
        ORDER BY "_parent_id", ("_locale" = 'sk') DESC
      ) AS locale
      WHERE locale."_parent_id" = source."id";
    `))
    if (required) {
      await db.execute(sql.raw(`ALTER TABLE "${sourceTable}" ALTER COLUMN "link_label" SET NOT NULL;`))
    }
    await db.execute(sql.raw(`ALTER TABLE "${localeTable}" DROP COLUMN IF EXISTS "link_label";`))
  }
}
