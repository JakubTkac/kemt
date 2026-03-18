# Diplomová práca — Vývoj moderných webových aplikácií

## 1 Analytická časť

### 1.1 Moderné prístupy k tvorbe webových aplikácií

- 1.1.1 Monolitická vs. headless architektúra
- 1.1.2 Server-Side Rendering, Static Site Generation, Incremental Static Regeneration
- 1.1.3 React Server Components a ich vplyv na architektúru
- 1.1.4 Bloková kompozícia obsahu (block-based content modeling)
- 1.1.5 Typová bezpečnosť (TypeScript, Drizzle ORM)

### 1.2 UX/UI trendy v moderných webových aplikáciách

- 1.2.1 Aktuálne trendy v dizajne webových aplikácií
- 1.2.2 Responzívny dizajn a prístup mobile-first
- 1.2.3 Prístupnosť a štandardy WCAG

### 1.3 Redakčné systémy typu headless CMS

- 1.3.1 Princípy headless CMS
- 1.3.2 Payload CMS, Strapi, Sanity, Contentful, WordPress
- 1.3.3 Porovnanie vybraných riešení
  - tabulka
- 1.3.4 Zdôvodnenie výberu Payload CMS v3
  - lokalizácia, rozšíriteľnosť, integrácia s Next.js, typová bezpečnosť rozsirenie do buducna, scalability
### 1.4 Internacionalizácia webových aplikácií

- 1.4.1 Prístupy k viacjazyčnosti
- 1.4.2 Lokalizácia obsahu na úrovni CMS a frontend
- 1.4.3 Fallback stratégie

### 1.5 Dizajnové štandardy

- 1.5.1 Dizajnový manuál TUKE a vizuálna identita fakúlt
  - Zachovanie konzistencie s tuke.sk
- 1.5.2 Dizajnový systém — farebná paleta, typografia, komponenty

### 1.6 Automatizácia získavania dát z externých systémov

- 1.6.1 Web scraping — techniky a obmedzenia
- 1.6.2 Parsovanie HTML a mapovanie na dátové štruktúry
- 1.6.3 Cachovanie a synchronizácia externých dát

### 1.7 Analýza súčasného stavu webovej stránky katedry KPS

- 1.7.1 Popis existujúceho riešenia
- 1.7.2 Identifikované nedostatky a požiadavky na nové riešenie
- 1.7.3 Hostingová infraštruktúra TUKE - Plesk

---

## 2 Návrh webového portálu

### 2.1 Analýza požiadaviek

- 2.1.1 Funkčné požiadavky
  - vymysliet zvysok
- 2.1.2 Nefunkčné požiadavky
  - rozvrh, ... vymysliet zvysok
- 2.1.3 Požiadavky na integráciu s portálom MAIS
  - scraper predmety, rozvrhy, ... vymysliet zvysok

### 2.2 Návrh dátového modelu

- 2.2.1 ER diagram
- 2.2.2 Obsahové a Referenčné kolekcie
- 2.2.3 Globálne konfigurácie

### 2.3 Návrh blokového systému

- 2.3.1 Katalóg blokov a ich účel
- 2.3.2 Konfigurácia dostupných blokov
  - skladacie bloky z tuke.sk fei.tuke.sk,...
- 2.3.3 Vnáranie blokov a editor s blokmi
  - "vyskladanie" dalsich webstranok a navigacie

### 2.4 Návrh dizajnu a rozloženia

- 2.4.1 Wireframy hlavných stránok
- 2.4.2 Responzívne rozloženie
  - komponenty, navigacia

---

## 3 Implementácia

### 3.1 Konfigurácia a štruktúra projektu

- 3.1.1 Inicializácia Next.js a Payload CMS v jednom procese na serveri
- 3.1.2 Adresárová štruktúra a organizácia kódu
- 3.1.3 Konfigurácia PostgreSQL a build pipeline
  - orm pg drizzle

### 3.2 Implementácia dátového modelu v Payload CMS

- 3.2.1 Definícia kolekcií
- 3.2.2 Verziovanie, drafty a plánované publikovanie
- 3.2.3 Pluginy
  - seo vyhladavanie, scrapper
- 3.2.4 Hooky
  - automaticke seo vyplnanie, generovanie slugov, checkovanie dostupnisti slugu a regeneracia
- 3.2.5 Migrácie databázy a nasadzovanie schémy do produkcie

### 3.3 Implementácia frontendu

- 3.3.1 Dynamické smerovanie s lokalizáciou
- 3.3.2 Rozlozenie a Responzívny dizajn apliakacie
- 3.3.3 Renderovanie blokov
- 3.3.4 Renderovanie typov stránok
  - archive pre kolekcia ako tuke.sk, homepage, detail a listing pages, articles, zvysok

### 3.4 Zachovanie dizajnovej konzistencie s TUKE

- 3.4.1 Implementácia farebnej palety
- 3.4.2 Typografia a hierarchia nadpisov
- 3.4.3 Komponenty hlavičky a päty

### 3.5 Internacionalizácia

- 3.5.1 Lokalizovaný obsah v Payload CMS
- 3.5.2 Routing a prepínanie jazykov
- 3.5.3 Fallback stratégia

### 3.6 Integrácia s univerzitným systémom MAIS

- 3.6.1 Konfigurácia MAIS nastavení
- 3.6.2 Scraping predmetov
- 3.6.3 Scraping rozvrhov
- 3.6.4 Automatické priraďovanie vyučujúcich k predmetom

### 3.7 SEO a optimalizácia

- 3.7.1 Generovanie metadát
- 3.7.2 Generovanie sitemapy
- 3.7.3 Optimalizácia médií

---

## 4 Testovanie a optimalizácia

### 4.1 Testovanie funkčnosti

- 4.1.1 Testovanie v prostredí intranetu TUKE
- 4.1.2 Testovanie na rozličných zariadeniach (desktop, mobil)

### 4.2 Hodnotenie kvality (QoE)

- 4.2.1 Metodika prieskumu
  - SUS
- 4.2.2 Výsledky prieskumu medzi študentmi a pedagógmi
- 4.2.3 Lighthouse audit — výkon, prístupnosť, SEO
  - performance hodnotenie webov

### 4.3 Optimalizácia na základe výsledkov

- 4.3.1 Identifikované problémy a realizované úpravy
  - bugy najdenie pocas testovania
- 4.3.2 Porovnanie pred a po optimalizácii
  - najskor bez testovania len porovnanie

---

## Vyhodnotenie

## Záver
