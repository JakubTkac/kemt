import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // ============================================================
  // PHASE 1: Create new enum types (each wrapped in DO block to be idempotent)
  // ============================================================

  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // _pages_v variants
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // articles variants
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // _articles_v variants
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // contacts variants
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // subjects variants
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_row_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_row_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_row_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_row_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_padding" AS ENUM('none', 'xs', 'sm', 'default', 'md', 'lg', 'xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_row_height" AS ENUM('auto', 'element-xs', 'element-sm', 'element', 'element-md', 'element-lg', 'element-xl'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_vertical_align" AS ENUM('top', 'middle', 'bottom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_horizontal_align" AS ENUM('left', 'center', 'right'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_outline" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_table_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_cell_border_color" AS ENUM('none', 'default', 'primary', 'primaryLight', 'secondary', 'dark'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_cell_border_width" AS ENUM('none', 'thin', 'medium', 'thick', 'extra'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_header_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);

  // ============================================================
  // PHASE 2: Enum recreation patterns (ALTER to text -> DROP old -> CREATE new -> ALTER back)
  // Each table's enum recreation is a separate db.execute()
  // ============================================================

  // pages_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum_pages_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "pages_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "pages_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_pages_blocks_table_rows_cells_background_color";
    ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_pages_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_pages_blocks_table_rows_cells_background_color";
  `);

  // _pages_v_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "_pages_v_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "_pages_v_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum__pages_v_blocks_table_rows_cells_background_color";
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum__pages_v_blocks_table_rows_cells_background_color";
  `);

  // articles_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum_articles_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "articles_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "articles_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_articles_blocks_table_rows_cells_background_color";
    ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_articles_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_articles_blocks_table_rows_cells_background_color";
  `);

  // _articles_v_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "_articles_v_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "_articles_v_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum__articles_v_blocks_table_rows_cells_background_color";
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum__articles_v_blocks_table_rows_cells_background_color";
  `);

  // contacts_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "contacts_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "contacts_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_contacts_blocks_table_rows_cells_background_color";
    ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_contacts_blocks_table_rows_cells_background_color";
  `);

  // subjects_blocks_table_rows_cells background_color enum recreation
  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
    ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  `);
  await db.execute(sql`
    DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color";
  `);
  await db.execute(sql`
    DO $$ BEGIN CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color" AS ENUM('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  `);
  await db.execute(sql`
    UPDATE "subjects_blocks_table_rows_cells" SET "background_color" = 'primary' WHERE "background_color" = 'gold';
    UPDATE "subjects_blocks_table_rows_cells" SET "background_color" = 'none' WHERE "background_color" NOT IN ('none', 'primary', 'primaryLight', 'secondary', 'dark', 'lightGray', 'white', 'red', 'green', 'blue', 'purple', 'pink', 'yellow', 'cyan', 'orange', 'custom');
  `);
  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_subjects_blocks_table_rows_cells_background_color";
    ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_subjects_blocks_table_rows_cells_background_color";
  `);

  // ============================================================
  // PHASE 3: DROP DEFAULT statements (batched by table)
  // ============================================================

  // article_translations_locales DROP DEFAULTs
  await db.execute(sql`
    ALTER TABLE "article_translations_locales" ALTER COLUMN "breadcrumb" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "listing_heading" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "search_placeholder" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "date_published_label" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "date_from_label" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "date_to_label" DROP DEFAULT;
    ALTER TABLE "article_translations_locales" ALTER COLUMN "no_results" DROP DEFAULT;
  `);

  // contact_translations_locales DROP DEFAULTs
  await db.execute(sql`
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "breadcrumb" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "contact_details_heading" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "phone_number_label" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "email_label" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "office_label" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "publications_heading" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "taught_subjects_heading" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "schedule_heading" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "listing_heading" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "search_placeholder" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "uncategorized_label" DROP DEFAULT;
    ALTER TABLE "contact_translations_locales" ALTER COLUMN "no_results" DROP DEFAULT;
  `);

  // subject_translations_locales DROP DEFAULTs (batch 1)
  await db.execute(sql`
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "breadcrumb" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "credits" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "credits_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_winter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_summer" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_both" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree1" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree2" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree3" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_subject" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "further_profile_subject" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "study_programs_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "teaching_info_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "teaching_form_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "study_method_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "language_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "weekly_hours_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_hours_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "teachers_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "schedule_heading" DROP DEFAULT;
  `);

  // subject_translations_locales DROP DEFAULTs (batch 2)
  await db.execute(sql`
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "prerequisites_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "learning_outcomes_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "course_outline_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "completion_conditions_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "recommended_literature_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "notes_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "grade_distribution_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "total_graded_students_label" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "listing_heading" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "search_placeholder" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "no_results" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "program_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "completion_type_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "subject_type_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "obligation_type_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "all_option" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "year_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_winter_short" DROP DEFAULT;
  `);

  // subject_translations_locales DROP DEFAULTs (batch 3)
  await db.execute(sql`
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_summer_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_both_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree1_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree2_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree3_short" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "year1" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "year2" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "year3" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "year4" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_filter" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_p_p" DROP DEFAULT;
    ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_d_p_p" DROP DEFAULT;
  `);

  // ui_translations_locales DROP DEFAULTs (batch 1)
  await db.execute(sql`
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_title" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_message" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_button" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_no_results" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_pages" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_contacts" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_articles" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_subjects" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_email_prefix" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_phone_prefix" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "gallery_show_more" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "gallery_show_less" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "download_label" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "copy_label" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "copied_label" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "pagination_previous" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "pagination_next" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_loading" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_error" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_server_error" DROP DEFAULT;
  `);

  // ui_translations_locales DROP DEFAULTs (batch 2)
  await db.execute(sql`
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_field_required" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_title" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_description" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_preferences" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_decline" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_accept_all" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_save" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_essential_title" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_essential_description" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_analytics_title" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_analytics_description" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_marketing_title" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_marketing_description" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_settings_label" DROP DEFAULT;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "privacy_policy_label" DROP DEFAULT;
  `);

  // website_settings_locales DROP DEFAULT
  await db.execute(sql`
    ALTER TABLE "website_settings_locales" ALTER COLUMN "department_full_name" DROP DEFAULT;
  `);

  // event_translations_locales DROP DEFAULTs
  await db.execute(sql`
    ALTER TABLE "event_translations_locales" ALTER COLUMN "breadcrumb" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "date_label" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "time_label" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "add_to_calendar" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "related_article_heading" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "related_contacts_heading" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "related_subjects_heading" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "notifications_heading" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "notifications_description" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "email_placeholder" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "subscribe_button" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "today_button" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "select_calendars" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "fullscreen_button" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "event_singular" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "event_plural" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "day_names" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "month_names" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "listing_heading" DROP DEFAULT;
    ALTER TABLE "event_translations_locales" ALTER COLUMN "search_placeholder" DROP DEFAULT;
  `);

  await db.execute(sql`
    ALTER TABLE "event_translations_locales" ALTER COLUMN "no_results" DROP DEFAULT;
  `);

  // ============================================================
  // PHASE 4: ADD COLUMN statements (grouped by table)
  // ============================================================

  // pages_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum_pages_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum_pages_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum_pages_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum_pages_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_pages_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // pages_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum_pages_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum_pages_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum_pages_blocks_table_rows_row_padding";
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum_pages_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum_pages_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // pages_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum_pages_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum_pages_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum_pages_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum_pages_blocks_table_table_vertical_align";
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum_pages_blocks_table_table_horizontal_align";
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum_pages_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum_pages_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum_pages_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_pages_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum_pages_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "pages_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);

  // _pages_v_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum__pages_v_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum__pages_v_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum__pages_v_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum__pages_v_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum__pages_v_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // _pages_v_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum__pages_v_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum__pages_v_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum__pages_v_blocks_table_rows_row_padding";
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum__pages_v_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum__pages_v_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // _pages_v_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum__pages_v_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum__pages_v_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum__pages_v_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum__pages_v_blocks_table_table_vertical_align";
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum__pages_v_blocks_table_table_horizontal_align";
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum__pages_v_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum__pages_v_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum__pages_v_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum__pages_v_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum__pages_v_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "_pages_v_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);

  // articles_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum_articles_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum_articles_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum_articles_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum_articles_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_articles_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // articles_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum_articles_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum_articles_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum_articles_blocks_table_rows_row_padding";
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum_articles_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum_articles_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // articles_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum_articles_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum_articles_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum_articles_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum_articles_blocks_table_table_vertical_align";
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum_articles_blocks_table_table_horizontal_align";
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum_articles_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum_articles_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum_articles_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_articles_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum_articles_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "articles_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);

  // _articles_v_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum__articles_v_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum__articles_v_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum__articles_v_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum__articles_v_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum__articles_v_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // _articles_v_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum__articles_v_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum__articles_v_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum__articles_v_blocks_table_rows_row_padding";
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum__articles_v_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum__articles_v_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // _articles_v_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum__articles_v_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum__articles_v_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum__articles_v_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum__articles_v_blocks_table_table_vertical_align";
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum__articles_v_blocks_table_table_horizontal_align";
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum__articles_v_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum__articles_v_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum__articles_v_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum__articles_v_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum__articles_v_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "_articles_v_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);

  // contacts_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum_contacts_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum_contacts_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum_contacts_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum_contacts_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_contacts_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // contacts_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum_contacts_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum_contacts_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum_contacts_blocks_table_rows_row_padding";
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum_contacts_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum_contacts_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // contacts_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum_contacts_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum_contacts_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum_contacts_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum_contacts_blocks_table_table_vertical_align";
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum_contacts_blocks_table_table_horizontal_align";
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum_contacts_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum_contacts_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum_contacts_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_contacts_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum_contacts_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "contacts_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);

  // subjects_blocks_table_rows_cells ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "vertical_align" "enum_subjects_blocks_table_rows_cells_vertical_align";
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "horizontal_align" "enum_subjects_blocks_table_rows_cells_horizontal_align";
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_padding" "enum_subjects_blocks_table_rows_cells_cell_padding";
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline" "enum_subjects_blocks_table_rows_cells_cell_outline" DEFAULT 'none';
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_subjects_blocks_table_rows_cells_cell_border_width" DEFAULT 'medium';
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_top" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_bottom" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_left" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows_cells" ADD COLUMN IF NOT EXISTS "cell_outline_border_right" boolean DEFAULT true;
  `);

  // subjects_blocks_table_rows ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "is_section_header" boolean DEFAULT false;
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_background_color" "enum_subjects_blocks_table_rows_row_background_color" DEFAULT 'none';
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_outline" "enum_subjects_blocks_table_rows_row_outline" DEFAULT 'none';
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "custom_background_color" varchar;
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_padding" "enum_subjects_blocks_table_rows_row_padding";
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_height" "enum_subjects_blocks_table_rows_row_height" DEFAULT 'auto';
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_width" "enum_subjects_blocks_table_rows_row_border_width" DEFAULT 'medium';
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_top" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_bottom" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_left" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table_rows" ADD COLUMN IF NOT EXISTS "row_border_right" boolean DEFAULT true;
  `);

  // subjects_blocks_table ADD COLUMNs
  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_background_color" "enum_subjects_blocks_table_table_background_color" DEFAULT 'none';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_padding" "enum_subjects_blocks_table_table_padding" DEFAULT 'default';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_row_height" "enum_subjects_blocks_table_table_row_height" DEFAULT 'auto';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_vertical_align" "enum_subjects_blocks_table_table_vertical_align";
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_horizontal_align" "enum_subjects_blocks_table_table_horizontal_align";
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_custom_background_color" varchar;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_outline" "enum_subjects_blocks_table_table_outline" DEFAULT 'default';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_width" "enum_subjects_blocks_table_table_border_width" DEFAULT 'thin';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_top" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_bottom" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_left" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "table_border_right" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_color" "enum_subjects_blocks_table_cell_border_color" DEFAULT 'default';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_width" "enum_subjects_blocks_table_cell_border_width" DEFAULT 'none';
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_top" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_bottom" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_left" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "cell_border_right" boolean DEFAULT true;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "column_widths" varchar;
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "header_background_color" "enum_subjects_blocks_table_header_background_color" DEFAULT 'primary';
  `);

  await db.execute(sql`
    ALTER TABLE "subjects_blocks_table" ADD COLUMN IF NOT EXISTS "header_custom_background_color" varchar;
  `);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum_pages_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_pages_blocks_table_rows_cells_background_color";
  ALTER TABLE "pages_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_pages_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_pages_blocks_table_rows_cells_background_color";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum__pages_v_blocks_table_rows_cells_background_color";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum__pages_v_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum__pages_v_blocks_table_rows_cells_background_color";
  ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum_articles_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_articles_blocks_table_rows_cells_background_color";
  ALTER TABLE "articles_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_articles_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_articles_blocks_table_rows_cells_background_color";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum__articles_v_blocks_table_rows_cells_background_color";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum__articles_v_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum__articles_v_blocks_table_rows_cells_background_color";
  ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_contacts_blocks_table_rows_cells_background_color";
  ALTER TABLE "contacts_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_contacts_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_contacts_blocks_table_rows_cells_background_color";
  ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE text;
  ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color";
  CREATE TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color" AS ENUM('none', 'gold', 'lightGold', 'lightGray', 'white', 'custom');
  ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DEFAULT 'none'::"public"."enum_subjects_blocks_table_rows_cells_background_color";
  ALTER TABLE "subjects_blocks_table_rows_cells" ALTER COLUMN "background_color" SET DATA TYPE "public"."enum_subjects_blocks_table_rows_cells_background_color" USING "background_color"::"public"."enum_subjects_blocks_table_rows_cells_background_color";
  ALTER TABLE "article_translations_locales" ALTER COLUMN "breadcrumb" SET DEFAULT 'Články';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "listing_heading" SET DEFAULT 'Články';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "search_placeholder" SET DEFAULT 'Hľadať články';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "date_published_label" SET DEFAULT 'Dátum publikovania';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "date_from_label" SET DEFAULT 'od';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "date_to_label" SET DEFAULT 'do';
  ALTER TABLE "article_translations_locales" ALTER COLUMN "no_results" SET DEFAULT 'Žiadne články.';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "breadcrumb" SET DEFAULT 'Kontakty';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "contact_details_heading" SET DEFAULT 'Kontaktné údaje';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "phone_number_label" SET DEFAULT 'Telefónne číslo';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "email_label" SET DEFAULT 'E-mail';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "office_label" SET DEFAULT 'Kancelária';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "publications_heading" SET DEFAULT 'Publikácie';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "taught_subjects_heading" SET DEFAULT 'Vyučované predmety';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "schedule_heading" SET DEFAULT 'Rozvrh';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "listing_heading" SET DEFAULT 'Kontakty';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "search_placeholder" SET DEFAULT 'Hľadať kontakt...';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "uncategorized_label" SET DEFAULT 'Nezaradené';
  ALTER TABLE "contact_translations_locales" ALTER COLUMN "no_results" SET DEFAULT 'Žiadne kontakty.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "breadcrumb" SET DEFAULT 'Predmety';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "credits" SET DEFAULT 'kreditov';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "credits_short" SET DEFAULT 'kr.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_winter" SET DEFAULT 'Zimný semester';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_summer" SET DEFAULT 'Letný semester';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_both" SET DEFAULT 'Zimný + Letný semester';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree1" SET DEFAULT '1. stupeň (Bc.)';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree2" SET DEFAULT '2. stupeň (Ing.)';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree3" SET DEFAULT '3. stupeň (PhD.)';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_subject" SET DEFAULT 'Profilový predmet';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "further_profile_subject" SET DEFAULT 'Ďalší profilový predmet';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "study_programs_heading" SET DEFAULT 'Študijné programy';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "teaching_info_heading" SET DEFAULT 'Informácie o výučbe';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "teaching_form_label" SET DEFAULT 'Forma výučby';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "study_method_label" SET DEFAULT 'Metóda štúdia';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "language_label" SET DEFAULT 'Jazyk';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "weekly_hours_label" SET DEFAULT 'Hodiny za týždeň (denná)';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_hours_label" SET DEFAULT 'Hodiny za semester (externá)';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "teachers_heading" SET DEFAULT 'Vyučujúci';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "schedule_heading" SET DEFAULT 'Rozvrh';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "prerequisites_heading" SET DEFAULT 'Podmieňujúce predmety';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "learning_outcomes_heading" SET DEFAULT 'Výsledky vzdelávania';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "course_outline_heading" SET DEFAULT 'Stručná osnova predmetu';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "completion_conditions_heading" SET DEFAULT 'Podmienky na absolvovanie';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "recommended_literature_heading" SET DEFAULT 'Odporúčaná literatúra';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "notes_heading" SET DEFAULT 'Poznámky';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "grade_distribution_heading" SET DEFAULT 'Hodnotenie';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "total_graded_students_label" SET DEFAULT 'Celkový počet hodnotených študentov';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "listing_heading" SET DEFAULT 'Predmety';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "search_placeholder" SET DEFAULT 'Hľadať podľa názvu alebo kódu';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "no_results" SET DEFAULT 'Žiadne predmety.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "program_filter" SET DEFAULT 'Študijný program';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "completion_type_filter" SET DEFAULT 'Typ ukončenia';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "subject_type_filter" SET DEFAULT 'Typ predmetu';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "obligation_type_filter" SET DEFAULT 'Typ povinnosti';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "all_option" SET DEFAULT 'Všetky';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_filter" SET DEFAULT 'Semester';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree_filter" SET DEFAULT 'Stupeň';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "year_filter" SET DEFAULT 'Ročník';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_winter_short" SET DEFAULT 'Zimný';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_summer_short" SET DEFAULT 'Letný';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "semester_both_short" SET DEFAULT 'Oba';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree1_short" SET DEFAULT 'Bc.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree2_short" SET DEFAULT 'Ing.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "degree3_short" SET DEFAULT 'PhD.';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "year1" SET DEFAULT '1. ročník';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "year2" SET DEFAULT '2. ročník';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "year3" SET DEFAULT '3. ročník';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "year4" SET DEFAULT '4. ročník';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_filter" SET DEFAULT 'Profilový predmet';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_p_p" SET DEFAULT 'Profilový';
  ALTER TABLE "subject_translations_locales" ALTER COLUMN "profile_d_p_p" SET DEFAULT 'Ďalší prof.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_title" SET DEFAULT 'Niečo chýba.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_message" SET DEFAULT 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_button" SET DEFAULT 'Domov';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_no_results" SET DEFAULT 'Žiadne výsledky.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_pages" SET DEFAULT 'Stránky';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_contacts" SET DEFAULT 'Kontakt';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_articles" SET DEFAULT 'Články';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_group_subjects" SET DEFAULT 'Predmety';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_email_prefix" SET DEFAULT 'Email: ';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "search_phone_prefix" SET DEFAULT 'Tel.č.: ';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "gallery_show_more" SET DEFAULT 'Zobraziť viac';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "gallery_show_less" SET DEFAULT 'Zobraziť menej';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "download_label" SET DEFAULT 'Stiahnuť';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "copy_label" SET DEFAULT 'Kopírovať';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "copied_label" SET DEFAULT 'Skopírované!';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "pagination_previous" SET DEFAULT 'Predchádzajúca';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "pagination_next" SET DEFAULT 'Nasledujúca';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_loading" SET DEFAULT 'Načítava sa, čakajte prosím...';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_error" SET DEFAULT 'Niečo sa pokazilo.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_server_error" SET DEFAULT 'Interná chyba servera';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "form_field_required" SET DEFAULT 'Toto pole je povinné';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_title" SET DEFAULT 'Táto webová stránka používa cookies';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_description" SET DEFAULT 'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_preferences" SET DEFAULT 'Nastavenia cookies';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_decline" SET DEFAULT 'Odmietnuť';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_accept_all" SET DEFAULT 'Prijať všetky cookies';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_save" SET DEFAULT 'Uložiť nastavenia cookies';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_essential_title" SET DEFAULT 'Nevyhnutné';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_essential_description" SET DEFAULT 'Nevyhnutné cookies umožňujú základné funkcie a sú potrebné na správne fungovanie webovej stránky. Webová stránka bez týchto cookies nemôže správne fungovať.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_analytics_title" SET DEFAULT 'Analytické';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_analytics_description" SET DEFAULT 'Analytické cookies sa používajú na sledovanie návštevníkov na rôznych webových stránkach. Tieto cookies využívajú tretie strany alebo vydavatelia na zobrazovanie personalizovaných reklám.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_marketing_title" SET DEFAULT 'Marketingové';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_marketing_description" SET DEFAULT 'Marketingové cookies sa používajú a zdieľajú s tretími stranami na analytické a marketingové účely.';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "cookie_settings_label" SET DEFAULT 'Nastavenia cookies';
  ALTER TABLE "ui_translations_locales" ALTER COLUMN "privacy_policy_label" SET DEFAULT 'Podmienky ochrany súkromia';
  ALTER TABLE "website_settings_locales" ALTER COLUMN "department_full_name" SET DEFAULT 'Katedra počítačových sietí';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "breadcrumb" SET DEFAULT 'Udalosti';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "date_label" SET DEFAULT 'Dátum';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "time_label" SET DEFAULT 'Čas';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "add_to_calendar" SET DEFAULT 'Pridať do kalendára';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "related_article_heading" SET DEFAULT 'Súvisiaci článok';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "related_contacts_heading" SET DEFAULT 'Súvisiace kontakty';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "related_subjects_heading" SET DEFAULT 'Súvisiace predmety';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "notifications_heading" SET DEFAULT 'Notifikácie';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "notifications_description" SET DEFAULT 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "email_placeholder" SET DEFAULT 'Zadajte e-mail';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "subscribe_button" SET DEFAULT 'Odoberať udalosť';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "today_button" SET DEFAULT 'Dnes';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "select_calendars" SET DEFAULT 'Vyberte kalendáre';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "fullscreen_button" SET DEFAULT 'Kalendár na celú obrazovku';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "event_singular" SET DEFAULT 'udalosť';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "event_plural" SET DEFAULT 'udalosti';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "day_names" SET DEFAULT 'ne,po,ut,st,št,pi,so';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "month_names" SET DEFAULT 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "listing_heading" SET DEFAULT 'Detailný kalendár udalostí';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "search_placeholder" SET DEFAULT 'Hľadať udalosti...';
  ALTER TABLE "event_translations_locales" ALTER COLUMN "no_results" SET DEFAULT 'Žiadne udalosti.';
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "pages_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "pages_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "pages_blocks_table" DROP COLUMN "header_custom_background_color";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "_pages_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "_pages_v_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "_pages_v_blocks_table" DROP COLUMN "header_custom_background_color";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "articles_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "articles_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "articles_blocks_table" DROP COLUMN "header_custom_background_color";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "_articles_v_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "_articles_v_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "_articles_v_blocks_table" DROP COLUMN "header_custom_background_color";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "contacts_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "contacts_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "contacts_blocks_table" DROP COLUMN "header_custom_background_color";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "vertical_align";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "horizontal_align";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_padding";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_outline";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_border_width";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_top";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_bottom";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_left";
  ALTER TABLE "subjects_blocks_table_rows_cells" DROP COLUMN "cell_outline_border_right";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "is_section_header";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_background_color";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_outline";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "custom_background_color";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_padding";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_height";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_border_width";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_border_top";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_border_bottom";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_border_left";
  ALTER TABLE "subjects_blocks_table_rows" DROP COLUMN "row_border_right";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_background_color";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_padding";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_row_height";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_vertical_align";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_horizontal_align";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_custom_background_color";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_outline";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_border_width";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_border_top";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_border_bottom";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_border_left";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "table_border_right";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_color";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_width";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_top";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_bottom";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_left";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "cell_border_right";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "column_widths";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "header_background_color";
  ALTER TABLE "subjects_blocks_table" DROP COLUMN "header_custom_background_color";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum_pages_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum_pages_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum_pages_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum_pages_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum_pages_blocks_table_rows_row_height";
  DROP TYPE "public"."enum_pages_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum_pages_blocks_table_table_background_color";
  DROP TYPE "public"."enum_pages_blocks_table_table_padding";
  DROP TYPE "public"."enum_pages_blocks_table_table_row_height";
  DROP TYPE "public"."enum_pages_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum_pages_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum_pages_blocks_table_table_outline";
  DROP TYPE "public"."enum_pages_blocks_table_table_border_width";
  DROP TYPE "public"."enum_pages_blocks_table_cell_border_color";
  DROP TYPE "public"."enum_pages_blocks_table_cell_border_width";
  DROP TYPE "public"."enum_pages_blocks_table_header_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_row_height";
  DROP TYPE "public"."enum__pages_v_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_padding";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_row_height";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_outline";
  DROP TYPE "public"."enum__pages_v_blocks_table_table_border_width";
  DROP TYPE "public"."enum__pages_v_blocks_table_cell_border_color";
  DROP TYPE "public"."enum__pages_v_blocks_table_cell_border_width";
  DROP TYPE "public"."enum__pages_v_blocks_table_header_background_color";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum_articles_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum_articles_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum_articles_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum_articles_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum_articles_blocks_table_rows_row_height";
  DROP TYPE "public"."enum_articles_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum_articles_blocks_table_table_background_color";
  DROP TYPE "public"."enum_articles_blocks_table_table_padding";
  DROP TYPE "public"."enum_articles_blocks_table_table_row_height";
  DROP TYPE "public"."enum_articles_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum_articles_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum_articles_blocks_table_table_outline";
  DROP TYPE "public"."enum_articles_blocks_table_table_border_width";
  DROP TYPE "public"."enum_articles_blocks_table_cell_border_color";
  DROP TYPE "public"."enum_articles_blocks_table_cell_border_width";
  DROP TYPE "public"."enum_articles_blocks_table_header_background_color";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_row_height";
  DROP TYPE "public"."enum__articles_v_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_background_color";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_padding";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_row_height";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_outline";
  DROP TYPE "public"."enum__articles_v_blocks_table_table_border_width";
  DROP TYPE "public"."enum__articles_v_blocks_table_cell_border_color";
  DROP TYPE "public"."enum__articles_v_blocks_table_cell_border_width";
  DROP TYPE "public"."enum__articles_v_blocks_table_header_background_color";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_row_height";
  DROP TYPE "public"."enum_contacts_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum_contacts_blocks_table_table_background_color";
  DROP TYPE "public"."enum_contacts_blocks_table_table_padding";
  DROP TYPE "public"."enum_contacts_blocks_table_table_row_height";
  DROP TYPE "public"."enum_contacts_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum_contacts_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum_contacts_blocks_table_table_outline";
  DROP TYPE "public"."enum_contacts_blocks_table_table_border_width";
  DROP TYPE "public"."enum_contacts_blocks_table_cell_border_color";
  DROP TYPE "public"."enum_contacts_blocks_table_cell_border_width";
  DROP TYPE "public"."enum_contacts_blocks_table_header_background_color";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_vertical_align";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_horizontal_align";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_padding";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_outline";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_cells_cell_border_width";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_row_background_color";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_row_outline";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_row_padding";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_row_height";
  DROP TYPE "public"."enum_subjects_blocks_table_rows_row_border_width";
  DROP TYPE "public"."enum_subjects_blocks_table_table_background_color";
  DROP TYPE "public"."enum_subjects_blocks_table_table_padding";
  DROP TYPE "public"."enum_subjects_blocks_table_table_row_height";
  DROP TYPE "public"."enum_subjects_blocks_table_table_vertical_align";
  DROP TYPE "public"."enum_subjects_blocks_table_table_horizontal_align";
  DROP TYPE "public"."enum_subjects_blocks_table_table_outline";
  DROP TYPE "public"."enum_subjects_blocks_table_table_border_width";
  DROP TYPE "public"."enum_subjects_blocks_table_cell_border_color";
  DROP TYPE "public"."enum_subjects_blocks_table_cell_border_width";
  DROP TYPE "public"."enum_subjects_blocks_table_header_background_color";`)
}
