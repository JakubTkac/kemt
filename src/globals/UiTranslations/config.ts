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
              name: 'notFoundMessage',
              type: 'text',
              localized: true,
              defaultValue: 'Táto stránka sa nenašla.',
              label: { en: '404 message', sk: 'Správa 404' },
              admin: {
                description: {
                  en: 'Message shown on the 404 page',
                  sk: 'Správa zobrazená na stránke 404',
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
      ],
    },
  ],
}
