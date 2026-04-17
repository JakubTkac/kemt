import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "newsletter_subscriptions" ADD COLUMN "subscription_key" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_resent" varchar;
  ALTER TABLE "ui_translations_locales" ADD COLUMN "newsletter_already_subscribed" varchar;
  CREATE UNIQUE INDEX "newsletter_subscriptions_subscription_key_idx" ON "newsletter_subscriptions" USING btree ("subscription_key");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "newsletter_subscriptions_subscription_key_idx";
  ALTER TABLE "newsletter_subscriptions" DROP COLUMN "subscription_key";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_resent";
  ALTER TABLE "ui_translations_locales" DROP COLUMN "newsletter_already_subscribed";`)
}
