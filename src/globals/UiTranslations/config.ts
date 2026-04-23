import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const UiTranslations: GlobalConfig = {
  slug: 'ui-translations',
  label: { en: 'UI Translations', sk: 'Preklady UI' },
  access: {
    read: () => true,
    update: authenticated,
  },
  admin: {
    group: { en: 'Translations', sk: 'Preklady' },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Error Pages', sk: 'Chybové stránky' },
          fields: [
            {
              name: 'notFoundTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Niečo chýba.', en: 'Something is missing.' })[locale],
              label: { en: '404 title', sk: 'Nadpis 404' },
              admin: {
                description: {
                  en: 'Title shown on the 404 page below the number',
                  sk: 'Nadpis zobrazený na stránke 404 pod číslom',
                },
              },
            },
            {
              name: 'notFoundMessage',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.',
                  en: "Sorry, we can't find this page. You can find plenty of interesting information on the homepage.",
                })[locale],
              label: { en: '404 description', sk: 'Popis 404' },
              admin: {
                description: {
                  en: 'Description text shown on the 404 page',
                  sk: 'Popisný text zobrazený na stránke 404',
                },
              },
            },
            {
              name: 'notFoundButton',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Domov', en: 'Home' })[locale],
              label: { en: '404 button label', sk: 'Popis tlačidla 404' },
              admin: {
                description: {
                  en: 'Button label on the 404 page that links back to homepage',
                  sk: 'Popis tlačidla na stránke 404, ktoré odkazuje na domovskú stránku',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Search', sk: 'Vyhľadávanie' },
          fields: [
            {
              name: 'searchNoResults',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne výsledky.', en: 'No results.' })[locale],
              label: { en: 'No results message', sk: 'Správa bez výsledkov' },
              admin: {
                description: {
                  en: 'Message shown when search returns no results',
                  sk: 'Správa zobrazená keď vyhľadávanie nevráti žiadne výsledky',
                },
              },
            },
            {
              name: 'searchGroupPages',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Stránky', en: 'Pages' })[locale],
              label: { en: 'Pages group label', sk: 'Popis skupiny stránok' },
              admin: {
                description: {
                  en: 'Label for pages group in search results',
                  sk: 'Popis skupiny stránok vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchGroupContacts',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kontakt', en: 'Contacts' })[locale],
              label: { en: 'Contacts group label', sk: 'Popis skupiny kontaktov' },
              admin: {
                description: {
                  en: 'Label for contacts group in search results',
                  sk: 'Popis skupiny kontaktov vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchGroupArticles',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Články', en: 'Articles' })[locale],
              label: { en: 'Articles group label', sk: 'Popis skupiny článkov' },
              admin: {
                description: {
                  en: 'Label for articles group in search results',
                  sk: 'Popis skupiny článkov vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchGroupSubjects',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predmety', en: 'Subjects' })[locale],
              label: { en: 'Subjects group label', sk: 'Popis skupiny predmetov' },
              admin: {
                description: {
                  en: 'Label for subjects group in search results',
                  sk: 'Popis skupiny predmetov vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchGroupEvents',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Udalosti', en: 'Events' })[locale],
              label: { en: 'Events group label', sk: 'Popis skupiny udalostí' },
              admin: {
                description: {
                  en: 'Label for events group in search results',
                  sk: 'Popis skupiny udalostí vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchEmailPrefix',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Email: ', en: 'Email: ' })[locale],
              label: { en: 'Email prefix', sk: 'Predpona emailu' },
              admin: {
                description: {
                  en: 'Prefix before email address in search results',
                  sk: 'Predpona pred emailovou adresou vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchPhonePrefix',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Tel.č.: ', en: 'Phone: ' })[locale],
              label: { en: 'Phone prefix', sk: 'Predpona telefónu' },
              admin: {
                description: {
                  en: 'Prefix before phone number in search results',
                  sk: 'Predpona pred telefónnym číslom vo výsledkoch vyhľadávania',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Components', sk: 'Komponenty' },
          fields: [
            {
              name: 'galleryShowMore',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zobraziť viac', en: 'Show more' })[locale],
              label: { en: 'Gallery Show More', sk: 'Galéria Zobraziť viac' },
              admin: {
                description: {
                  en: 'Button label to expand gallery and show more images',
                  sk: 'Popis tlačidla na rozbalenie galérie a zobrazenie ďalších obrázkov',
                },
              },
            },
            {
              name: 'galleryShowLess',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zobraziť menej', en: 'Show less' })[locale],
              label: { en: 'Gallery Show Less', sk: 'Galéria Zobraziť menej' },
              admin: {
                description: {
                  en: 'Button label to collapse gallery and show fewer images',
                  sk: 'Popis tlačidla na zbalenie galérie a zobrazenie menej obrázkov',
                },
              },
            },
            {
              name: 'downloadLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Stiahnuť', en: 'Download' })[locale],
              label: { en: 'Download label', sk: 'Popis stiahnutia' },
              admin: {
                description: {
                  en: 'Fallback label for file download links when no label is set',
                  sk: 'Záložný popis pre odkazy na stiahnutie súborov keď nie je nastavený popis',
                },
              },
            },
            {
              name: 'copyLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kopírovať', en: 'Copy' })[locale],
              label: { en: 'Copy button label', sk: 'Popis tlačidla kopírovania' },
              admin: {
                description: {
                  en: 'Label for the copy-to-clipboard button on code blocks',
                  sk: 'Popis tlačidla kopírovania do schránky na blokoch kódu',
                },
              },
            },
            {
              name: 'copiedLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Skopírované!', en: 'Copied!' })[locale],
              label: { en: 'Copied confirmation', sk: 'Potvrdenie skopírovania' },
              admin: {
                description: {
                  en: 'Confirmation text shown after successful copy',
                  sk: 'Text potvrdenia zobrazený po úspešnom skopírovaní',
                },
              },
            },
            {
              name: 'paginationPrevious',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predchádzajúca', en: 'Previous' })[locale],
              label: { en: 'Pagination Previous', sk: 'Stránkovanie Predchádzajúca' },
              admin: {
                description: {
                  en: 'Label for previous page button in pagination',
                  sk: 'Popis tlačidla predchádzajúcej stránky v stránkovaní',
                },
              },
            },
            {
              name: 'paginationNext',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nasledujúca', en: 'Next' })[locale],
              label: { en: 'Pagination Next', sk: 'Stránkovanie Nasledujúca' },
              admin: {
                description: {
                  en: 'Label for next page button in pagination',
                  sk: 'Popis tlačidla nasledujúcej stránky v stránkovaní',
                },
              },
            },
            {
              name: 'paginationPage',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Strana', en: 'Page' })[locale],
              label: { en: 'Pagination Page', sk: 'Stránkovanie Strana' },
              admin: {
                description: {
                  en: 'Accessible prefix for individual page-number buttons (e.g. "Page 3"). Used by screen readers.',
                  sk: 'Prístupný prefix pre tlačidlá jednotlivých čísel stránok (napr. "Strana 3"). Používaný čítačkami obrazovky.',
                },
              },
            },
            {
              name: 'paginationAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Stránkovanie', en: 'Pagination' })[locale],
              label: { en: 'Pagination (aria-label)', sk: 'Stránkovanie (aria-label)' },
              admin: {
                description: {
                  en: 'Accessible label for the <nav> wrapper around pagination controls',
                  sk: 'Prístupný popis pre <nav> obal okolo prvkov stránkovania',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Locale', sk: 'Jazyk' },
          fields: [
            {
              name: 'localeFallbackMessage',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Tento obsah nie je dostupný v zvolenom jazyku. Zobrazuje sa v pôvodnom jazyku.',
                  en: 'This content is not available in the selected language. Showing in the original language.',
                })[locale],
              label: { en: 'Locale fallback message', sk: 'Správa o jazykovom návrate' },
              admin: {
                description: {
                  en: 'Toast message shown when content is not available in the requested language',
                  sk: 'Správa zobrazená keď obsah nie je dostupný v požadovanom jazyku',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Forms', sk: 'Formuláre' },
          fields: [
            {
              name: 'formLoading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Načítava sa, čakajte prosím...', en: 'Loading, please wait...' })[locale],
              label: { en: 'Loading message', sk: 'Správa o načítavaní' },
              admin: {
                description: {
                  en: 'Message shown while a form is being submitted',
                  sk: 'Správa zobrazená počas odosielania formulára',
                },
              },
            },
            {
              name: 'formError',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Niečo sa pokazilo.', en: 'Something went wrong.' })[locale],
              label: { en: 'Error message', sk: 'Chybová správa' },
              admin: {
                description: {
                  en: 'Generic error message when form submission fails',
                  sk: 'Všeobecná chybová správa keď sa odosielanie formulára nepodarí',
                },
              },
            },
            {
              name: 'formServerError',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Interná chyba servera', en: 'Internal server error' })[locale],
              label: { en: 'Server error message', sk: 'Správa o chybe servera' },
              admin: {
                description: {
                  en: 'Error message for server errors (HTTP 500)',
                  sk: 'Chybová správa pre chyby servera (HTTP 500)',
                },
              },
            },
            {
              name: 'formFieldRequired',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Toto pole je povinné', en: 'This field is required' })[locale],
              label: { en: 'Field required message', sk: 'Správa o povinnom poli' },
              admin: {
                description: {
                  en: 'Validation message shown when a required field is empty',
                  sk: 'Validačná správa zobrazená keď je povinné pole prázdne',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Cookies', sk: 'Cookies' },
          fields: [
            {
              name: 'cookieTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Táto webová stránka používa cookies', en: 'This website uses cookies' })[
                  locale
                ],
              label: { en: 'Cookie banner title', sk: 'Nadpis cookie banneru' },
            },
            {
              name: 'cookieDescription',
              type: 'textarea',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.',
                  en: 'We use cookies that help the website function and to track how you interact with it. We will only use cookies if you consent by clicking "Accept all cookies". You can also set individual cookie preferences.',
                })[locale],
              label: { en: 'Cookie banner description', sk: 'Popis cookie banneru' },
            },
            {
              name: 'cookiePreferences',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nastavenia cookies', en: 'Cookie preferences' })[locale],
              label: { en: 'Preferences link', sk: 'Odkaz na nastavenia' },
            },
            {
              name: 'cookieDecline',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odmietnuť', en: 'Decline' })[locale],
              label: { en: 'Decline button', sk: 'Tlačidlo odmietnutia' },
            },
            {
              name: 'cookieAcceptAll',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prijať všetky cookies', en: 'Accept all cookies' })[locale],
              label: { en: 'Accept all button', sk: 'Tlačidlo prijatia všetkých' },
            },
            {
              name: 'cookieSave',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Uložiť nastavenia cookies', en: 'Save cookie preferences' })[locale],
              label: { en: 'Save preferences button', sk: 'Tlačidlo uloženia nastavení' },
            },
            {
              name: 'cookieEssentialTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nevyhnutné', en: 'Essential' })[locale],
              label: { en: 'Essential category title', sk: 'Nadpis nevyhnutných cookies' },
            },
            {
              name: 'cookieEssentialDescription',
              type: 'textarea',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Nevyhnutné cookies umožňujú základné funkcie a sú potrebné na správne fungovanie webovej stránky. Webová stránka bez týchto cookies nemôže správne fungovať.',
                  en: 'Essential cookies enable basic functions and are necessary for the website to work properly. The website cannot function correctly without these cookies.',
                })[locale],
              label: { en: 'Essential category description', sk: 'Popis nevyhnutných cookies' },
            },
            {
              name: 'cookieAnalyticsTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Analytické', en: 'Analytics' })[locale],
              label: { en: 'Analytics category title', sk: 'Nadpis analytických cookies' },
            },
            {
              name: 'cookieAnalyticsDescription',
              type: 'textarea',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Analytické cookies sa používajú na sledovanie návštevníkov na rôznych webových stránkach. Tieto cookies využívajú tretie strany alebo vydavatelia na zobrazovanie personalizovaných reklám.',
                  en: 'Analytics cookies are used to track visitors across websites. These cookies are used by third parties or publishers to display personalized advertisements.',
                })[locale],
              label: { en: 'Analytics category description', sk: 'Popis analytických cookies' },
            },
            {
              name: 'cookieMarketingTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Marketingové', en: 'Marketing' })[locale],
              label: { en: 'Marketing category title', sk: 'Nadpis marketingových cookies' },
            },
            {
              name: 'cookieMarketingDescription',
              type: 'textarea',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Marketingové cookies sa používajú a zdieľajú s tretími stranami na analytické a marketingové účely.',
                  en: 'Marketing cookies are used and shared with third parties for analytics and marketing purposes.',
                })[locale],
              label: { en: 'Marketing category description', sk: 'Popis marketingových cookies' },
            },
            {
              name: 'cookieSettingsLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nastavenia cookies', en: 'Cookie settings' })[locale],
              label: { en: 'Footer cookie settings label', sk: 'Popisok nastavení cookies v päte' },
            },
            {
              name: 'privacyPolicyLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Podmienky ochrany súkromia', en: 'Privacy policy' })[locale],
              label: { en: 'Footer privacy policy label', sk: 'Popisok podmienok súkromia v päte' },
            },
          ],
        },
        {
          label: { en: 'Accessibility', sk: 'Prístupnosť' },
          fields: [
            // generic
            {
              name: 'closeAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zatvoriť', en: 'Close' })[locale],
              label: { en: 'Close (aria-label)', sk: 'Zatvoriť (aria-label)' },
            },
            {
              name: 'previousAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predchádzajúce', en: 'Previous' })[locale],
              label: { en: 'Previous (aria-label)', sk: 'Predchádzajúce (aria-label)' },
            },
            {
              name: 'nextAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nasledujúce', en: 'Next' })[locale],
              label: { en: 'Next (aria-label)', sk: 'Nasledujúce (aria-label)' },
            },
            {
              name: 'homeAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Domov', en: 'Home' })[locale],
              label: { en: 'Home (aria-label)', sk: 'Domov (aria-label)' },
            },
            {
              name: 'searchAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hľadať', en: 'Search' })[locale],
              label: { en: 'Search (aria-label)', sk: 'Hľadať (aria-label)' },
            },
            // navigation
            {
              name: 'mainMenuAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hlavná ponuka', en: 'Main menu' })[locale],
              label: { en: 'Main menu (aria-label)', sk: 'Hlavná ponuka (aria-label)' },
            },
            {
              name: 'siteMenuAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ponuka stránky', en: 'Site menu' })[locale],
              label: { en: 'Site menu (aria-label)', sk: 'Ponuka stránky (aria-label)' },
            },
            {
              name: 'menuAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ponuka', en: 'Menu' })[locale],
              label: { en: 'Menu (aria-label)', sk: 'Ponuka (aria-label)' },
            },
            {
              name: 'closeMenuAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zatvoriť ponuku', en: 'Close menu' })[locale],
              label: { en: 'Close menu (aria-label)', sk: 'Zatvoriť ponuku (aria-label)' },
            },
            {
              name: 'sectionNavigationAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Navigácia v sekcii', en: 'Section navigation' })[locale],
              label: {
                en: 'Section navigation (aria-label)',
                sk: 'Navigácia v sekcii (aria-label)',
              },
            },
            {
              name: 'breadcrumbAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Drobková navigácia', en: 'Breadcrumb' })[locale],
              label: { en: 'Breadcrumb (aria-label)', sk: 'Drobková navigácia (aria-label)' },
            },
            {
              name: 'tableOfContentsAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Obsah', en: 'Table of contents' })[locale],
              label: { en: 'Table of contents (aria-label)', sk: 'Obsah (aria-label)' },
            },
            {
              name: 'legalLinksAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Právne odkazy', en: 'Legal links' })[locale],
              label: { en: 'Legal links (aria-label)', sk: 'Právne odkazy (aria-label)' },
            },
            {
              name: 'socialMediaLinksAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odkazy na sociálne siete', en: 'Social media links' })[locale],
              label: {
                en: 'Social media links (aria-label)',
                sk: 'Odkazy na sociálne siete (aria-label)',
              },
            },
            {
              name: 'changeLanguageAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zmeniť jazyk', en: 'Change language' })[locale],
              label: { en: 'Change language (aria-label)', sk: 'Zmeniť jazyk (aria-label)' },
            },
            {
              name: 'externalLinkAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Externý odkaz (otvorí sa v novej karte)',
                  en: 'External link (opens in new tab)',
                })[locale],
              label: { en: 'External link (aria-label)', sk: 'Externý odkaz (aria-label)' },
            },
            // carousels / sliders
            {
              name: 'previousImageAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predchádzajúci obrázok', en: 'Previous image' })[locale],
              label: {
                en: 'Previous image (aria-label)',
                sk: 'Predchádzajúci obrázok (aria-label)',
              },
            },
            {
              name: 'nextImageAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nasledujúci obrázok', en: 'Next image' })[locale],
              label: { en: 'Next image (aria-label)', sk: 'Nasledujúci obrázok (aria-label)' },
            },
            {
              name: 'previousSlideAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predchádzajúca snímka', en: 'Previous slide' })[locale],
              label: {
                en: 'Previous slide (aria-label)',
                sk: 'Predchádzajúca snímka (aria-label)',
              },
            },
            {
              name: 'nextSlideAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nasledujúca snímka', en: 'Next slide' })[locale],
              label: { en: 'Next slide (aria-label)', sk: 'Nasledujúca snímka (aria-label)' },
            },
            {
              name: 'slideNavigationAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Navigácia snímok', en: 'Slide navigation' })[locale],
              label: { en: 'Slide navigation (aria-label)', sk: 'Navigácia snímok (aria-label)' },
            },
            {
              name: 'imageGalleryAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Galéria obrázkov', en: 'Image gallery' })[locale],
              label: { en: 'Image gallery (aria-label)', sk: 'Galéria obrázkov (aria-label)' },
            },
            {
              name: 'heroBannerAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hlavný banner', en: 'Hero banner' })[locale],
              label: { en: 'Hero banner (aria-label)', sk: 'Hlavný banner (aria-label)' },
            },
            {
              name: 'goToItemAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prejsť na položku', en: 'Go to item' })[locale],
              label: { en: 'Go to item prefix (aria-label)', sk: 'Prejsť na položku (aria-label)' },
              admin: {
                description: {
                  en: 'Used as prefix in dot navigation aria-label, e.g. "Go to item 3"',
                  sk: 'Použité ako prefix v aria-label bodkovej navigácie, napr. "Prejsť na položku 3"',
                },
              },
            },
            // media
            {
              name: 'playVideoAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prehrať video', en: 'Play video' })[locale],
              label: { en: 'Play video (aria-label)', sk: 'Prehrať video (aria-label)' },
            },
            {
              name: 'pauseVideoAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Pozastaviť video', en: 'Pause video' })[locale],
              label: { en: 'Pause video (aria-label)', sk: 'Pozastaviť video (aria-label)' },
            },
            // calendar
            {
              name: 'previousMonthAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predchádzajúci mesiac', en: 'Previous month' })[locale],
              label: {
                en: 'Previous month (aria-label)',
                sk: 'Predchádzajúci mesiac (aria-label)',
              },
            },
            {
              name: 'nextMonthAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nasledujúci mesiac', en: 'Next month' })[locale],
              label: { en: 'Next month (aria-label)', sk: 'Nasledujúci mesiac (aria-label)' },
            },
            // content
            {
              name: 'pageLinksAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odkazy na stránky', en: 'Page links' })[locale],
              label: { en: 'Page links (aria-label)', sk: 'Odkazy na stránky (aria-label)' },
            },
            {
              name: 'rssFeedAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'RSS kanál', en: 'RSS Feed' })[locale],
              label: { en: 'RSS feed (aria-label)', sk: 'RSS kanál (aria-label)' },
            },
            {
              name: 'rssFeedForAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'RSS kanál pre', en: 'RSS feed for' })[locale],
              label: { en: 'RSS feed for prefix (aria-label)', sk: 'RSS kanál pre (aria-label)' },
              admin: {
                description: {
                  en: 'Used as prefix, e.g. "RSS feed for News"',
                  sk: 'Použité ako prefix, napr. "RSS kanál pre Novinky"',
                },
              },
            },
            {
              name: 'statisticsAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Štatistiky', en: 'Statistics' })[locale],
              label: { en: 'Statistics (aria-label)', sk: 'Štatistiky (aria-label)' },
            },
            {
              name: 'contactCategoriesAriaLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kategórie kontaktov', en: 'Contact categories' })[locale],
              label: {
                en: 'Contact categories (aria-label)',
                sk: 'Kategórie kontaktov (aria-label)',
              },
            },
          ],
        },
        {
          label: { en: 'Newsletter', sk: 'Newsletter' },
          fields: [
            {
              name: 'newsletterHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prihláste sa na odber', en: 'Subscribe' })[locale],
              label: { en: 'Heading', sk: 'Nadpis' },
            },
            {
              name: 'newsletterDescription',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Dostávajte upozornenia o nových článkoch a udalostiach priamo do schránky.',
                  en: 'Get notifications about new articles and events straight to your inbox.',
                })[locale],
              label: { en: 'Description', sk: 'Popis' },
            },
            {
              name: 'newsletterEmailPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zadajte e-mail', en: 'Enter your email' })[locale],
              label: { en: 'Email placeholder', sk: 'Zástupný text e-mailu' },
            },
            {
              name: 'newsletterEmailLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'E-mailová adresa', en: 'Email address' })[locale],
              label: { en: 'Email field label', sk: 'Popisok poľa e-mail' },
            },
            {
              name: 'newsletterSubmit',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prihlásiť sa na odber', en: 'Subscribe' })[locale],
              label: { en: 'Submit button', sk: 'Tlačidlo odoslať' },
            },
            {
              name: 'newsletterScopeAll',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Všetky články', en: 'All articles' })[locale],
              label: { en: 'Scope: all articles', sk: 'Rozsah: všetky články' },
            },
            {
              name: 'newsletterScopeCategory',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Iba kategória {category}', en: 'Only category {category}' })[locale],
              label: {
                en: 'Scope: category (use {category})',
                sk: 'Rozsah: kategória (použite {category})',
              },
            },
            {
              name: 'newsletterConsentLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Súhlasím so spracovaním e-mailu na účely zasielania oznámení.',
                  en: 'I agree to my email being processed to send notifications.',
                })[locale],
              label: { en: 'GDPR consent label', sk: 'Popis GDPR súhlasu' },
            },
            {
              name: 'newsletterPrivacyLinkLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zásady ochrany osobných údajov', en: 'Privacy Policy' })[locale],
              label: { en: 'Privacy policy link', sk: 'Odkaz na zásady ochrany' },
            },
            {
              name: 'newsletterSuccess',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Skontrolujte si e-mail — pre dokončenie odberu je potrebné kliknúť na potvrdzovací odkaz.',
                  en: 'Check your email — click the confirmation link to complete your subscription.',
                })[locale],
              label: { en: 'Success message (new)', sk: 'Správa o úspechu (nová registrácia)' },
            },
            {
              name: 'newsletterResent',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Poslali sme vám nový potvrdzovací e-mail. Skontrolujte si schránku.',
                  en: 'We sent you a new confirmation email. Please check your inbox.',
                })[locale],
              label: {
                en: 'Success message (resent)',
                sk: 'Správa o úspechu (opätovné odoslanie)',
              },
            },
            {
              name: 'newsletterAlreadySubscribed',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Tento e-mail je už prihlásený na odber.',
                  en: 'This email is already subscribed.',
                })[locale],
              label: { en: 'Already subscribed message', sk: 'Správa už prihlásený' },
            },
            {
              name: 'newsletterThrottled',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Potvrdzovací e-mail sme vám poslali pred chvíľou. Skontrolujte si schránku, prípadne priečinok spam.',
                  en: 'We sent you a confirmation email a moment ago. Please check your inbox (and spam folder).',
                })[locale],
              label: { en: 'Throttled / cooldown message', sk: 'Správa o obmedzení frekvencie' },
            },
            {
              name: 'newsletterRateLimited',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Prekročili ste povolený počet pokusov. Skúste to prosím neskôr.',
                  en: 'Too many attempts. Please try again later.',
                })[locale],
              label: { en: 'Rate-limit message', sk: 'Správa o rate-limite' },
            },
            {
              name: 'newsletterError',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Niečo sa pokazilo. Skúste to prosím neskôr.',
                  en: 'Something went wrong. Please try again later.',
                })[locale],
              label: { en: 'Error message', sk: 'Chybová správa' },
            },
            {
              name: 'newsletterSubmitting',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odosielam…', en: 'Submitting…' })[locale],
              label: { en: 'Submitting state', sk: 'Stav odosielania' },
            },
            {
              name: 'newsletterConfirmedTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odber potvrdený', en: 'Subscription confirmed' })[locale],
              label: { en: 'Confirmed page title', sk: 'Nadpis stránky potvrdené' },
            },
            {
              name: 'newsletterConfirmedBody',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Ďakujeme! Odteraz budete dostávať naše oznámenia.',
                  en: 'Thank you! You will now receive our notifications.',
                })[locale],
              label: { en: 'Confirmed page body', sk: 'Text stránky potvrdené' },
            },
            {
              name: 'newsletterUnsubscribedTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odber zrušený', en: 'Unsubscribed' })[locale],
              label: { en: 'Unsubscribed page title', sk: 'Nadpis stránky odhlásené' },
            },
            {
              name: 'newsletterUnsubscribedBody',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Boli ste úspešne odhlásení z odberu.',
                  en: 'You have been successfully unsubscribed.',
                })[locale],
              label: { en: 'Unsubscribed page body', sk: 'Text stránky odhlásené' },
            },
            {
              name: 'newsletterUnsubAllPrompt',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Chcete odhlásiť aj všetky ostatné odbery s touto e-mailovou adresou?',
                  en: 'Would you also like to unsubscribe from all other newsletters tied to this email?',
                })[locale],
              label: { en: 'Unsubscribe-all prompt', sk: 'Výzva odhlásiť všetky' },
            },
            {
              name: 'newsletterUnsubAllButton',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odhlásiť všetky odbery', en: 'Unsubscribe from all' })[locale],
              label: { en: 'Unsubscribe-all button', sk: 'Tlačidlo odhlásiť všetky' },
            },
            {
              name: 'newsletterUnsubAllSuccess',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Odhlásili sme vás zo všetkých odberov.',
                  en: 'You have been unsubscribed from all newsletters.',
                })[locale],
              label: { en: 'Unsubscribe-all success', sk: 'Úspešné odhlásenie všetkých' },
            },
            {
              name: 'newsletterErrorTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Neplatný odkaz', en: 'Invalid link' })[locale],
              label: { en: 'Error page title', sk: 'Nadpis chybovej stránky' },
            },
            {
              name: 'newsletterErrorBody',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Tento odkaz je neplatný alebo vypršal.',
                  en: 'This link is invalid or has expired.',
                })[locale],
              label: { en: 'Error page body', sk: 'Text chybovej stránky' },
            },
          ],
        },
      ],
    },
  ],
}
