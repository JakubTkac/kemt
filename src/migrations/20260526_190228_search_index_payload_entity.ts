import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "search_slug_idx";
  ALTER TABLE "search" ADD COLUMN "email" varchar;
  ALTER TABLE "search" ADD COLUMN "phone" varchar;
  ALTER TABLE "search" ADD COLUMN "abbreviation" varchar;
  ALTER TABLE "search" ADD COLUMN "start_date" timestamp(3) with time zone;
  ALTER TABLE "search" ADD COLUMN "end_date" timestamp(3) with time zone;
  ALTER TABLE "search_locales" ADD COLUMN "slug" varchar;
  ALTER TABLE "search_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "search_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "search_rels" ADD COLUMN "contacts_id" integer;
  ALTER TABLE "search_rels" ADD COLUMN "subjects_id" integer;
  ALTER TABLE "search_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_contacts_fk" FOREIGN KEY ("contacts_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_subjects_fk" FOREIGN KEY ("subjects_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "search_rels" ADD CONSTRAINT "search_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "search_email_idx" ON "search" USING btree ("email");
  CREATE INDEX "search_phone_idx" ON "search" USING btree ("phone");
  CREATE INDEX "search_abbreviation_idx" ON "search" USING btree ("abbreviation");
  CREATE INDEX "search_start_date_idx" ON "search" USING btree ("start_date");
  CREATE INDEX "search_slug_idx" ON "search_locales" USING btree ("slug","_locale");
  CREATE INDEX "search_rels_contacts_id_idx" ON "search_rels" USING btree ("contacts_id");
  CREATE INDEX "search_rels_subjects_id_idx" ON "search_rels" USING btree ("subjects_id");
  CREATE INDEX "search_rels_events_id_idx" ON "search_rels" USING btree ("events_id");
  ALTER TABLE "search" DROP COLUMN "slug";
  ALTER TABLE "search" DROP COLUMN "meta_title";
  ALTER TABLE "search" DROP COLUMN "meta_description";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "search_rels" DROP CONSTRAINT "search_rels_contacts_fk";
  
  ALTER TABLE "search_rels" DROP CONSTRAINT "search_rels_subjects_fk";
  
  ALTER TABLE "search_rels" DROP CONSTRAINT "search_rels_events_fk";
  
  DROP INDEX "search_email_idx";
  DROP INDEX "search_phone_idx";
  DROP INDEX "search_abbreviation_idx";
  DROP INDEX "search_start_date_idx";
  DROP INDEX "search_slug_idx";
  DROP INDEX "search_rels_contacts_id_idx";
  DROP INDEX "search_rels_subjects_id_idx";
  DROP INDEX "search_rels_events_id_idx";
  ALTER TABLE "search" ADD COLUMN "slug" varchar;
  ALTER TABLE "search" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "search" ADD COLUMN "meta_description" varchar;
  CREATE INDEX "search_slug_idx" ON "search" USING btree ("slug");
  ALTER TABLE "search" DROP COLUMN "email";
  ALTER TABLE "search" DROP COLUMN "phone";
  ALTER TABLE "search" DROP COLUMN "abbreviation";
  ALTER TABLE "search" DROP COLUMN "start_date";
  ALTER TABLE "search" DROP COLUMN "end_date";
  ALTER TABLE "search_locales" DROP COLUMN "slug";
  ALTER TABLE "search_locales" DROP COLUMN "meta_title";
  ALTER TABLE "search_locales" DROP COLUMN "meta_description";
  ALTER TABLE "search_rels" DROP COLUMN "contacts_id";
  ALTER TABLE "search_rels" DROP COLUMN "subjects_id";
  ALTER TABLE "search_rels" DROP COLUMN "events_id";`)
}
