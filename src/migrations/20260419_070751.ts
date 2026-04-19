import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;
  ALTER TABLE "articles_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;
  ALTER TABLE "_articles_v_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;
  ALTER TABLE "contacts_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;
  ALTER TABLE "subjects_blocks_map" ADD COLUMN "defer_load" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_map" DROP COLUMN "defer_load";
  ALTER TABLE "_pages_v_blocks_map" DROP COLUMN "defer_load";
  ALTER TABLE "articles_blocks_map" DROP COLUMN "defer_load";
  ALTER TABLE "_articles_v_blocks_map" DROP COLUMN "defer_load";
  ALTER TABLE "contacts_blocks_map" DROP COLUMN "defer_load";
  ALTER TABLE "subjects_blocks_map" DROP COLUMN "defer_load";`)
}
