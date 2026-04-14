import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Create hero width enums (use DO block to skip if already created from partial run)
  await db.execute(sql.raw(`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_pages_blocks_hero_width" AS ENUM('full', 'contained');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;
  `))
  await db.execute(sql.raw(`
    DO $$ BEGIN
      CREATE TYPE "public"."enum__pages_v_blocks_hero_width" AS ENUM('full', 'contained');
    EXCEPTION WHEN duplicate_object THEN NULL;
    END $$;
  `))

  // For each file_link table: cast to text, update invalid values, drop old enum, create new, cast back
  const fileLinkTables = [
    { table: 'pages_blocks_file_link', enumName: 'enum_pages_blocks_file_link_icon_color' },
    { table: '_pages_v_blocks_file_link', enumName: 'enum__pages_v_blocks_file_link_icon_color' },
    { table: 'articles_blocks_file_link', enumName: 'enum_articles_blocks_file_link_icon_color' },
    { table: '_articles_v_blocks_file_link', enumName: 'enum__articles_v_blocks_file_link_icon_color' },
    { table: 'contacts_blocks_file_link', enumName: 'enum_contacts_blocks_file_link_icon_color' },
    { table: 'subjects_blocks_file_link', enumName: 'enum_subjects_blocks_file_link_icon_color' },
  ]

  for (const { table, enumName } of fileLinkTables) {
    await db.execute(sql.raw(`
      ALTER TABLE "${table}" ALTER COLUMN "icon_color" SET DATA TYPE text;
      ALTER TABLE "${table}" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::text;
      UPDATE "${table}" SET "icon_color" = 'dark' WHERE "icon_color" NOT IN ('dark', 'primary');
      DROP TYPE "public"."${enumName}";
      CREATE TYPE "public"."${enumName}" AS ENUM('dark', 'primary');
      ALTER TABLE "${table}" ALTER COLUMN "icon_color" SET DEFAULT 'dark'::"public"."${enumName}";
      ALTER TABLE "${table}" ALTER COLUMN "icon_color" SET DATA TYPE "public"."${enumName}" USING "icon_color"::"public"."${enumName}";
    `))
  }

  // Add hero width columns (use IF NOT EXISTS for partial run safety)
  await db.execute(sql.raw(`
    ALTER TABLE "pages_blocks_hero" ADD COLUMN IF NOT EXISTS "width" "enum_pages_blocks_hero_width" DEFAULT 'full';
    ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN IF NOT EXISTS "width" "enum__pages_v_blocks_hero_width" DEFAULT 'full';
  `))
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum_pages_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum__pages_v_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum_articles_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum__articles_v_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum_contacts_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'primaryLight';`)
  await db.execute(sql`ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'secondary';`)
  await db.execute(sql`ALTER TYPE "public"."enum_subjects_blocks_file_link_icon_color" ADD VALUE 'outline';`)
  await db.execute(sql`
    ALTER TABLE "pages_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "_pages_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "articles_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "_articles_v_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "contacts_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "subjects_blocks_file_link" ALTER COLUMN "icon_color" SET DEFAULT 'primary';
    ALTER TABLE "pages_blocks_hero" DROP COLUMN "width";
    ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "width";
  `)
  await db.execute(sql`DROP TYPE "public"."enum_pages_blocks_hero_width";`)
  await db.execute(sql`DROP TYPE "public"."enum__pages_v_blocks_hero_width";`)
}
