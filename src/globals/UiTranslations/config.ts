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
              defaultValue: { sk: 'Niečo chýba.', en: 'Something is missing.' },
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
              defaultValue: { sk: 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.', en: 'Sorry, we can\'t find this page. You can find plenty of interesting information on the homepage.' },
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
              defaultValue: { sk: 'Domov', en: 'Home' },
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
              defaultValue: { sk: 'Žiadne výsledky.', en: 'No results.' },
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
              defaultValue: { sk: 'Stránky', en: 'Pages' },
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
              defaultValue: { sk: 'Kontakt', en: 'Contacts' },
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
              defaultValue: { sk: 'Články', en: 'Articles' },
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
              defaultValue: { sk: 'Predmety', en: 'Subjects' },
              label: { en: 'Subjects group label', sk: 'Popis skupiny predmetov' },
              admin: {
                description: {
                  en: 'Label for subjects group in search results',
                  sk: 'Popis skupiny predmetov vo výsledkoch vyhľadávania',
                },
              },
            },
            {
              name: 'searchEmailPrefix',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Email: ', en: 'Email: ' },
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
              defaultValue: { sk: 'Tel.č.: ', en: 'Phone: ' },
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
              defaultValue: { sk: 'Zobraziť viac', en: 'Show more' },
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
              defaultValue: { sk: 'Zobraziť menej', en: 'Show less' },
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
              defaultValue: { sk: 'Stiahnuť', en: 'Download' },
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
              defaultValue: { sk: 'Kopírovať', en: 'Copy' },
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
              defaultValue: { sk: 'Skopírované!', en: 'Copied!' },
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
              defaultValue: { sk: 'Predchádzajúca', en: 'Previous' },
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
              defaultValue: { sk: 'Nasledujúca', en: 'Next' },
              label: { en: 'Pagination Next', sk: 'Stránkovanie Nasledujúca' },
              admin: {
                description: {
                  en: 'Label for next page button in pagination',
                  sk: 'Popis tlačidla nasledujúcej stránky v stránkovaní',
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
              defaultValue: { sk: 'Načítava sa, čakajte prosím...', en: 'Loading, please wait...' },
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
              defaultValue: { sk: 'Niečo sa pokazilo.', en: 'Something went wrong.' },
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
              defaultValue: { sk: 'Interná chyba servera', en: 'Internal server error' },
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
              defaultValue: { sk: 'Toto pole je povinné', en: 'This field is required' },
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
          defaultValue: { sk: 'Táto webová stránka používa cookies', en: 'This website uses cookies' },
          label: { en: 'Cookie banner title', sk: 'Nadpis cookie banneru' },
        },
        {
          name: 'cookieDescription',
          type: 'textarea',
          localized: true,
          defaultValue: {
            sk: 'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.',
            en: 'We use cookies that help the website function and to track how you interact with it. We will only use cookies if you consent by clicking "Accept all cookies". You can also set individual cookie preferences.',
          },
          label: { en: 'Cookie banner description', sk: 'Popis cookie banneru' },
        },
        {
          name: 'cookiePreferences',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Nastavenia cookies', en: 'Cookie preferences' },
          label: { en: 'Preferences link', sk: 'Odkaz na nastavenia' },
        },
        {
          name: 'cookieDecline',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Odmietnuť', en: 'Decline' },
          label: { en: 'Decline button', sk: 'Tlačidlo odmietnutia' },
        },
        {
          name: 'cookieAcceptAll',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Prijať všetky cookies', en: 'Accept all cookies' },
          label: { en: 'Accept all button', sk: 'Tlačidlo prijatia všetkých' },
        },
        {
          name: 'cookieSave',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Uložiť nastavenia cookies', en: 'Save cookie preferences' },
          label: { en: 'Save preferences button', sk: 'Tlačidlo uloženia nastavení' },
        },
        {
          name: 'cookieEssentialTitle',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Nevyhnutné', en: 'Essential' },
          label: { en: 'Essential category title', sk: 'Nadpis nevyhnutných cookies' },
        },
        {
          name: 'cookieEssentialDescription',
          type: 'textarea',
          localized: true,
          defaultValue: {
            sk: 'Nevyhnutné cookies umožňujú základné funkcie a sú potrebné na správne fungovanie webovej stránky. Webová stránka bez týchto cookies nemôže správne fungovať.',
            en: 'Essential cookies enable basic functions and are necessary for the website to work properly. The website cannot function correctly without these cookies.',
          },
          label: { en: 'Essential category description', sk: 'Popis nevyhnutných cookies' },
        },
        {
          name: 'cookieAnalyticsTitle',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Analytické', en: 'Analytics' },
          label: { en: 'Analytics category title', sk: 'Nadpis analytických cookies' },
        },
        {
          name: 'cookieAnalyticsDescription',
          type: 'textarea',
          localized: true,
          defaultValue: {
            sk: 'Analytické cookies sa používajú na sledovanie návštevníkov na rôznych webových stránkach. Tieto cookies využívajú tretie strany alebo vydavatelia na zobrazovanie personalizovaných reklám.',
            en: 'Analytics cookies are used to track visitors across websites. These cookies are used by third parties or publishers to display personalized advertisements.',
          },
          label: { en: 'Analytics category description', sk: 'Popis analytických cookies' },
        },
        {
          name: 'cookieMarketingTitle',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Marketingové', en: 'Marketing' },
          label: { en: 'Marketing category title', sk: 'Nadpis marketingových cookies' },
        },
        {
          name: 'cookieMarketingDescription',
          type: 'textarea',
          localized: true,
          defaultValue: {
            sk: 'Marketingové cookies sa používajú a zdieľajú s tretími stranami na analytické a marketingové účely.',
            en: 'Marketing cookies are used and shared with third parties for analytics and marketing purposes.',
          },
          label: { en: 'Marketing category description', sk: 'Popis marketingových cookies' },
        },
        {
          name: 'cookieSettingsLabel',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Nastavenia cookies', en: 'Cookie settings' },
          label: { en: 'Footer cookie settings label', sk: 'Popisok nastavení cookies v päte' },
        },
        {
          name: 'privacyPolicyLabel',
          type: 'text',
          localized: true,
          defaultValue: { sk: 'Podmienky ochrany súkromia', en: 'Privacy policy' },
          label: { en: 'Footer privacy policy label', sk: 'Popisok podmienok súkromia v päte' },
        },
        ],
      },
      ],
    },
  ],
}
