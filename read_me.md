# KEMT/KPS FEI TUKE — Webová aplikácia

Moderná webová aplikácia Katedry elektroniky a multimediálnych telekomunikácií (od 2026 Katedra počítačových sietí) Fakulty elektrotechniky a informatiky Technickej univerzity v Košiciach. Postavená na Payload CMS v3 a Next.js 15 s PostgreSQL databázou.

## Požiadavky

- Node.js 20 alebo novší
- PostgreSQL 15 alebo novší
- Správca balíkov npm
- Webový prehliadač

## Inštalácia

Zdrojový kód projektu sa nachádza na priloženom médiu alebo v Git repozitári:

- https://github.com/JakubTkac/kemt
- https://git.kemt.fei.tuke.sk/jt720ja/dp

Projekt stiahneme vo formáte `.zip` alebo pomocou gitu:

```bash
git clone git@github.com:JakubTkac/kemt.git
# alebo
git clone git@git.kemt.fei.tuke.sk:jt720ja/dp.git
```

Po získaní zdrojového kódu sa presunieme do koreňového adresára projektu a pokračujeme nasledujúcimi krokmi:

### 1. Inštalácia závislostí

```bash
npm install
```

### 2. Konfigurácia prostredia

Vytvoríme konfiguračný súbor `.env` z priloženej šablóny:

```bash
cp .env.example .env
```

V súbore `.env` nastavíme premenné prostredia:

| Premenná | Popis |
|----------|-------|
| `DATABASE_URI` | Pripojovací reťazec PostgreSQL, napr. `postgresql://user:password@localhost:5432/database` |
| `PAYLOAD_SECRET` | Náhodný reťazec na šifrovanie JWT tokenov (min. 14 znakov) |
| `NEXT_PUBLIC_SERVER_URL` | Verejná URL aplikácie, napr. `http://localhost:3000` alebo `https://kps.fei.tuke.sk` |
| `CRON_SECRET` | Bearer token pre plánované úlohy |
| `PREVIEW_SECRET` | Validácia požiadaviek živého náhľadu z admin panela |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` | SMTP transport pre newsletter a notifikácie. Ak `SMTP_HOST` nenastavíme, systém odberu sa automaticky vypne. |
| `SMTP_FROM_ADDRESS`, `SMTP_FROM_NAME` | Adresa a meno odosielateľa |
| `NEXT_IMAGE_REMOTE_HOSTS` | Voliteľný zoznam vzdialených hostiteľov oddelených čiarkou (CDN, externé súborové servery) |
| `NEXT_STATIC_GENERATION_MAX_CONCURRENCY` | Voliteľné obmedzenie paralelného generovania stránok pri builde. Predvolená hodnota v projekte je `1`. |
| `NEXT_STATIC_GENERATION_MIN_PAGES_PER_WORKER` | Voliteľné nastavenie Next.js pre delenie statického generovania. Predvolená hodnota v projekte je `1000`. |

Voliteľne môžeme nastaviť aj timeouty databázového poolu. Na zdieľanom hostingu pomáhajú zabrániť zablokovaným spojeniam po páde buildu alebo požiadavky:

```bash
DATABASE_CONNECTION_TIMEOUT_MS=5000
DATABASE_IDLE_TIMEOUT_MS=10000
DATABASE_STATEMENT_TIMEOUT_MS=60000
DATABASE_IDLE_IN_TRANSACTION_SESSION_TIMEOUT_MS=30000
```

Na produkčnej databáze nastavíme rovnakú ochranu aj priamo na databázovej roli. Toto je dôležité pri páde servera počas vytvárania alebo úpravy dokumentu: ukončí „otrávené“ zaseknuté transakcie, ktoré by inak mohli blokovať ďalšie uloženia tej istej kolekcie alebo dokumentu.

```sql
ALTER ROLE your_db_user SET idle_in_transaction_session_timeout = '30s';
ALTER ROLE your_db_user SET statement_timeout = '60s';
```

### 3. Rozšírenie `unaccent`

Pred prvou kompiláciou povolíme v databáze rozšírenie `unaccent`, ktoré aplikácia využíva na vyhľadávanie bez diakritiky:

```sql
CREATE EXTENSION IF NOT EXISTS unaccent;
```

Ak nemáme administrátorský prístup k databáze (napr. zdieľaný hosting), požiadame správcu o povolenie rozšírenia. Bez neho sa aplikácia automaticky prepne na pomalšiu záložnú cestu cez JavaScript.

Slugy dokumentov sa normalizujú v aplikácii pomocou `src/utilities/toSlug.ts`, nie cez databázové `unaccent`. Po nasadení preto skontrolujeme aj generovanie slugov s diakritikou, napr. názov `Študijné programy na FEI` musí vytvoriť slug `studijne-programy-na-fei`.

### 4. Databázové migrácie

```bash
npm run migrate
```

### 5. Kompilácia a spustenie

```bash
npm run build
npm run start
```

Po kompilácii sa automaticky vygenerujú XML sitemapy. Aplikácia bude dostupná na `http://localhost:3000` (lokálne) alebo nakonfigurovanej produkčnej adrese. Administračný panel sa nachádza na `/admin` — pri prvom načítaní vytvoríme prvý administrátorský účet.

Ak sme menili schému Payloadu, globály, kolekcie alebo admin komponenty, pred kompiláciou vygenerujeme typy, import mapu a migráciu:

```bash
npm run generate:types
npm run generate:importmap
npx payload migrate:create nazov-migracie
npm run migrate
```
Migrácie neregenerujeme na produkcii naslepo. Najprv ich vytvoríme lokálne, pozrieme diff, spustíme na stagingu alebo kópii databázy a až potom na ostrej databáze. Staré migrácie neprepisujeme ani nevymazávame po tom, čo už boli spustené na produkcii.

### Vývojový režim

Pre vývoj s automatickým obnovením pri zmenách v kóde:

```bash
npm run dev
```

## Nasadenie na TUKE Plesk

Pri nasadení na univerzitný hosting vytvoríme v koreňovom adresári projektu súbor `server.js`, ktorý obchádza CLI rozhranie Next.js a spúšťa aplikáciu v produkčnom režime:

```js
import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(function () {
  createServer(function (req, res) {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(process.env.PORT || 3000, '0.0.0.0', function () {
    console.log('Ready on port ' + (process.env.PORT || 3000));
  });
});
```

V konfiguračnom paneli Node.js v Plesku nastavíme:

- **Document root** → `/kemt/.next/static`
- **Application root** → `/kemt`
- **Application startup file** → `server.js`

### Skupina databázových pripojení

Počas kompilácie Next.js otvára pre každú vopred generovanú stránku samostatné DB pripojenie. V kombinácii s migráciami a ORM počet pripojení rýchlo prekročí limit zdieľaného hostingu. Riešenia:

- **Možnosť A — navýšenie limitu servera.** Preferované, ak máme prístup. V `postgresql.conf` nastavíme `max_connections` na 100–200 a v konfigurácii Payloadu ponecháme bežnú veľkosť skupiny pripojení (napr. 30).
- **Možnosť B — obmedzenie Payload pool.** Pre zdieľaný hosting. V `payload.config.ts`:

```ts
db: postgresAdapter({
  pool: {
    connectionString: process.env.DATABASE_URI,
    max: 3,
  },
  // ...
})
```

Pre Plesk sme použili `max: 3`. Alternatívou je PgBouncer (vyžaduje správcu servera).

Pre produkciu zároveň platí, že `push` v PostgreSQL adaptéri musí zostať vypnutý. V projekte je nastavené:

```ts
push: process.env.NODE_ENV === 'development'
```

To znamená, že vývoj môže používať automatický `db push`, ale produkčná databáza sa mení iba migráciami. Na produkcii nikdy nemeníme schému len spustením aplikácie.

## Kontrolný zoznam pred produkciou

Pred odovzdaním alebo väčšou aktualizáciou skontrolujeme:

- databázové rozšírenie `unaccent`,
- databázové role timeouty:
  `ALTER ROLE ... SET idle_in_transaction_session_timeout = '30s'` a
  `ALTER ROLE ... SET statement_timeout = '60s'`,
- že `NODE_ENV=production` a schéma produkčnej databázy sa mení iba migráciami, nie `db push`,
- korektné generovanie slugov bez straty diakritiky,
- úspešné spustenie `npm run migrate` na staging alebo kópii databázy,
- dostupnosť a práva zápisu do `public/media`,
- zálohu databázy aj nahratých médií,
- správnu hodnotu `NEXT_PUBLIC_SERVER_URL` bez lomky na konci,
- ak má hosting nízky limit DB spojení, nastavenie `NEXT_STATIC_GENERATION_MAX_CONCURRENCY=1`,
- povolené externé domény v `NEXT_IMAGE_REMOTE_HOSTS`,
- funkčný SMTP transport a potvrdzovacie emaily newslettera,
- funkčné volania plánovaných úloh s `Authorization: Bearer <CRON_SECRET>`,
- sitemapy a `robots.txt` po `npm run build`,
- že `NEXT_PUBLIC_SERVER_URL` ukazuje na ostrú doménu, inak budú nesprávne sitemap, robots, odkazy v emailoch a kanonické URL,

## Aktualizácia aplikácie

```bash
git pull
npm install
npm run migrate
npm run build
```

Po kompilácii reštartujeme Node.js aplikáciu (v Plesku tlačidlo **Restart App**, inde napr. `pm2 restart`).

Krok `npm install` je povinný aj pri nezmených závislostiach — znovu aplikuje `patches/` záplatu pre Drizzle cez `patch-package`, ktorá aktivuje vyhľadávanie bez diakritiky. Bez tohto kroku sa aplikácia potichu prepne na pomalšiu záložnú cestu.

## Zálohovanie a obnova databázy

Celý stav aplikácie (obsah, účty, plánované publikovania, odbery) je v PostgreSQL databáze. Nahrané súbory sú v `public/media`. Úplná záloha pokrýva obe časti.

```bash
# záloha
pg_dump -Fc -U <user> -d <databaza> -f zaloha.dump

# obnova
pg_restore -U <user> -d <databaza> --clean --if-exists zaloha.dump
```

Na univerzitnom hostingu spúšťame týždenné zálohy cez plánovač.

## Prevádzkové poznámky a známe riziká

- Lokálne médiá sú uložené v `public/media`. Pri presune servera nestačí preniesť iba databázu.
- Importy a scraping endpointy pre stránky, články, kontakty, navigáciu a predmety môžu hromadne vytvoriť alebo prepísať obsah. Pred spustením na produkcii vždy spravíme zálohu.
- Newsletter závisí od SMTP konfigurácie. Ak `SMTP_HOST` chýba, potvrdzovacie emaily sa neodosielajú a odber sa správa ako vypnutý.
- Čistenie nepotvrdených odberov používa endpoint `/api/newsletter/purge` a vyžaduje `Authorization: Bearer <CRON_SECRET>`.
- CSP v `next.config.js` povoľuje iba vybrané externé zdroje. Pri pridaní nových iframe, máp, analytiky alebo externých skriptov treba rozšíriť `Content-Security-Policy`.
- `NEXT_IMAGE_REMOTE_HOSTS` musí obsahovať všetky externé hosty obrázkov, inak ich Next.js image optimalizácia zablokuje.
- Sitemapy a robots sú generované po `npm run build`. Ak sa zmení doména, `NEXT_PUBLIC_SERVER_URL` musí byť nastavené pred buildom.
- `Side Navigation` pre menu hlavičky nie je automaticky synchronizovaná s `Main Navigation`. Editor musí kopírovanie spustiť ručne iba pre položky, ktoré chce aktualizovať.

## Správa editorov

Nových editorov pridávame z admin panela v sekcii **Users**. Editorovi sa na email odošle pozvánka s odkazom na nastavenie hesla.

Zabudnuté heslo si editor obnoví z `/admin` cez možnosť **Zabudnuté heslo**. Ak editor stratí prístup k emailu, iný administrátor mu heslo nastaví priamo z panela. Ak stratia prístup všetci administrátori, správca databázy vymaže hash priamo v tabuľke `users`:

```sql
UPDATE users SET hash = NULL, salt = NULL
WHERE email = 'admin@kps.fei.tuke.sk';
```

## Návod pre editorov

Administračný panel je dostupný na `/admin`. Editor pracuje iba s obsahom, médiami a globálnymi nastaveniami; kód meniť nemusí.

### Lokalizácia

Pred úpravou dokumentu skontrolujeme aktívny jazyk v admin paneli. Predvolený jazyk je slovenčina (`sk`), druhý jazyk je angličtina (`en`). Lokalizované polia majú samostatnú hodnotu pre každý jazyk. Ak anglický obsah chýba, frontend zobrazí fallback obsah a používateľovi ukáže upozornenie o náhradnom jazyku.

### Stránky

Novú stránku vytvoríme v kolekcii **Pages**:

1. Vyplníme názov stránky.
2. Skontrolujeme alebo upravíme automaticky vygenerovaný slug.
3. V poli `Layout` vyskladáme obsah z blokov.
4. V bočnom paneli zapneme podľa potreby:
- omrvinkovú navigáciu,
- bočnú navigáciu,
- obsah stránky,
- výpis podstránok,
- sekciu Find More.
5. Skontrolujeme náhľad pre mobil, tablet a desktop.
6. Publikujeme dokument.

Stránky a články používajú koncepty, plánované publikovanie a verzie. Editor môže pripraviť zmeny bez okamžitého zverejnenia a v prípade chyby sa vrátiť k staršej verzii.

### Blokový editor

Obsah sa skladá z blokov podobne ako na weboch TUKE a FEI TUKE. Najčastejšie používané bloky sú:

- **Hero** — úvodná sekcia s textom a obrázkom alebo videom,
- **Heading**, **Section**, **Content**, **Flex Content** — štruktúra textu a stĺpcové rozloženia,
- **Image**, **Media Block**, **Gallery**, **Image Link** — médiá,
- **File Link** — odkazy na dokumenty a PDF,
- **Quick Links**, **Page Links**, **Button Link**, **Link Card**, **Compact Card** — navigačné odkazy,
- **Article Listing**, **Article Reference**, **Contact Reference**, **Subject Reference** — opätovné použitie dát z kolekcií,
- **Stats Block**, **Logo Grid**, **Feature Card**, **Icon Card**, **Icon Block**, **Notice Card**, **Bar List** — zvýraznené informácie a prehľadové prvky,
- **Form**, **Map**, **Calendar View**, **Event List**, **Newsletter**, **Table**, **Timeline**, **Testimonial**, **Document Preview** — interaktívne a dátové bloky.

Vnorené bloky v rich text editore používame iba tam, kde dávajú význam v toku textu. Editor zámerne skrýva niektoré bloky v hlbších úrovniach, napr. `latestArticles` a `newsletter` sa nepoužívajú ako malé inline komponenty vo vnútri layout blokov. Bloky určené na celé stránky nevkladáme do seba opakovane, aby nevznikla príliš hlboká a neprehľadná štruktúra.

### Hlavná navigácia a menu v hlavičke

Aplikácia má dve samostatné navigácie:

- **Main Navigation** určuje štruktúru webu. Používa sa pre omrvinkovú navigáciu, bočnú navigáciu na stránkach, výpis podstránok a kontext aktuálnej stránky.
- **Side Navigation** sa používa iba pre menu v hlavičke. Podporuje rovnaké typy položiek ako Main Navigation, ale najviac 4 úrovne vnorenia.

Ak chceme vytvoriť menu hlavičky z hlavnej navigácie, otvoríme globál **Side Navigation** a použijeme tlačidlo **Copy from main navigation**. V dialógu vyberieme konkrétne položky, ktoré chceme skopírovať. Vybraná položka číslo `N` z Main Navigation nahradí položku číslo `N` v Side Navigation; ak v Side Navigation na tej pozícii položka neexistuje, doplní sa na koniec. Nevybrané položky zostanú bez zmeny.

Toto nie je automatická synchronizácia. Keď sa Main Navigation neskôr zmení, editor musí opäť spustiť kopírovanie pre položky, ktoré chce aktualizovať, alebo ich upraviť ručne priamo v Side Navigation.

### Články, udalosti a newsletter

Články spravujeme v kolekcii **Articles**. Každý článok má kategóriu, dátum publikovania, titulný obrázok a vlastný obsah z blokov. Pri publikovaní článku alebo udalosti sa podľa nastavení odošle newsletter odberateľom, ktorí potvrdili email.

Odberatelia sa spravujú v kolekcii **Newsletter Subscriptions**. Systém používa potvrdzovací email, odhlasovací odkaz a čistenie nepotvrdených odberov cez plánovanú úlohu.

Príklad plánovanej úlohy na čistenie nepotvrdených odberov:

```bash
curl -X POST https://kps.fei.tuke.sk/api/newsletter/purge \
  -H "Authorization: Bearer <CRON_SECRET>"
```

### Kontakty, predmety a MAIS

Kontakty a predmety sú štruktúrované kolekcie, nie obyčajné textové stránky. Vďaka tomu ich môžeme zobrazovať v referenčných blokoch, vo vyhľadávaní, v archívoch a v sitemapách.

Importy z MAIS a starého webu spúšťame iba po zálohe databázy. Import môže vytvoriť alebo aktualizovať viacero dokumentov naraz. Po importe skontrolujeme najmä mená, diakritiku, priradenie vyučujúcich, slugy, fotografie a lokalizované texty.

### Médiá

Všetky obrázky, videá a dokumenty nahrávame cez kolekciu **Media**. Pri obrázkoch vypĺňame alternatívny text. Aplikácia generuje viacero veľkostí obrázkov a používa moderné formáty, aby mobilné zariadenia nesťahovali zbytočne veľké súbory.

### Kontrolné nástroje v admin paneli

V admin paneli sú dostupné dve servisné kontroly:

- **Check References** — pred zmazaním dokumentov hľadá, kde sa ešte používajú v kolekciách, globáloch, blokoch a lokalizovaných poliach.
- **Check Media Integrity** — kontroluje, či záznamy v kolekcii Media majú fyzicky dostupné súbory a vygenerované veľkosti v `public/media`.

Tieto nástroje používajú endpointy `/api/check-references` a `/api/check-media-integrity` a vyžadujú prihláseného používateľa. Pri väčšej databáze ich spúšťame mimo špičky.

## Konfigurácia aplikácie

### Globály v admin paneli (okamžité zmeny)

- **Nastavenia webu** — skratka a názov katedry, favicon, OG obrázok, GA4 identifikátor, SEO metadáta archívnych stránok
- **Hlavička** — logo, názov, odkaz na štúdium, popisky vyhľadávania, menu a jazykov
- **Päta** — logo, sociálne odkazy, stĺpce, kontaktné údaje, fakturačné údaje a spodné odkazy
- **Main Navigation** — štruktúra stránok pre omrvinky, bočné navigácie a podstránky
- **Side Navigation** — samostatná navigácia pre menu v hlavičke
- **Find More** — globálna sekcia odporúčaných odkazov na stránkach
- **MAIS nastavenia** — identifikátory portálu MAIS (fakulta, pracovisko, akademický rok, programy, semestre)
- **E-mailové šablóny** — predmety, úvodné texty a tlačidlá emailov odberu noviniek
- **Preklady rozhrania** — všetky popisky vrátane ARIA atribútov
- **Preklady článkov, kontaktov, predmetov, udalostí a blokov** — lokalizované popisky mimo samotného obsahu dokumentov

### V zdrojovom kóde (vyžaduje re-kompiláciu)

- **Dizajnové tokeny** — `tailwind.config.mjs`, sekcia `theme.extend.colors`. Token `primary` riadi všetky akcenty (aktuálne `#EAAA00`, FEI zlatá). Pri zmene primárnej farby skontrolujeme kontrast voči `primary-foreground` (WCAG 2.2 AA = 4.5:1).
- **PWA manifest** — `src/app/manifest.ts` (`name`, `short_name`, `description`, `start_url`, `theme_color`, `background_color`, `icons`)
- **Presmerovania** — `redirects.js`, registrované cez `next.config.js`. Pridávame záznamy s `source` (regex), `destination` a `permanent` (308 vs 307).
- **Bezpečnostné hlavičky a CSP** — `next.config.js`. Pri novom externom zdroji upravíme `Content-Security-Policy`.
- **Sitemapy a robots** — `next-sitemap.config.cjs` a routy v `src/app/[locale]/(frontend)/(sitemaps)/`.
- **Payload pluginy** — `src/plugins/index.ts` registruje redirects, SEO, form builder, search a kontrolu referencií.
- **Obrázkové veľkosti a lokálne úložisko** — `src/collections/Media.ts`; súbory sa ukladajú do `public/media`.

## Štruktúra projektu

Centrálnym konfiguračným súborom je `payload.config.ts` — registruje všetky kolekcie, globály, PostgreSQL adaptér, lokalizáciu (sk, en), Lexical editor a pluginy.

Next.js používa App Router so skupinami ciest:

- `src/app/(payload)/` — admin panel na `/admin` a API koncové body
  - `/api/search` — vyhľadávanie naprieč obsahom
  - `/api/scrape-pages`, `/api/scrape-articles`, `/api/scrape-contacts`, `/api/scrape-subjects`, `/api/scrape-navigation` — importy zo starého webu, FEI/TUKE zdrojov a MAIS
  - `/api/assign-subjects` — priradenie vyučujúcich ku predmetom
  - `/api/schedule/[maisId]` — rozvrhy z MAIS s 24h cache
  - `/api/newsletter/subscribe`, `/confirm`, `/unsubscribe`, `/unsubscribe-all`, `/purge` — odber, potvrdenie, odhlásenie a čistenie newslettera
  - `/api/copy-main-navigation-to-side` — výberové kopírovanie položiek z Main Navigation do Side Navigation
  - `/api/check-references`, `/api/check-media-integrity` — servisné kontroly admin panela
  - `/api/graphql`, `/api/graphql-playground` a `/api/[...slug]` — Payload API
- `src/app/[locale]/(frontend)/` — verejné stránky, archívy, sitemapy, preview routy, newsletter status stránky a locale fallback
- `src/collections/` — kolekcie: Pages, Media, Users, Articles, ArticleCategories, Contacts, ContactCategories, Subjects, SubjectTypes, StudyPrograms, CompletionTypes, ObligationTypes, Calendars, Events, NewsletterSubscriptions
- `src/globals/` — globálne konfigurácie: WebsiteSettings, Header, Footer, Main Navigation, Side Navigation, MaisSettings, FindMore, UiTranslations, ArticleTranslations, ContactTranslations, SubjectTranslations, EventTranslations, BlockTranslations, EmailTemplates
- `src/Header/`, `src/Footer/`, `src/Navigation/` — hlavička, päta, hlavná navigácia a navigácia menu hlavičky
- `src/blocks/` — obsahové bloky (rozloženie, text, médiá, formuláre, interaktívne, dátové, referenčné)
- `src/fields/` — zdieľané definície polí (Lexical, odkazy, sady blokov, inline bloky a obmedzenia vnárenia)
- `src/hooks/` — lifecycle hooky (unikátnosť slugov, metadáta, publikovanie, cache invalidácia)
- `src/plugins/` — SEO, vyhľadávanie, formuláre, presmerovania a kontrola referencií
- `src/search/` — transformácia dokumentov do vyhľadávacieho indexu
- `src/components/` — zdieľané frontendové a admin komponenty vrátane vyhľadávania, newslettera, cookie súhlasu, locale fallback hlásenia, kontrol referencií a médií
- `src/utilities/` — pomocné funkcie (extrakcia textu, metadáta, navigácia, slugy, URL, email a newsletter)
- `src/providers/` — React kontext (preklady rozhrania — `useUiTranslations`)
- `src/access/` — riadenie prístupu (verejné čítanie / iba editori / hybrid)
- `src/i18n/` — konfigurácia lokalizácie
- `src/middleware.ts` — detekcia jazyka, prepisovanie archívnych ciest
- `src/payload.config.ts` — centrálna konfigurácia CMS
- `src/payload-types.ts` — automaticky generované TypeScript typy (neupravovať)
- `src/migrations/` — história databázovej schémy. Po produkčnom nasadení migrácie spätne nemeníme.
- `public/blocks/` — SVG náhľady blokov v admin paneli
- `public/media/` — nahraté médiá a vygenerované veľkosti obrázkov
- `patches/` — patch-package záplaty aplikované po `npm install`
- `tests/int/` a `tests/e2e/` — integračné a Playwright testy

## Pridanie novej kolekcie

1. Vytvoríme `src/collections/NewCollection/index.ts` s poliami, prístupom a hookmi
2. Zaregistrujeme v `src/payload.config.ts` (pole `collections`)
3. Pridáme slug do `src/fields/linkCollections.ts` (ak má byť odkazovateľná)
4. Pridáme mapovanie URL do `src/utilities/getCollectionUrl.ts` (ak má frontendové stránky)
5. Pridáme do `seoPlugin` v `src/plugins/index.ts` (ak potrebuje SEO polia)
6. Pridáme do `searchPlugin` a aktualizujeme `src/search/beforeSync.ts` + `fieldOverrides.ts` (ak potrebuje vyhľadávanie)
7. Pridáme sadu blokov do `src/fields/contentBlocks.ts` (ak používa bloky)
8. Vytvoríme archívne komponenty v `src/app/[locale]/(frontend)/archive/`
9. Vytvoríme sitemap generátor a zaregistrujeme v `next-sitemap.config.cjs`
10. Aplikujeme `ensureUniqueSlug` hook a `slugField` (ak používa slugy)
11. Pridáme `livePreview` config a aktualizujeme `generatePreviewPath.ts`
12. Skontrolujeme servisné nástroje `check-references` a prípadné vzťahy v blokoch, aby zmazanie dokumentu neobišlo kontrolu referencií
13. `npm run generate:types && npm run generate:importmap`
14. `npx payload migrate:create nazov-migracie`

## Pridanie nového bloku

1. Vytvoríme `src/blocks/NewBlock/` s `config.ts` a `Component.tsx`. Pre klientskú interaktivitu pridáme `Component.client.tsx` s `'use client'`
2. Zaregistrujeme v `src/blocks/RenderBlocks.tsx` a v `src/fields/contentBlocks.ts`
3. Ak má byť dostupný ako inline blok v Lexical editore, pridáme do `src/fields/defaultLexical.ts`. Bloky obsahujúce vlastný Lexical editor nesmú povoliť samy seba (nekonečná rekurzia).
4. Ak blok nemá byť dostupný v hlbokom vnárení, upravíme `src/fields/blockLexical.ts` (`DEFAULT_INLINE_EXCLUDE_SLUGS` alebo `INLINE_EDITOR_DEPTH_CHAIN`)
5. Pridáme SVG náhľad do `public/blocks/`, aby editor blok vedel rozpoznať v admin paneli
6. `npm run generate:types && npm run generate:importmap`

## Pridanie nového jazyka

1. Pridáme kód do `locales` v `src/i18n/config.ts`
2. Pridáme do `localization.locales` v `src/payload.config.ts`
3. Importujeme preklady admin panela do `i18n.supportedLanguages` v `src/payload.config.ts`
4. Ak jazyk potrebuje odlišné URL pre archívy, pridáme mapovania do `archiveRewrites` v `src/middleware.ts` a do `rewrites` v `next.config.js`
5. Skompilujeme aplikáciu — Payload automaticky vytvorí migráciu so stĺpcami nového jazyka
6. Prekladové globály automaticky zobrazia polia nového jazyka v admin paneli

Každé lokalizované pole, prekladový globál a `hreflang` tag automaticky zahrnie nový jazyk. Žiadne zmeny v kolekciách ani komponentoch nie sú potrebné.

## Databázové migrácie

Payload spravuje schému databázy prostredníctvom migrácií.

```bash
# vygenerovanie migrácie po zmene schémy
npx payload migrate:create nazov-migracie

# manuálne spustenie čakajúcich migrácií
npm run migrate

# vrátenie poslednej migrácie (opakovaným spúšťaním viacerých)
npm run migrate:down

# RESET databázy (LEN VÝVOJ — vymaže všetko)
npm run migrate:fresh
```

Pri nasadení sa migrácie spúšťajú automaticky pred štartom aplikácie. Príkaz `migrate:fresh` používame **iba pri vývoji, nikdy v produkcii**.

Ak `npx payload migrate:create` vypíše „No schema changes detected“, znamená to, že aktuálny Payload config sa zhoduje s posledným migration snapshotom. Vtedy nevytvárame prázdnu migráciu, pokiaľ nepotrebujeme ručne dopísať dátovú opravu.

Pri ručných SQL opravách píšeme migrácie idempotentne (`IF EXISTS`, `IF NOT EXISTS`, kontrola stavu pred zmenou), pretože produkčná databáza môže byť po neúspešnom nasadení v čiastočne migrovanom stave.
