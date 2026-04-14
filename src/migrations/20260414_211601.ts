import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Create new enum types separately
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_timeline_items_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))

  // Convert image_min_width from enum to numeric (cast via text first)
  const imageTextTables = [
    'pages_blocks_image_text',
    '_pages_v_blocks_image_text',
    'articles_blocks_image_text',
    '_articles_v_blocks_image_text',
  ]

  for (const table of imageTextTables) {
    await db.execute(sql.raw(`
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DEFAULT NULL;
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DATA TYPE numeric USING "image_min_width"::text::numeric;
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DEFAULT 25;
    `))
  }

  // Add new columns
  await db.execute(sql`
    ALTER TABLE "pages_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_width" numeric;
    ALTER TABLE "pages_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_height" numeric;
    ALTER TABLE "pages_blocks_timeline_items" ADD COLUMN IF NOT EXISTS "dot_style" "enum_pages_blocks_timeline_items_dot_style" DEFAULT 'dark';
    ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_width" numeric;
    ALTER TABLE "_pages_v_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_height" numeric;
    ALTER TABLE "_pages_v_blocks_timeline_items" ADD COLUMN IF NOT EXISTS "dot_style" "enum__pages_v_blocks_timeline_items_dot_style" DEFAULT 'dark';
    ALTER TABLE "articles_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_width" numeric;
    ALTER TABLE "articles_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_height" numeric;
    ALTER TABLE "articles_blocks_timeline_items" ADD COLUMN IF NOT EXISTS "dot_style" "enum_articles_blocks_timeline_items_dot_style" DEFAULT 'dark';
    ALTER TABLE "_articles_v_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_width" numeric;
    ALTER TABLE "_articles_v_blocks_image_text" ADD COLUMN IF NOT EXISTS "image_height" numeric;
    ALTER TABLE "_articles_v_blocks_timeline_items" ADD COLUMN IF NOT EXISTS "dot_style" "enum__articles_v_blocks_timeline_items_dot_style" DEFAULT 'dark';
  `)

  // Drop old columns and types
  await db.execute(sql.raw(`
    ALTER TABLE "pages_blocks_image_text" DROP COLUMN IF EXISTS "image_size";
    ALTER TABLE "pages_blocks_timeline" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN IF EXISTS "image_size";
    ALTER TABLE "_pages_v_blocks_timeline" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "articles_blocks_image_text" DROP COLUMN IF EXISTS "image_size";
    ALTER TABLE "articles_blocks_timeline" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN IF EXISTS "image_size";
    ALTER TABLE "_articles_v_blocks_timeline" DROP COLUMN IF EXISTS "dot_style";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_image_text_image_min_width";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_image_text_image_size";
    DROP TYPE IF EXISTS "public"."enum_pages_blocks_timeline_dot_style";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_image_text_image_min_width";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_image_text_image_size";
    DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_timeline_dot_style";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_image_text_image_min_width";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_image_text_image_size";
    DROP TYPE IF EXISTS "public"."enum_articles_blocks_timeline_dot_style";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_image_text_image_min_width";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_image_text_image_size";
    DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_timeline_dot_style";
  `))
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  // Recreate old enum types
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_image_text_image_min_width" AS ENUM('25', '33', '40', '50'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_image_text_image_size" AS ENUM('auto', '64', '96', '128', '180', '240', '320'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))
  await db.execute(sql.raw(`DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_timeline_dot_style" AS ENUM('dark', 'primary', 'secondary', 'outline', 'outlinePrimary'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;`))

  // Convert image_min_width back from numeric to enum
  const imageTextTables = [
    { table: 'pages_blocks_image_text', enumName: 'enum_pages_blocks_image_text_image_min_width' },
    { table: '_pages_v_blocks_image_text', enumName: 'enum__pages_v_blocks_image_text_image_min_width' },
    { table: 'articles_blocks_image_text', enumName: 'enum_articles_blocks_image_text_image_min_width' },
    { table: '_articles_v_blocks_image_text', enumName: 'enum__articles_v_blocks_image_text_image_min_width' },
  ]

  for (const { table, enumName } of imageTextTables) {
    await db.execute(sql.raw(`
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DEFAULT NULL;
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DATA TYPE text USING "image_min_width"::integer::text;
      UPDATE "${table}" SET "image_min_width" = '25' WHERE "image_min_width" NOT IN ('25', '33', '40', '50');
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DATA TYPE "public"."${enumName}" USING "image_min_width"::"public"."${enumName}";
      ALTER TABLE "${table}" ALTER COLUMN "image_min_width" SET DEFAULT '25'::"public"."${enumName}";
    `))
  }

  // Re-add old columns
  const imageSizeTables = [
    { table: 'pages_blocks_image_text', enumName: 'enum_pages_blocks_image_text_image_size' },
    { table: '_pages_v_blocks_image_text', enumName: 'enum__pages_v_blocks_image_text_image_size' },
    { table: 'articles_blocks_image_text', enumName: 'enum_articles_blocks_image_text_image_size' },
    { table: '_articles_v_blocks_image_text', enumName: 'enum__articles_v_blocks_image_text_image_size' },
  ]

  for (const { table, enumName } of imageSizeTables) {
    await db.execute(sql.raw(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "image_size" "public"."${enumName}" DEFAULT 'auto';`))
  }

  const timelineDotTables = [
    { table: 'pages_blocks_timeline', enumName: 'enum_pages_blocks_timeline_dot_style' },
    { table: '_pages_v_blocks_timeline', enumName: 'enum__pages_v_blocks_timeline_dot_style' },
    { table: 'articles_blocks_timeline', enumName: 'enum_articles_blocks_timeline_dot_style' },
    { table: '_articles_v_blocks_timeline', enumName: 'enum__articles_v_blocks_timeline_dot_style' },
  ]

  for (const { table, enumName } of timelineDotTables) {
    await db.execute(sql.raw(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "dot_style" "public"."${enumName}" DEFAULT 'dark';`))
  }

  // Drop new columns
  await db.execute(sql.raw(`
    ALTER TABLE "pages_blocks_image_text" DROP COLUMN IF EXISTS "image_width";
    ALTER TABLE "pages_blocks_image_text" DROP COLUMN IF EXISTS "image_height";
    ALTER TABLE "pages_blocks_timeline_items" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN IF EXISTS "image_width";
    ALTER TABLE "_pages_v_blocks_image_text" DROP COLUMN IF EXISTS "image_height";
    ALTER TABLE "_pages_v_blocks_timeline_items" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "articles_blocks_image_text" DROP COLUMN IF EXISTS "image_width";
    ALTER TABLE "articles_blocks_image_text" DROP COLUMN IF EXISTS "image_height";
    ALTER TABLE "articles_blocks_timeline_items" DROP COLUMN IF EXISTS "dot_style";
    ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN IF EXISTS "image_width";
    ALTER TABLE "_articles_v_blocks_image_text" DROP COLUMN IF EXISTS "image_height";
    ALTER TABLE "_articles_v_blocks_timeline_items" DROP COLUMN IF EXISTS "dot_style";
  `))

  // Drop new enum types
  await db.execute(sql.raw(`DROP TYPE IF EXISTS "public"."enum_pages_blocks_timeline_items_dot_style";`))
  await db.execute(sql.raw(`DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_timeline_items_dot_style";`))
  await db.execute(sql.raw(`DROP TYPE IF EXISTS "public"."enum_articles_blocks_timeline_items_dot_style";`))
  await db.execute(sql.raw(`DROP TYPE IF EXISTS "public"."enum__articles_v_blocks_timeline_items_dot_style";`))
}
