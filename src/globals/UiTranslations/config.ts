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
              defaultValue: 'Niečo chýba.',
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
              defaultValue: 'Je nám ľúto, ale túto stránku nemôžeme nájsť. Na domovskej stránke nájdete veľa zaujímavých informácií.',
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
              defaultValue: 'Domov',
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
              defaultValue: 'Žiadne výsledky.',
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
              defaultValue: 'Stránky',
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
              defaultValue: 'Kontakt',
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
              defaultValue: 'Články',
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
              defaultValue: 'Predmety',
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
              defaultValue: 'Email: ',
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
              defaultValue: 'Tel.č.: ',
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
              defaultValue: 'Zobraziť viac',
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
              defaultValue: 'Zobraziť menej',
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
              defaultValue: 'Stiahnuť',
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
              defaultValue: 'Kopírovať',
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
              defaultValue: 'Skopírované!',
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
              defaultValue: 'Predchádzajúca',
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
              defaultValue: 'Nasledujúca',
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
              defaultValue: 'Načítava sa, čakajte prosím...',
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
              defaultValue: 'Niečo sa pokazilo.',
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
              defaultValue: 'Interná chyba servera',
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
              defaultValue: 'Toto pole je povinné',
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
          defaultValue: 'Táto webová stránka používa cookies',
          label: { en: 'Cookie banner title', sk: 'Nadpis cookie banneru' },
        },
        {
          name: 'cookieDescription',
          type: 'textarea',
          localized: true,
          defaultValue:
            'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.',
          label: { en: 'Cookie banner description', sk: 'Popis cookie banneru' },
        },
        {
          name: 'cookiePreferences',
          type: 'text',
          localized: true,
          defaultValue: 'Nastavenia cookies',
          label: { en: 'Preferences link', sk: 'Odkaz na nastavenia' },
        },
        {
          name: 'cookieDecline',
          type: 'text',
          localized: true,
          defaultValue: 'Odmietnuť',
          label: { en: 'Decline button', sk: 'Tlačidlo odmietnutia' },
        },
        {
          name: 'cookieAcceptAll',
          type: 'text',
          localized: true,
          defaultValue: 'Prijať všetky cookies',
          label: { en: 'Accept all button', sk: 'Tlačidlo prijatia všetkých' },
        },
        {
          name: 'cookieSave',
          type: 'text',
          localized: true,
          defaultValue: 'Uložiť nastavenia cookies',
          label: { en: 'Save preferences button', sk: 'Tlačidlo uloženia nastavení' },
        },
        {
          name: 'cookieEssentialTitle',
          type: 'text',
          localized: true,
          defaultValue: 'Nevyhnutné',
          label: { en: 'Essential category title', sk: 'Nadpis nevyhnutných cookies' },
        },
        {
          name: 'cookieEssentialDescription',
          type: 'textarea',
          localized: true,
          defaultValue:
            'Nevyhnutné cookies umožňujú základné funkcie a sú potrebné na správne fungovanie webovej stránky. Webová stránka bez týchto cookies nemôže správne fungovať.',
          label: { en: 'Essential category description', sk: 'Popis nevyhnutných cookies' },
        },
        {
          name: 'cookieAnalyticsTitle',
          type: 'text',
          localized: true,
          defaultValue: 'Analytické',
          label: { en: 'Analytics category title', sk: 'Nadpis analytických cookies' },
        },
        {
          name: 'cookieAnalyticsDescription',
          type: 'textarea',
          localized: true,
          defaultValue:
            'Analytické cookies sa používajú na sledovanie návštevníkov na rôznych webových stránkach. Tieto cookies využívajú tretie strany alebo vydavatelia na zobrazovanie personalizovaných reklám.',
          label: { en: 'Analytics category description', sk: 'Popis analytických cookies' },
        },
        {
          name: 'cookieMarketingTitle',
          type: 'text',
          localized: true,
          defaultValue: 'Marketingové',
          label: { en: 'Marketing category title', sk: 'Nadpis marketingových cookies' },
        },
        {
          name: 'cookieMarketingDescription',
          type: 'textarea',
          localized: true,
          defaultValue:
            'Marketingové cookies sa používajú a zdieľajú s tretími stranami na analytické a marketingové účely.',
          label: { en: 'Marketing category description', sk: 'Popis marketingových cookies' },
        },
        {
          name: 'cookieSettingsLabel',
          type: 'text',
          localized: true,
          defaultValue: 'Nastavenia cookies',
          label: { en: 'Footer cookie settings label', sk: 'Popisok nastavení cookies v päte' },
        },
        {
          name: 'privacyPolicyLabel',
          type: 'text',
          localized: true,
          defaultValue: 'Podmienky ochrany súkromia',
          label: { en: 'Footer privacy policy label', sk: 'Popisok podmienok súkromia v päte' },
        },
        ],
      },
      ],
    },
  ],
}
