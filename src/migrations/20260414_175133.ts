import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum_pages_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_articles_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_latest_articles_button_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_quick_links_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum__pages_v_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_articles_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum_articles_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_articles_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_feature_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_feature_card_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__articles_v_blocks_testimonial_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_testimonial_columns" AS ENUM('1', '2');
  CREATE TYPE "public"."enum__articles_v_blocks_link_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum__articles_v_blocks_icon_card_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_contacts_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TYPE "public"."enum_subjects_blocks_collapsible_style" AS ENUM('dark', 'primary', 'primaryLight', 'secondary', 'outline');
  CREATE TABLE "pages_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "articles_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_articles_v_blocks_event_list_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_latest_articles" ADD COLUMN "card_style" "enum_pages_blocks_latest_articles_card_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_latest_articles" ADD COLUMN "button_style" "enum_pages_blocks_latest_articles_button_style" DEFAULT 'outline';
  ALTER TABLE "pages_blocks_quick_links" ADD COLUMN "style" "enum_pages_blocks_quick_links_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_collapsible" ADD COLUMN "style" "enum_pages_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "pages_blocks_feature_card" ADD COLUMN "style" "enum_pages_blocks_feature_card_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_feature_card" ADD COLUMN "image_position" "enum_pages_blocks_feature_card_image_position" DEFAULT 'left';
  ALTER TABLE "pages_blocks_testimonial" ADD COLUMN "style" "enum_pages_blocks_testimonial_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_testimonial" ADD COLUMN "columns" "enum_pages_blocks_testimonial_columns" DEFAULT '1';
  ALTER TABLE "pages_blocks_link_card" ADD COLUMN "style" "enum_pages_blocks_link_card_style" DEFAULT 'secondary';
  ALTER TABLE "pages_blocks_icon_card" ADD COLUMN "style" "enum_pages_blocks_icon_card_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD COLUMN "card_style" "enum__pages_v_blocks_latest_articles_card_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_latest_articles" ADD COLUMN "button_style" "enum__pages_v_blocks_latest_articles_button_style" DEFAULT 'outline';
  ALTER TABLE "_pages_v_blocks_quick_links" ADD COLUMN "style" "enum__pages_v_blocks_quick_links_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_collapsible" ADD COLUMN "style" "enum__pages_v_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "_pages_v_blocks_feature_card" ADD COLUMN "style" "enum__pages_v_blocks_feature_card_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_feature_card" ADD COLUMN "image_position" "enum__pages_v_blocks_feature_card_image_position" DEFAULT 'left';
  ALTER TABLE "_pages_v_blocks_testimonial" ADD COLUMN "style" "enum__pages_v_blocks_testimonial_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_testimonial" ADD COLUMN "columns" "enum__pages_v_blocks_testimonial_columns" DEFAULT '1';
  ALTER TABLE "_pages_v_blocks_link_card" ADD COLUMN "style" "enum__pages_v_blocks_link_card_style" DEFAULT 'secondary';
  ALTER TABLE "_pages_v_blocks_icon_card" ADD COLUMN "style" "enum__pages_v_blocks_icon_card_style" DEFAULT 'secondary';
  ALTER TABLE "articles_blocks_collapsible" ADD COLUMN "style" "enum_articles_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "articles_blocks_feature_card" ADD COLUMN "style" "enum_articles_blocks_feature_card_style" DEFAULT 'secondary';
  ALTER TABLE "articles_blocks_feature_card" ADD COLUMN "image_position" "enum_articles_blocks_feature_card_image_position" DEFAULT 'left';
  ALTER TABLE "articles_blocks_testimonial" ADD COLUMN "style" "enum_articles_blocks_testimonial_style" DEFAULT 'secondary';
  ALTER TABLE "articles_blocks_testimonial" ADD COLUMN "columns" "enum_articles_blocks_testimonial_columns" DEFAULT '1';
  ALTER TABLE "articles_blocks_link_card" ADD COLUMN "style" "enum_articles_blocks_link_card_style" DEFAULT 'secondary';
  ALTER TABLE "articles_blocks_icon_card" ADD COLUMN "style" "enum_articles_blocks_icon_card_style" DEFAULT 'secondary';
  ALTER TABLE "_articles_v_blocks_collapsible" ADD COLUMN "style" "enum__articles_v_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "_articles_v_blocks_feature_card" ADD COLUMN "style" "enum__articles_v_blocks_feature_card_style" DEFAULT 'secondary';
  ALTER TABLE "_articles_v_blocks_feature_card" ADD COLUMN "image_position" "enum__articles_v_blocks_feature_card_image_position" DEFAULT 'left';
  ALTER TABLE "_articles_v_blocks_testimonial" ADD COLUMN "style" "enum__articles_v_blocks_testimonial_style" DEFAULT 'secondary';
  ALTER TABLE "_articles_v_blocks_testimonial" ADD COLUMN "columns" "enum__articles_v_blocks_testimonial_columns" DEFAULT '1';
  ALTER TABLE "_articles_v_blocks_link_card" ADD COLUMN "style" "enum__articles_v_blocks_link_card_style" DEFAULT 'secondary';
  ALTER TABLE "_articles_v_blocks_icon_card" ADD COLUMN "style" "enum__articles_v_blocks_icon_card_style" DEFAULT 'secondary';
  ALTER TABLE "contacts_blocks_collapsible" ADD COLUMN "style" "enum_contacts_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "subjects_blocks_collapsible" ADD COLUMN "style" "enum_subjects_blocks_collapsible_style" DEFAULT 'primaryLight';
  ALTER TABLE "pages_blocks_event_list_locales" ADD CONSTRAINT "pages_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_locales" ADD CONSTRAINT "_pages_v_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_blocks_event_list_locales" ADD CONSTRAINT "articles_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_blocks_event_list_locales" ADD CONSTRAINT "_articles_v_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_event_list_locales_locale_parent_id_unique" ON "pages_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_event_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "articles_blocks_event_list_locales_locale_parent_id_unique" ON "articles_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_articles_v_blocks_event_list_locales_locale_parent_id_uniqu" ON "_articles_v_blocks_event_list_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_event_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_locales" CASCADE;
  DROP TABLE "articles_blocks_event_list_locales" CASCADE;
  DROP TABLE "_articles_v_blocks_event_list_locales" CASCADE;
  ALTER TABLE "pages_blocks_latest_articles" DROP COLUMN "card_style";
  ALTER TABLE "pages_blocks_latest_articles" DROP COLUMN "button_style";
  ALTER TABLE "pages_blocks_quick_links" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_collapsible" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_feature_card" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_feature_card" DROP COLUMN "image_position";
  ALTER TABLE "pages_blocks_testimonial" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_testimonial" DROP COLUMN "columns";
  ALTER TABLE "pages_blocks_link_card" DROP COLUMN "style";
  ALTER TABLE "pages_blocks_icon_card" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_latest_articles" DROP COLUMN "card_style";
  ALTER TABLE "_pages_v_blocks_latest_articles" DROP COLUMN "button_style";
  ALTER TABLE "_pages_v_blocks_quick_links" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_collapsible" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_feature_card" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_feature_card" DROP COLUMN "image_position";
  ALTER TABLE "_pages_v_blocks_testimonial" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_testimonial" DROP COLUMN "columns";
  ALTER TABLE "_pages_v_blocks_link_card" DROP COLUMN "style";
  ALTER TABLE "_pages_v_blocks_icon_card" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_collapsible" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_feature_card" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_feature_card" DROP COLUMN "image_position";
  ALTER TABLE "articles_blocks_testimonial" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_testimonial" DROP COLUMN "columns";
  ALTER TABLE "articles_blocks_link_card" DROP COLUMN "style";
  ALTER TABLE "articles_blocks_icon_card" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_collapsible" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_feature_card" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_feature_card" DROP COLUMN "image_position";
  ALTER TABLE "_articles_v_blocks_testimonial" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_testimonial" DROP COLUMN "columns";
  ALTER TABLE "_articles_v_blocks_link_card" DROP COLUMN "style";
  ALTER TABLE "_articles_v_blocks_icon_card" DROP COLUMN "style";
  ALTER TABLE "contacts_blocks_collapsible" DROP COLUMN "style";
  ALTER TABLE "subjects_blocks_collapsible" DROP COLUMN "style";
  DROP TYPE "public"."enum_pages_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum_pages_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum_pages_blocks_quick_links_style";
  DROP TYPE "public"."enum_pages_blocks_collapsible_style";
  DROP TYPE "public"."enum_pages_blocks_feature_card_style";
  DROP TYPE "public"."enum_pages_blocks_feature_card_image_position";
  DROP TYPE "public"."enum_pages_blocks_testimonial_style";
  DROP TYPE "public"."enum_pages_blocks_testimonial_columns";
  DROP TYPE "public"."enum_pages_blocks_link_card_style";
  DROP TYPE "public"."enum_pages_blocks_icon_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_latest_articles_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_latest_articles_button_style";
  DROP TYPE "public"."enum__pages_v_blocks_quick_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_collapsible_style";
  DROP TYPE "public"."enum__pages_v_blocks_feature_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_feature_card_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_style";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_columns";
  DROP TYPE "public"."enum__pages_v_blocks_link_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_icon_card_style";
  DROP TYPE "public"."enum_articles_blocks_collapsible_style";
  DROP TYPE "public"."enum_articles_blocks_feature_card_style";
  DROP TYPE "public"."enum_articles_blocks_feature_card_image_position";
  DROP TYPE "public"."enum_articles_blocks_testimonial_style";
  DROP TYPE "public"."enum_articles_blocks_testimonial_columns";
  DROP TYPE "public"."enum_articles_blocks_link_card_style";
  DROP TYPE "public"."enum_articles_blocks_icon_card_style";
  DROP TYPE "public"."enum__articles_v_blocks_collapsible_style";
  DROP TYPE "public"."enum__articles_v_blocks_feature_card_style";
  DROP TYPE "public"."enum__articles_v_blocks_feature_card_image_position";
  DROP TYPE "public"."enum__articles_v_blocks_testimonial_style";
  DROP TYPE "public"."enum__articles_v_blocks_testimonial_columns";
  DROP TYPE "public"."enum__articles_v_blocks_link_card_style";
  DROP TYPE "public"."enum__articles_v_blocks_icon_card_style";
  DROP TYPE "public"."enum_contacts_blocks_collapsible_style";
  DROP TYPE "public"."enum_subjects_blocks_collapsible_style";`)
}
