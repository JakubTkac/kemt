import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TYPE "public"."enum_pages_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum_pages_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum_pages_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum_pages_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum_pages_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TYPE "public"."enum__pages_v_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum__pages_v_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum__pages_v_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum__pages_v_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum__pages_v_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TYPE "public"."enum_articles_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum_articles_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum_articles_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum_articles_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum_articles_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TYPE "public"."enum__articles_v_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum__articles_v_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum__articles_v_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum__articles_v_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum__articles_v_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TYPE "public"."enum_contacts_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum_contacts_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum_contacts_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum_contacts_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum_contacts_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TYPE "public"."enum_subjects_blocks_image_size" AS ENUM('full', 'large', 'medium', 'small');
    CREATE TYPE "public"."enum_subjects_blocks_file_link_icon" AS ENUM('document', 'arrow', 'download', 'externalLink');
    CREATE TYPE "public"."enum_subjects_blocks_page_links_size" AS ENUM('xs', 'small', 'medium', 'large');
    CREATE TYPE "public"."enum_subjects_blocks_map_map_type" AS ENUM('roadmap', 'satellite');
    CREATE TYPE "public"."enum_subjects_blocks_document_preview_columns" AS ENUM('2', '3', '4');
    CREATE TABLE "pages_blocks_map" (
                                      "_order" integer NOT NULL,
                                      "_parent_id" integer NOT NULL,
                                      "_path" text NOT NULL,
                                      "id" varchar PRIMARY KEY NOT NULL,
                                      "latitude" numeric DEFAULT 48.7313,
                                      "longitude" numeric DEFAULT 21.2453,
                                      "zoom" numeric DEFAULT 16,
                                      "height" numeric DEFAULT 450,
                                      "map_type" "enum_pages_blocks_map_map_type" DEFAULT 'roadmap',
                                      "block_name" varchar
    );

    CREATE TABLE "pages_blocks_map_locales" (
                                              "marker_label" varchar,
                                              "id" serial PRIMARY KEY NOT NULL,
                                              "_locale" "_locales" NOT NULL,
                                              "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "pages_blocks_document_preview_documents" (
                                                             "_order" integer NOT NULL,
                                                             "_parent_id" varchar NOT NULL,
                                                             "id" varchar PRIMARY KEY NOT NULL,
                                                             "file_id" integer,
                                                             "preview_id" integer
    );

    CREATE TABLE "pages_blocks_document_preview_documents_locales" (
                                                                     "label" varchar,
                                                                     "id" serial PRIMARY KEY NOT NULL,
                                                                     "_locale" "_locales" NOT NULL,
                                                                     "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "pages_blocks_document_preview" (
                                                   "_order" integer NOT NULL,
                                                   "_parent_id" integer NOT NULL,
                                                   "_path" text NOT NULL,
                                                   "id" varchar PRIMARY KEY NOT NULL,
                                                   "columns" "enum_pages_blocks_document_preview_columns" DEFAULT '3',
                                                   "block_name" varchar
    );

    CREATE TABLE "pages_blocks_article_reference" (
                                                    "_order" integer NOT NULL,
                                                    "_parent_id" integer NOT NULL,
                                                    "_path" text NOT NULL,
                                                    "id" varchar PRIMARY KEY NOT NULL,
                                                    "block_name" varchar
    );

    CREATE TABLE "_pages_v_blocks_map" (
                                         "_order" integer NOT NULL,
                                         "_parent_id" integer NOT NULL,
                                         "_path" text NOT NULL,
                                         "id" serial PRIMARY KEY NOT NULL,
                                         "latitude" numeric DEFAULT 48.7313,
                                         "longitude" numeric DEFAULT 21.2453,
                                         "zoom" numeric DEFAULT 16,
                                         "height" numeric DEFAULT 450,
                                         "map_type" "enum__pages_v_blocks_map_map_type" DEFAULT 'roadmap',
                                         "_uuid" varchar,
                                         "block_name" varchar
    );

    CREATE TABLE "_pages_v_blocks_map_locales" (
                                                 "marker_label" varchar,
                                                 "id" serial PRIMARY KEY NOT NULL,
                                                 "_locale" "_locales" NOT NULL,
                                                 "_parent_id" integer NOT NULL
    );

    CREATE TABLE "_pages_v_blocks_document_preview_documents" (
                                                                "_order" integer NOT NULL,
                                                                "_parent_id" integer NOT NULL,
                                                                "id" serial PRIMARY KEY NOT NULL,
                                                                "file_id" integer,
                                                                "preview_id" integer,
                                                                "_uuid" varchar
    );

    CREATE TABLE "_pages_v_blocks_document_preview_documents_locales" (
                                                                        "label" varchar,
                                                                        "id" serial PRIMARY KEY NOT NULL,
                                                                        "_locale" "_locales" NOT NULL,
                                                                        "_parent_id" integer NOT NULL
    );

    CREATE TABLE "_pages_v_blocks_document_preview" (
                                                      "_order" integer NOT NULL,
                                                      "_parent_id" integer NOT NULL,
                                                      "_path" text NOT NULL,
                                                      "id" serial PRIMARY KEY NOT NULL,
                                                      "columns" "enum__pages_v_blocks_document_preview_columns" DEFAULT '3',
                                                      "_uuid" varchar,
                                                      "block_name" varchar
    );

    CREATE TABLE "_pages_v_blocks_article_reference" (
                                                       "_order" integer NOT NULL,
                                                       "_parent_id" integer NOT NULL,
                                                       "_path" text NOT NULL,
                                                       "id" serial PRIMARY KEY NOT NULL,
                                                       "_uuid" varchar,
                                                       "block_name" varchar
    );

    CREATE TABLE "articles_blocks_map" (
                                         "_order" integer NOT NULL,
                                         "_parent_id" integer NOT NULL,
                                         "_path" text NOT NULL,
                                         "id" varchar PRIMARY KEY NOT NULL,
                                         "latitude" numeric DEFAULT 48.7313,
                                         "longitude" numeric DEFAULT 21.2453,
                                         "zoom" numeric DEFAULT 16,
                                         "height" numeric DEFAULT 450,
                                         "map_type" "enum_articles_blocks_map_map_type" DEFAULT 'roadmap',
                                         "block_name" varchar
    );

    CREATE TABLE "articles_blocks_map_locales" (
                                                 "marker_label" varchar,
                                                 "id" serial PRIMARY KEY NOT NULL,
                                                 "_locale" "_locales" NOT NULL,
                                                 "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "articles_blocks_document_preview_documents" (
                                                                "_order" integer NOT NULL,
                                                                "_parent_id" varchar NOT NULL,
                                                                "id" varchar PRIMARY KEY NOT NULL,
                                                                "file_id" integer,
                                                                "preview_id" integer
    );

    CREATE TABLE "articles_blocks_document_preview_documents_locales" (
                                                                        "label" varchar,
                                                                        "id" serial PRIMARY KEY NOT NULL,
                                                                        "_locale" "_locales" NOT NULL,
                                                                        "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "articles_blocks_document_preview" (
                                                      "_order" integer NOT NULL,
                                                      "_parent_id" integer NOT NULL,
                                                      "_path" text NOT NULL,
                                                      "id" varchar PRIMARY KEY NOT NULL,
                                                      "columns" "enum_articles_blocks_document_preview_columns" DEFAULT '3',
                                                      "block_name" varchar
    );

    CREATE TABLE "articles_blocks_article_reference" (
                                                       "_order" integer NOT NULL,
                                                       "_parent_id" integer NOT NULL,
                                                       "_path" text NOT NULL,
                                                       "id" varchar PRIMARY KEY NOT NULL,
                                                       "block_name" varchar
    );

    CREATE TABLE "_articles_v_blocks_map" (
                                            "_order" integer NOT NULL,
                                            "_parent_id" integer NOT NULL,
                                            "_path" text NOT NULL,
                                            "id" serial PRIMARY KEY NOT NULL,
                                            "latitude" numeric DEFAULT 48.7313,
                                            "longitude" numeric DEFAULT 21.2453,
                                            "zoom" numeric DEFAULT 16,
                                            "height" numeric DEFAULT 450,
                                            "map_type" "enum__articles_v_blocks_map_map_type" DEFAULT 'roadmap',
                                            "_uuid" varchar,
                                            "block_name" varchar
    );

    CREATE TABLE "_articles_v_blocks_map_locales" (
                                                    "marker_label" varchar,
                                                    "id" serial PRIMARY KEY NOT NULL,
                                                    "_locale" "_locales" NOT NULL,
                                                    "_parent_id" integer NOT NULL
    );

    CREATE TABLE "_articles_v_blocks_document_preview_documents" (
                                                                   "_order" integer NOT NULL,
                                                                   "_parent_id" integer NOT NULL,
                                                                   "id" serial PRIMARY KEY NOT NULL,
                                                                   "file_id" integer,
                                                                   "preview_id" integer,
                                                                   "_uuid" varchar
    );

    CREATE TABLE "_articles_v_blocks_document_preview_documents_locales" (
                                                                           "label" varchar,
                                                                           "id" serial PRIMARY KEY NOT NULL,
                                                                           "_locale" "_locales" NOT NULL,
                                                                           "_parent_id" integer NOT NULL
    );

    CREATE TABLE "_articles_v_blocks_document_preview" (
                                                         "_order" integer NOT NULL,
                                                         "_parent_id" integer NOT NULL,
                                                         "_path" text NOT NULL,
                                                         "id" serial PRIMARY KEY NOT NULL,
                                                         "columns" "enum__articles_v_blocks_document_preview_columns" DEFAULT '3',
                                                         "_uuid" varchar,
                                                         "block_name" varchar
    );

    CREATE TABLE "_articles_v_blocks_article_reference" (
                                                          "_order" integer NOT NULL,
                                                          "_parent_id" integer NOT NULL,
                                                          "_path" text NOT NULL,
                                                          "id" serial PRIMARY KEY NOT NULL,
                                                          "_uuid" varchar,
                                                          "block_name" varchar
    );

    CREATE TABLE "contacts_blocks_map" (
                                         "_order" integer NOT NULL,
                                         "_parent_id" integer NOT NULL,
                                         "_path" text NOT NULL,
                                         "id" varchar PRIMARY KEY NOT NULL,
                                         "latitude" numeric DEFAULT 48.7313 NOT NULL,
                                         "longitude" numeric DEFAULT 21.2453 NOT NULL,
                                         "zoom" numeric DEFAULT 16,
                                         "height" numeric DEFAULT 450,
                                         "map_type" "enum_contacts_blocks_map_map_type" DEFAULT 'roadmap',
                                         "block_name" varchar
    );

    CREATE TABLE "contacts_blocks_map_locales" (
                                                 "marker_label" varchar,
                                                 "id" serial PRIMARY KEY NOT NULL,
                                                 "_locale" "_locales" NOT NULL,
                                                 "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "contacts_blocks_document_preview_documents" (
                                                                "_order" integer NOT NULL,
                                                                "_parent_id" varchar NOT NULL,
                                                                "id" varchar PRIMARY KEY NOT NULL,
                                                                "file_id" integer NOT NULL,
                                                                "preview_id" integer
    );

    CREATE TABLE "contacts_blocks_document_preview_documents_locales" (
                                                                        "label" varchar,
                                                                        "id" serial PRIMARY KEY NOT NULL,
                                                                        "_locale" "_locales" NOT NULL,
                                                                        "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "contacts_blocks_document_preview" (
                                                      "_order" integer NOT NULL,
                                                      "_parent_id" integer NOT NULL,
                                                      "_path" text NOT NULL,
                                                      "id" varchar PRIMARY KEY NOT NULL,
                                                      "columns" "enum_contacts_blocks_document_preview_columns" DEFAULT '3',
                                                      "block_name" varchar
    );

    CREATE TABLE "contacts_blocks_article_reference" (
                                                       "_order" integer NOT NULL,
                                                       "_parent_id" integer NOT NULL,
                                                       "_path" text NOT NULL,
                                                       "id" varchar PRIMARY KEY NOT NULL,
                                                       "block_name" varchar
    );

    CREATE TABLE "subjects_blocks_map" (
                                         "_order" integer NOT NULL,
                                         "_parent_id" integer NOT NULL,
                                         "_path" text NOT NULL,
                                         "id" varchar PRIMARY KEY NOT NULL,
                                         "latitude" numeric DEFAULT 48.7313 NOT NULL,
                                         "longitude" numeric DEFAULT 21.2453 NOT NULL,
                                         "zoom" numeric DEFAULT 16,
                                         "height" numeric DEFAULT 450,
                                         "map_type" "enum_subjects_blocks_map_map_type" DEFAULT 'roadmap',
                                         "block_name" varchar
    );

    CREATE TABLE "subjects_blocks_map_locales" (
                                                 "marker_label" varchar,
                                                 "id" serial PRIMARY KEY NOT NULL,
                                                 "_locale" "_locales" NOT NULL,
                                                 "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "subjects_blocks_document_preview_documents" (
                                                                "_order" integer NOT NULL,
                                                                "_parent_id" varchar NOT NULL,
                                                                "id" varchar PRIMARY KEY NOT NULL,
                                                                "file_id" integer NOT NULL,
                                                                "preview_id" integer
    );

    CREATE TABLE "subjects_blocks_document_preview_documents_locales" (
                                                                        "label" varchar,
                                                                        "id" serial PRIMARY KEY NOT NULL,
                                                                        "_locale" "_locales" NOT NULL,
                                                                        "_parent_id" varchar NOT NULL
    );

    CREATE TABLE "subjects_blocks_document_preview" (
                                                      "_order" integer NOT NULL,
                                                      "_parent_id" integer NOT NULL,
                                                      "_path" text NOT NULL,
                                                      "id" varchar PRIMARY KEY NOT NULL,
                                                      "columns" "enum_subjects_blocks_document_preview_columns" DEFAULT '3',
                                                      "block_name" varchar
    );

    CREATE TABLE "subjects_blocks_article_reference" (
                                                       "_order" integer NOT NULL,
                                                       "_parent_id" integer NOT NULL,
                                                       "_path" text NOT NULL,
                                                       "id" varchar PRIMARY KEY NOT NULL,
                                                       "block_name" varchar
    );

    ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_message" SET DEFAULT 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.';
    ALTER TABLE "pages_blocks_image" ADD COLUMN "size" "enum_pages_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "pages_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "pages_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "pages_blocks_file_link" ADD COLUMN "icon" "enum_pages_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "pages_blocks_page_links" ADD COLUMN "size" "enum_pages_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "size" "enum__pages_v_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "_pages_v_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "_pages_v_blocks_file_link" ADD COLUMN "icon" "enum__pages_v_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "_pages_v_blocks_page_links" ADD COLUMN "size" "enum__pages_v_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "articles_blocks_image" ADD COLUMN "size" "enum_articles_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "articles_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "articles_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "articles_blocks_file_link" ADD COLUMN "icon" "enum_articles_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "articles_blocks_page_links" ADD COLUMN "size" "enum_articles_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "size" "enum__articles_v_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "_articles_v_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "_articles_v_blocks_file_link" ADD COLUMN "icon" "enum__articles_v_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "_articles_v_blocks_page_links" ADD COLUMN "size" "enum__articles_v_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "contacts_blocks_image" ADD COLUMN "size" "enum_contacts_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "contacts_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "contacts_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "contacts_blocks_file_link" ADD COLUMN "icon" "enum_contacts_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "contacts_blocks_page_links" ADD COLUMN "size" "enum_contacts_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "subjects_blocks_image" ADD COLUMN "size" "enum_subjects_blocks_image_size" DEFAULT 'full';
    ALTER TABLE "subjects_blocks_image" ADD COLUMN "focal_x" numeric;
    ALTER TABLE "subjects_blocks_image" ADD COLUMN "focal_y" numeric;
    ALTER TABLE "subjects_blocks_file_link" ADD COLUMN "icon" "enum_subjects_blocks_file_link_icon" DEFAULT 'document';
    ALTER TABLE "subjects_blocks_page_links" ADD COLUMN "size" "enum_subjects_blocks_page_links_size" DEFAULT 'medium';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "not_found_title" varchar DEFAULT 'Niečo chýba.';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_title" varchar DEFAULT 'Táto webová stránka používa cookies';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_description" varchar DEFAULT 'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_preferences" varchar DEFAULT 'Nastavenia cookies';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_decline" varchar DEFAULT 'Odmietnuť';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_accept_all" varchar DEFAULT 'Prijať všetky cookies';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_save" varchar DEFAULT 'Uložiť nastavenia cookies';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_essential_title" varchar DEFAULT 'Nevyhnutné';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_essential_description" varchar DEFAULT 'Nevyhnutné cookies umožňujú základné funkcie a sú potrebné na správne fungovanie webovej stránky. Webová stránka bez týchto cookies nemôže správne fungovať.';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_analytics_title" varchar DEFAULT 'Analytické';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_analytics_description" varchar DEFAULT 'Analytické cookies sa používajú na sledovanie návštevníkov na rôznych webových stránkach. Tieto cookies využívajú tretie strany alebo vydavatelia na zobrazovanie personalizovaných reklám.';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_marketing_title" varchar DEFAULT 'Marketingové';
    ALTER TABLE "ui_translations_locales" ADD COLUMN "cookie_marketing_description" varchar DEFAULT 'Marketingové cookies sa používajú a zdieľajú s tretími stranami na analytické a marketingové účely.';
    ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "pages_blocks_map_locales" ADD CONSTRAINT "pages_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "pages_blocks_document_preview_documents" ADD CONSTRAINT "pages_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "pages_blocks_document_preview_documents" ADD CONSTRAINT "pages_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "pages_blocks_document_preview_documents" ADD CONSTRAINT "pages_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "pages_blocks_document_preview_documents_locales" ADD CONSTRAINT "pages_blocks_document_preview_documents_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "pages_blocks_document_preview" ADD CONSTRAINT "pages_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "pages_blocks_article_reference" ADD CONSTRAINT "pages_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_map_locales" ADD CONSTRAINT "_pages_v_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_document_preview_documents" ADD CONSTRAINT "_pages_v_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_document_preview_documents" ADD CONSTRAINT "_pages_v_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_document_preview_documents" ADD CONSTRAINT "_pages_v_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_document_preview_documents_locales" ADD CONSTRAINT "_pages_v_blocks_document_preview_documents_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_document_preview" ADD CONSTRAINT "_pages_v_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_pages_v_blocks_article_reference" ADD CONSTRAINT "_pages_v_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_map" ADD CONSTRAINT "articles_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_map_locales" ADD CONSTRAINT "articles_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_document_preview_documents" ADD CONSTRAINT "articles_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_document_preview_documents" ADD CONSTRAINT "articles_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "articles_blocks_document_preview_documents" ADD CONSTRAINT "articles_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_document_preview_documents_locales" ADD CONSTRAINT "articles_blocks_document_preview_documents_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_document_preview" ADD CONSTRAINT "articles_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "articles_blocks_article_reference" ADD CONSTRAINT "articles_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_map" ADD CONSTRAINT "_articles_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_map_locales" ADD CONSTRAINT "_articles_v_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_document_preview_documents" ADD CONSTRAINT "_articles_v_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_document_preview_documents" ADD CONSTRAINT "_articles_v_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_document_preview_documents" ADD CONSTRAINT "_articles_v_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_document_preview_documents_locales" ADD CONSTRAINT "_articles_v_blocks_document_preview_documents_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_document_preview" ADD CONSTRAINT "_articles_v_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "_articles_v_blocks_article_reference" ADD CONSTRAINT "_articles_v_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_map" ADD CONSTRAINT "contacts_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_map_locales" ADD CONSTRAINT "contacts_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_document_preview_documents" ADD CONSTRAINT "contacts_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "contacts_blocks_document_preview_documents" ADD CONSTRAINT "contacts_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "contacts_blocks_document_preview_documents" ADD CONSTRAINT "contacts_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_document_preview_documents_locales" ADD CONSTRAINT "contacts_blocks_document_preview_documents_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_document_preview" ADD CONSTRAINT "contacts_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "contacts_blocks_article_reference" ADD CONSTRAINT "contacts_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contacts"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_map" ADD CONSTRAINT "subjects_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_map_locales" ADD CONSTRAINT "subjects_blocks_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_map"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_document_preview_documents" ADD CONSTRAINT "subjects_blocks_document_preview_documents_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "subjects_blocks_document_preview_documents" ADD CONSTRAINT "subjects_blocks_document_preview_documents_preview_id_media_id_fk" FOREIGN KEY ("preview_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
    ALTER TABLE "subjects_blocks_document_preview_documents" ADD CONSTRAINT "subjects_blocks_document_preview_documents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_document_preview"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_document_preview_documents_locales" ADD CONSTRAINT "subjects_blocks_document_preview_documents_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects_blocks_document_preview_documents"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_document_preview" ADD CONSTRAINT "subjects_blocks_document_preview_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
    ALTER TABLE "subjects_blocks_article_reference" ADD CONSTRAINT "subjects_blocks_article_reference_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."subjects"("id") ON DELETE cascade ON UPDATE no action;
    CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
    CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "pages_blocks_map_locales_locale_parent_id_unique" ON "pages_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "pages_blocks_document_preview_documents_order_idx" ON "pages_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "pages_blocks_document_preview_documents_parent_id_idx" ON "pages_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "pages_blocks_document_preview_documents_file_idx" ON "pages_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "pages_blocks_document_preview_documents_preview_idx" ON "pages_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "pages_blocks_document_preview_documents_locales_locale_paren" ON "pages_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "pages_blocks_document_preview_order_idx" ON "pages_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "pages_blocks_document_preview_parent_id_idx" ON "pages_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "pages_blocks_document_preview_path_idx" ON "pages_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "pages_blocks_article_reference_order_idx" ON "pages_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "pages_blocks_article_reference_parent_id_idx" ON "pages_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "pages_blocks_article_reference_path_idx" ON "pages_blocks_article_reference" USING btree ("_path");
    CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
    CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "_pages_v_blocks_map_locales_locale_parent_id_unique" ON "_pages_v_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "_pages_v_blocks_document_preview_documents_order_idx" ON "_pages_v_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "_pages_v_blocks_document_preview_documents_parent_id_idx" ON "_pages_v_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "_pages_v_blocks_document_preview_documents_file_idx" ON "_pages_v_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "_pages_v_blocks_document_preview_documents_preview_idx" ON "_pages_v_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "_pages_v_blocks_document_preview_documents_locales_locale_pa" ON "_pages_v_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "_pages_v_blocks_document_preview_order_idx" ON "_pages_v_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "_pages_v_blocks_document_preview_parent_id_idx" ON "_pages_v_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "_pages_v_blocks_document_preview_path_idx" ON "_pages_v_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "_pages_v_blocks_article_reference_order_idx" ON "_pages_v_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "_pages_v_blocks_article_reference_parent_id_idx" ON "_pages_v_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "_pages_v_blocks_article_reference_path_idx" ON "_pages_v_blocks_article_reference" USING btree ("_path");
    CREATE INDEX "articles_blocks_map_order_idx" ON "articles_blocks_map" USING btree ("_order");
    CREATE INDEX "articles_blocks_map_parent_id_idx" ON "articles_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "articles_blocks_map_path_idx" ON "articles_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "articles_blocks_map_locales_locale_parent_id_unique" ON "articles_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "articles_blocks_document_preview_documents_order_idx" ON "articles_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "articles_blocks_document_preview_documents_parent_id_idx" ON "articles_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "articles_blocks_document_preview_documents_file_idx" ON "articles_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "articles_blocks_document_preview_documents_preview_idx" ON "articles_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "articles_blocks_document_preview_documents_locales_locale_pa" ON "articles_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "articles_blocks_document_preview_order_idx" ON "articles_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "articles_blocks_document_preview_parent_id_idx" ON "articles_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "articles_blocks_document_preview_path_idx" ON "articles_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "articles_blocks_article_reference_order_idx" ON "articles_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "articles_blocks_article_reference_parent_id_idx" ON "articles_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "articles_blocks_article_reference_path_idx" ON "articles_blocks_article_reference" USING btree ("_path");
    CREATE INDEX "_articles_v_blocks_map_order_idx" ON "_articles_v_blocks_map" USING btree ("_order");
    CREATE INDEX "_articles_v_blocks_map_parent_id_idx" ON "_articles_v_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "_articles_v_blocks_map_path_idx" ON "_articles_v_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "_articles_v_blocks_map_locales_locale_parent_id_unique" ON "_articles_v_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "_articles_v_blocks_document_preview_documents_order_idx" ON "_articles_v_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "_articles_v_blocks_document_preview_documents_parent_id_idx" ON "_articles_v_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "_articles_v_blocks_document_preview_documents_file_idx" ON "_articles_v_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "_articles_v_blocks_document_preview_documents_preview_idx" ON "_articles_v_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "_articles_v_blocks_document_preview_documents_locales_locale" ON "_articles_v_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "_articles_v_blocks_document_preview_order_idx" ON "_articles_v_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "_articles_v_blocks_document_preview_parent_id_idx" ON "_articles_v_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "_articles_v_blocks_document_preview_path_idx" ON "_articles_v_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "_articles_v_blocks_article_reference_order_idx" ON "_articles_v_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "_articles_v_blocks_article_reference_parent_id_idx" ON "_articles_v_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "_articles_v_blocks_article_reference_path_idx" ON "_articles_v_blocks_article_reference" USING btree ("_path");
    CREATE INDEX "contacts_blocks_map_order_idx" ON "contacts_blocks_map" USING btree ("_order");
    CREATE INDEX "contacts_blocks_map_parent_id_idx" ON "contacts_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "contacts_blocks_map_path_idx" ON "contacts_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "contacts_blocks_map_locales_locale_parent_id_unique" ON "contacts_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "contacts_blocks_document_preview_documents_order_idx" ON "contacts_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "contacts_blocks_document_preview_documents_parent_id_idx" ON "contacts_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "contacts_blocks_document_preview_documents_file_idx" ON "contacts_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "contacts_blocks_document_preview_documents_preview_idx" ON "contacts_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "contacts_blocks_document_preview_documents_locales_locale_pa" ON "contacts_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "contacts_blocks_document_preview_order_idx" ON "contacts_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "contacts_blocks_document_preview_parent_id_idx" ON "contacts_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "contacts_blocks_document_preview_path_idx" ON "contacts_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "contacts_blocks_article_reference_order_idx" ON "contacts_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "contacts_blocks_article_reference_parent_id_idx" ON "contacts_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "contacts_blocks_article_reference_path_idx" ON "contacts_blocks_article_reference" USING btree ("_path");
    CREATE INDEX "subjects_blocks_map_order_idx" ON "subjects_blocks_map" USING btree ("_order");
    CREATE INDEX "subjects_blocks_map_parent_id_idx" ON "subjects_blocks_map" USING btree ("_parent_id");
    CREATE INDEX "subjects_blocks_map_path_idx" ON "subjects_blocks_map" USING btree ("_path");
    CREATE UNIQUE INDEX "subjects_blocks_map_locales_locale_parent_id_unique" ON "subjects_blocks_map_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "subjects_blocks_document_preview_documents_order_idx" ON "subjects_blocks_document_preview_documents" USING btree ("_order");
    CREATE INDEX "subjects_blocks_document_preview_documents_parent_id_idx" ON "subjects_blocks_document_preview_documents" USING btree ("_parent_id");
    CREATE INDEX "subjects_blocks_document_preview_documents_file_idx" ON "subjects_blocks_document_preview_documents" USING btree ("file_id");
    CREATE INDEX "subjects_blocks_document_preview_documents_preview_idx" ON "subjects_blocks_document_preview_documents" USING btree ("preview_id");
    CREATE UNIQUE INDEX "subjects_blocks_document_preview_documents_locales_locale_pa" ON "subjects_blocks_document_preview_documents_locales" USING btree ("_locale","_parent_id");
    CREATE INDEX "subjects_blocks_document_preview_order_idx" ON "subjects_blocks_document_preview" USING btree ("_order");
    CREATE INDEX "subjects_blocks_document_preview_parent_id_idx" ON "subjects_blocks_document_preview" USING btree ("_parent_id");
    CREATE INDEX "subjects_blocks_document_preview_path_idx" ON "subjects_blocks_document_preview" USING btree ("_path");
    CREATE INDEX "subjects_blocks_article_reference_order_idx" ON "subjects_blocks_article_reference" USING btree ("_order");
    CREATE INDEX "subjects_blocks_article_reference_parent_id_idx" ON "subjects_blocks_article_reference" USING btree ("_parent_id");
    CREATE INDEX "subjects_blocks_article_reference_path_idx" ON "subjects_blocks_article_reference" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "pages_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "pages_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "pages_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "pages_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "pages_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "pages_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_pages_v_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "articles_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "_articles_v_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "contacts_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_map" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_map_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_document_preview_documents" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_document_preview_documents_locales" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_document_preview" DISABLE ROW LEVEL SECURITY;
    ALTER TABLE "subjects_blocks_article_reference" DISABLE ROW LEVEL SECURITY;
    DROP TABLE "pages_blocks_map" CASCADE;
    DROP TABLE "pages_blocks_map_locales" CASCADE;
    DROP TABLE "pages_blocks_document_preview_documents" CASCADE;
    DROP TABLE "pages_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "pages_blocks_document_preview" CASCADE;
    DROP TABLE "pages_blocks_article_reference" CASCADE;
    DROP TABLE "_pages_v_blocks_map" CASCADE;
    DROP TABLE "_pages_v_blocks_map_locales" CASCADE;
    DROP TABLE "_pages_v_blocks_document_preview_documents" CASCADE;
    DROP TABLE "_pages_v_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "_pages_v_blocks_document_preview" CASCADE;
    DROP TABLE "_pages_v_blocks_article_reference" CASCADE;
    DROP TABLE "articles_blocks_map" CASCADE;
    DROP TABLE "articles_blocks_map_locales" CASCADE;
    DROP TABLE "articles_blocks_document_preview_documents" CASCADE;
    DROP TABLE "articles_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "articles_blocks_document_preview" CASCADE;
    DROP TABLE "articles_blocks_article_reference" CASCADE;
    DROP TABLE "_articles_v_blocks_map" CASCADE;
    DROP TABLE "_articles_v_blocks_map_locales" CASCADE;
    DROP TABLE "_articles_v_blocks_document_preview_documents" CASCADE;
    DROP TABLE "_articles_v_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "_articles_v_blocks_document_preview" CASCADE;
    DROP TABLE "_articles_v_blocks_article_reference" CASCADE;
    DROP TABLE "contacts_blocks_map" CASCADE;
    DROP TABLE "contacts_blocks_map_locales" CASCADE;
    DROP TABLE "contacts_blocks_document_preview_documents" CASCADE;
    DROP TABLE "contacts_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "contacts_blocks_document_preview" CASCADE;
    DROP TABLE "contacts_blocks_article_reference" CASCADE;
    DROP TABLE "subjects_blocks_map" CASCADE;
    DROP TABLE "subjects_blocks_map_locales" CASCADE;
    DROP TABLE "subjects_blocks_document_preview_documents" CASCADE;
    DROP TABLE "subjects_blocks_document_preview_documents_locales" CASCADE;
    DROP TABLE "subjects_blocks_document_preview" CASCADE;
    DROP TABLE "subjects_blocks_article_reference" CASCADE;
    ALTER TABLE "ui_translations_locales" ALTER COLUMN "not_found_message" SET DEFAULT 'Táto stránka sa nenašla.';
    ALTER TABLE "pages_blocks_image" DROP COLUMN "size";
    ALTER TABLE "pages_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "pages_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "pages_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "pages_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "size";
    ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "_pages_v_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "_pages_v_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "_pages_v_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "articles_blocks_image" DROP COLUMN "size";
    ALTER TABLE "articles_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "articles_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "articles_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "articles_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "size";
    ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "_articles_v_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "_articles_v_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "_articles_v_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "contacts_blocks_image" DROP COLUMN "size";
    ALTER TABLE "contacts_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "contacts_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "contacts_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "contacts_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "subjects_blocks_image" DROP COLUMN "size";
    ALTER TABLE "subjects_blocks_image" DROP COLUMN "focal_x";
    ALTER TABLE "subjects_blocks_image" DROP COLUMN "focal_y";
    ALTER TABLE "subjects_blocks_file_link" DROP COLUMN "icon";
    ALTER TABLE "subjects_blocks_page_links" DROP COLUMN "size";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "not_found_title";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_title";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_description";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_preferences";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_decline";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_accept_all";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_save";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_essential_title";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_essential_description";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_analytics_title";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_analytics_description";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_marketing_title";
    ALTER TABLE "ui_translations_locales" DROP COLUMN "cookie_marketing_description";
    DROP TYPE "public"."enum_pages_blocks_image_size";
    DROP TYPE "public"."enum_pages_blocks_file_link_icon";
    DROP TYPE "public"."enum_pages_blocks_page_links_size";
    DROP TYPE "public"."enum_pages_blocks_map_map_type";
    DROP TYPE "public"."enum_pages_blocks_document_preview_columns";
    DROP TYPE "public"."enum__pages_v_blocks_image_size";
    DROP TYPE "public"."enum__pages_v_blocks_file_link_icon";
    DROP TYPE "public"."enum__pages_v_blocks_page_links_size";
    DROP TYPE "public"."enum__pages_v_blocks_map_map_type";
    DROP TYPE "public"."enum__pages_v_blocks_document_preview_columns";
    DROP TYPE "public"."enum_articles_blocks_image_size";
    DROP TYPE "public"."enum_articles_blocks_file_link_icon";
    DROP TYPE "public"."enum_articles_blocks_page_links_size";
    DROP TYPE "public"."enum_articles_blocks_map_map_type";
    DROP TYPE "public"."enum_articles_blocks_document_preview_columns";
    DROP TYPE "public"."enum__articles_v_blocks_image_size";
    DROP TYPE "public"."enum__articles_v_blocks_file_link_icon";
    DROP TYPE "public"."enum__articles_v_blocks_page_links_size";
    DROP TYPE "public"."enum__articles_v_blocks_map_map_type";
    DROP TYPE "public"."enum__articles_v_blocks_document_preview_columns";
    DROP TYPE "public"."enum_contacts_blocks_image_size";
    DROP TYPE "public"."enum_contacts_blocks_file_link_icon";
    DROP TYPE "public"."enum_contacts_blocks_page_links_size";
    DROP TYPE "public"."enum_contacts_blocks_map_map_type";
    DROP TYPE "public"."enum_contacts_blocks_document_preview_columns";
    DROP TYPE "public"."enum_subjects_blocks_image_size";
    DROP TYPE "public"."enum_subjects_blocks_file_link_icon";
    DROP TYPE "public"."enum_subjects_blocks_page_links_size";
    DROP TYPE "public"."enum_subjects_blocks_map_map_type";
    DROP TYPE "public"."enum_subjects_blocks_document_preview_columns";`)
}
