import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const SubjectTranslations: GlobalConfig = {
  slug: 'subject-translations',
  label: { en: 'Subject Translations', sk: 'Preklady predmetov' },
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
          label: { en: 'Detail Page', sk: 'Detailná stránka' },
          fields: [
            {
              name: 'breadcrumb',
              type: 'text',
              localized: true,
              defaultValue: 'Predmety',
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
              admin: {
                description: {
                  en: 'Breadcrumb link text on subject detail page',
                  sk: 'Text odkazu v drobčekovej navigácii na detaile predmetu',
                },
              },
            },
            {
              name: 'credits',
              type: 'text',
              localized: true,
              defaultValue: 'kreditov',
              label: { en: 'Credits suffix', sk: 'Prípona kreditov' },
              admin: {
                description: {
                  en: 'Text after credit number in badge (e.g. "6 credits")',
                  sk: 'Text za počtom kreditov v odznaku (napr. "6 kreditov")',
                },
              },
            },
            {
              name: 'creditsShort',
              type: 'text',
              localized: true,
              defaultValue: 'kr.',
              label: { en: 'Credits (abbreviated)', sk: 'Kredity (skratka)' },
              admin: {
                description: {
                  en: 'Abbreviated credits suffix used on cards (e.g. "6 kr.")',
                  sk: 'Skrátená prípona kreditov používaná na kartičkách (napr. "6 kr.")',
                },
              },
            },
            {
              name: 'semesterWinter',
              type: 'text',
              localized: true,
              defaultValue: 'Zimný semester',
              label: { en: 'Winter semester', sk: 'Zimný semester' },
              admin: {
                description: {
                  en: 'Label for winter semester badge on detail page',
                  sk: 'Popis pre odznak zimného semestra na detaile',
                },
              },
            },
            {
              name: 'semesterSummer',
              type: 'text',
              localized: true,
              defaultValue: 'Letný semester',
              label: { en: 'Summer semester', sk: 'Letný semester' },
              admin: {
                description: {
                  en: 'Label for summer semester badge on detail page',
                  sk: 'Popis pre odznak letného semestra na detaile',
                },
              },
            },
            {
              name: 'semesterBoth',
              type: 'text',
              localized: true,
              defaultValue: 'Zimný + Letný semester',
              label: { en: 'Both semesters', sk: 'Oba semestre' },
              admin: {
                description: {
                  en: 'Label for both semesters badge on detail page',
                  sk: 'Popis pre odznak oboch semestrov na detaile',
                },
              },
            },
            {
              name: 'degree1',
              type: 'text',
              localized: true,
              defaultValue: '1. stupeň (Bc.)',
              label: { en: 'Degree level 1', sk: 'Stupeň 1' },
              admin: {
                description: {
                  en: 'Label for bachelor degree badge',
                  sk: 'Popis pre odznak bakalárskeho stupňa',
                },
              },
            },
            {
              name: 'degree2',
              type: 'text',
              localized: true,
              defaultValue: '2. stupeň (Ing.)',
              label: { en: 'Degree level 2', sk: 'Stupeň 2' },
              admin: {
                description: {
                  en: 'Label for master/engineering degree badge',
                  sk: 'Popis pre odznak inžinierskeho stupňa',
                },
              },
            },
            {
              name: 'degree3',
              type: 'text',
              localized: true,
              defaultValue: '3. stupeň (PhD.)',
              label: { en: 'Degree level 3', sk: 'Stupeň 3' },
              admin: {
                description: {
                  en: 'Label for doctoral degree badge',
                  sk: 'Popis pre odznak doktorandského stupňa',
                },
              },
            },
            {
              name: 'profileSubject',
              type: 'text',
              localized: true,
              defaultValue: 'Profilový predmet',
              label: { en: 'Profile Subject', sk: 'Profilový predmet' },
              admin: {
                description: {
                  en: 'Label for profile subject (PP) badge',
                  sk: 'Popis pre odznak profilového predmetu (PP)',
                },
              },
            },
            {
              name: 'furtherProfileSubject',
              type: 'text',
              localized: true,
              defaultValue: 'Ďalší profilový predmet',
              label: { en: 'Further Profile Subject', sk: 'Ďalší profilový predmet' },
              admin: {
                description: {
                  en: 'Label for further profile subject (DPP) badge',
                  sk: 'Popis pre odznak ďalšieho profilového predmetu (DPP)',
                },
              },
            },
            {
              name: 'studyProgramsHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Študijné programy',
              label: { en: 'Study Programs heading', sk: 'Nadpis študijných programov' },
              admin: {
                description: {
                  en: 'Section heading for study programs on detail page',
                  sk: 'Nadpis sekcie študijných programov na detaile',
                },
              },
            },
            {
              name: 'teachingInfoHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Informácie o výučbe',
              label: { en: 'Teaching Info heading', sk: 'Nadpis informácií o výučbe' },
              admin: {
                description: {
                  en: 'Section heading for teaching information on detail page',
                  sk: 'Nadpis sekcie informácií o výučbe na detaile',
                },
              },
            },
            {
              name: 'teachingFormLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Forma výučby',
              label: { en: 'Teaching Form label', sk: 'Popis formy výučby' },
              admin: {
                description: {
                  en: 'Field label for teaching form in teaching info section',
                  sk: 'Popis poľa formy výučby v sekcii informácií o výučbe',
                },
              },
            },
            {
              name: 'studyMethodLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Metóda štúdia',
              label: { en: 'Study Method label', sk: 'Popis metódy štúdia' },
              admin: {
                description: {
                  en: 'Field label for study method in teaching info section',
                  sk: 'Popis poľa metódy štúdia v sekcii informácií o výučbe',
                },
              },
            },
            {
              name: 'languageLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Jazyk',
              label: { en: 'Language label', sk: 'Popis jazyka' },
              admin: {
                description: {
                  en: 'Field label for language in teaching info section',
                  sk: 'Popis poľa jazyka v sekcii informácií o výučbe',
                },
              },
            },
            {
              name: 'weeklyHoursLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Hodiny za týždeň (denná)',
              label: { en: 'Weekly Hours label', sk: 'Popis hodín za týždeň' },
              admin: {
                description: {
                  en: 'Field label for weekly hours (full-time) in teaching info',
                  sk: 'Popis poľa hodín za týždeň (denná forma) v info o výučbe',
                },
              },
            },
            {
              name: 'semesterHoursLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Hodiny za semester (externá)',
              label: { en: 'Semester Hours label', sk: 'Popis hodín za semester' },
              admin: {
                description: {
                  en: 'Field label for semester hours (part-time) in teaching info',
                  sk: 'Popis poľa hodín za semester (externá forma) v info o výučbe',
                },
              },
            },
            {
              name: 'teachersHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Vyučujúci',
              label: { en: 'Teachers heading', sk: 'Nadpis vyučujúcich' },
              admin: {
                description: {
                  en: 'Section heading for teachers on detail page',
                  sk: 'Nadpis sekcie vyučujúcich na detaile',
                },
              },
            },
            {
              name: 'scheduleHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Rozvrh',
              label: { en: 'Schedule heading', sk: 'Nadpis rozvrhu' },
              admin: {
                description: {
                  en: 'Section heading for schedule on detail page',
                  sk: 'Nadpis sekcie rozvrhu na detaile',
                },
              },
            },
            {
              name: 'prerequisitesHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Podmieňujúce predmety',
              label: { en: 'Prerequisites heading', sk: 'Nadpis podmieňujúcich predmetov' },
              admin: {
                description: {
                  en: 'Section heading for prerequisites on detail page',
                  sk: 'Nadpis sekcie podmieňujúcich predmetov na detaile',
                },
              },
            },
            {
              name: 'learningOutcomesHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Výsledky vzdelávania',
              label: { en: 'Learning Outcomes heading', sk: 'Nadpis výsledkov vzdelávania' },
              admin: {
                description: {
                  en: 'Section heading for learning outcomes on detail page',
                  sk: 'Nadpis sekcie výsledkov vzdelávania na detaile',
                },
              },
            },
            {
              name: 'courseOutlineHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Stručná osnova predmetu',
              label: { en: 'Course Outline heading', sk: 'Nadpis osnovy predmetu' },
              admin: {
                description: {
                  en: 'Section heading for course outline on detail page',
                  sk: 'Nadpis sekcie osnovy predmetu na detaile',
                },
              },
            },
            {
              name: 'completionConditionsHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Podmienky na absolvovanie',
              label: {
                en: 'Completion Conditions heading',
                sk: 'Nadpis podmienok na absolvovanie',
              },
              admin: {
                description: {
                  en: 'Section heading for completion conditions on detail page',
                  sk: 'Nadpis sekcie podmienok na absolvovanie na detaile',
                },
              },
            },
            {
              name: 'recommendedLiteratureHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Odporúčaná literatúra',
              label: {
                en: 'Recommended Literature heading',
                sk: 'Nadpis odporúčanej literatúry',
              },
              admin: {
                description: {
                  en: 'Section heading for recommended literature on detail page',
                  sk: 'Nadpis sekcie odporúčanej literatúry na detaile',
                },
              },
            },
            {
              name: 'notesHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Poznámky',
              label: { en: 'Notes heading', sk: 'Nadpis poznámok' },
              admin: {
                description: {
                  en: 'Section heading for notes on detail page',
                  sk: 'Nadpis sekcie poznámok na detaile',
                },
              },
            },
            {
              name: 'gradeDistributionHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Hodnotenie',
              label: { en: 'Grade Distribution heading', sk: 'Nadpis hodnotenia' },
              admin: {
                description: {
                  en: 'Section heading for grade distribution on detail page',
                  sk: 'Nadpis sekcie hodnotenia na detaile',
                },
              },
            },
            {
              name: 'totalGradedStudentsLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Celkový počet hodnotených študentov',
              label: { en: 'Total Graded Students label', sk: 'Popis celkového počtu študentov' },
              admin: {
                description: {
                  en: 'Label before total graded students count in grade section',
                  sk: 'Popis pred počtom hodnotených študentov v sekcii hodnotenia',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Listing Page', sk: 'Výpisová stránka' },
          fields: [
            {
              name: 'listingHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Predmety',
              label: { en: 'Page heading', sk: 'Nadpis stránky' },
              admin: {
                description: {
                  en: 'Main heading and browser tab title on subject listing page',
                  sk: 'Hlavný nadpis a titulok záložky na výpise predmetov',
                },
              },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: 'Hľadať podľa názvu alebo kódu',
              label: { en: 'Search placeholder', sk: 'Placeholder vyhľadávania' },
              admin: {
                description: {
                  en: 'Placeholder text in the search input field',
                  sk: 'Zástupný text vo vyhľadávacom poli',
                },
              },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: 'Žiadne predmety.',
              label: { en: 'No results message', sk: 'Správa bez výsledkov' },
              admin: {
                description: {
                  en: 'Message shown when no subjects match the filters',
                  sk: 'Správa zobrazená keď žiadne predmety nezodpovedajú filtrom',
                },
              },
            },
            {
              name: 'programFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Študijný program',
              label: { en: 'Program filter label', sk: 'Popis filtra programu' },
              admin: {
                description: {
                  en: 'Label for the study program dropdown filter',
                  sk: 'Popis pre rozbaľovací filter študijného programu',
                },
              },
            },
            {
              name: 'completionTypeFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Typ ukončenia',
              label: { en: 'Completion Type filter label', sk: 'Popis filtra typu ukončenia' },
              admin: {
                description: {
                  en: 'Label for the completion type dropdown filter',
                  sk: 'Popis pre rozbaľovací filter typu ukončenia',
                },
              },
            },
            {
              name: 'subjectTypeFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Typ predmetu',
              label: { en: 'Subject Type filter label', sk: 'Popis filtra typu predmetu' },
              admin: {
                description: {
                  en: 'Label for the subject type dropdown filter',
                  sk: 'Popis pre rozbaľovací filter typu predmetu',
                },
              },
            },
            {
              name: 'obligationTypeFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Typ povinnosti',
              label: { en: 'Obligation Type filter label', sk: 'Popis filtra typu povinnosti' },
              admin: {
                description: {
                  en: 'Label for the obligation type dropdown filter',
                  sk: 'Popis pre rozbaľovací filter typu povinnosti',
                },
              },
            },
            {
              name: 'allOption',
              type: 'text',
              localized: true,
              defaultValue: 'Všetky',
              label: { en: 'All option', sk: 'Možnosť všetky' },
              admin: {
                description: {
                  en: 'Default "All" option in dropdown filters',
                  sk: 'Predvolená možnosť "Všetky" v rozbaľovacích filtroch',
                },
              },
            },
            {
              name: 'semesterFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Semester',
              label: { en: 'Semester filter label', sk: 'Popis filtra semestra' },
              admin: {
                description: {
                  en: 'Label for semester filter buttons',
                  sk: 'Popis pre tlačidlá filtra semestra',
                },
              },
            },
            {
              name: 'degreeFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Stupeň',
              label: { en: 'Degree filter label', sk: 'Popis filtra stupňa' },
              admin: {
                description: {
                  en: 'Label for degree filter buttons',
                  sk: 'Popis pre tlačidlá filtra stupňa',
                },
              },
            },
            {
              name: 'yearFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Ročník',
              label: { en: 'Year filter label', sk: 'Popis filtra ročníka' },
              admin: {
                description: {
                  en: 'Label for year filter buttons',
                  sk: 'Popis pre tlačidlá filtra ročníka',
                },
              },
            },
            {
              name: 'semesterWinterShort',
              type: 'text',
              localized: true,
              defaultValue: 'Zimný',
              label: { en: 'Winter (short)', sk: 'Zimný (skratka)' },
              admin: {
                description: {
                  en: 'Short label for winter semester filter button',
                  sk: 'Krátky popis pre tlačidlo filtra zimného semestra',
                },
              },
            },
            {
              name: 'semesterSummerShort',
              type: 'text',
              localized: true,
              defaultValue: 'Letný',
              label: { en: 'Summer (short)', sk: 'Letný (skratka)' },
              admin: {
                description: {
                  en: 'Short label for summer semester filter button',
                  sk: 'Krátky popis pre tlačidlo filtra letného semestra',
                },
              },
            },
            {
              name: 'semesterBothShort',
              type: 'text',
              localized: true,
              defaultValue: 'Oba',
              label: { en: 'Both (short)', sk: 'Oba (skratka)' },
              admin: {
                description: {
                  en: 'Short label for both semesters filter button',
                  sk: 'Krátky popis pre tlačidlo filtra oboch semestrov',
                },
              },
            },
            {
              name: 'degree1Short',
              type: 'text',
              localized: true,
              defaultValue: 'Bc.',
              label: { en: 'Degree 1 (short)', sk: 'Stupeň 1 (skratka)' },
              admin: {
                description: {
                  en: 'Short label for bachelor degree filter button',
                  sk: 'Krátky popis pre tlačidlo filtra bakalárskeho stupňa',
                },
              },
            },
            {
              name: 'degree2Short',
              type: 'text',
              localized: true,
              defaultValue: 'Ing.',
              label: { en: 'Degree 2 (short)', sk: 'Stupeň 2 (skratka)' },
              admin: {
                description: {
                  en: 'Short label for engineering degree filter button',
                  sk: 'Krátky popis pre tlačidlo filtra inžinierskeho stupňa',
                },
              },
            },
            {
              name: 'degree3Short',
              type: 'text',
              localized: true,
              defaultValue: 'PhD.',
              label: { en: 'Degree 3 (short)', sk: 'Stupeň 3 (skratka)' },
              admin: {
                description: {
                  en: 'Short label for doctoral degree filter button',
                  sk: 'Krátky popis pre tlačidlo filtra doktorandského stupňa',
                },
              },
            },
            {
              name: 'year1',
              type: 'text',
              localized: true,
              defaultValue: '1. ročník',
              label: { en: 'Year 1', sk: '1. ročník' },
              admin: {
                description: {
                  en: 'Label for 1st year filter button',
                  sk: 'Popis pre tlačidlo filtra 1. ročníka',
                },
              },
            },
            {
              name: 'year2',
              type: 'text',
              localized: true,
              defaultValue: '2. ročník',
              label: { en: 'Year 2', sk: '2. ročník' },
              admin: {
                description: {
                  en: 'Label for 2nd year filter button',
                  sk: 'Popis pre tlačidlo filtra 2. ročníka',
                },
              },
            },
            {
              name: 'year3',
              type: 'text',
              localized: true,
              defaultValue: '3. ročník',
              label: { en: 'Year 3', sk: '3. ročník' },
              admin: {
                description: {
                  en: 'Label for 3rd year filter button',
                  sk: 'Popis pre tlačidlo filtra 3. ročníka',
                },
              },
            },
            {
              name: 'year4',
              type: 'text',
              localized: true,
              defaultValue: '4. ročník',
              label: { en: 'Year 4', sk: '4. ročník' },
              admin: {
                description: {
                  en: 'Label for 4th year filter button',
                  sk: 'Popis pre tlačidlo filtra 4. ročníka',
                },
              },
            },
            {
              name: 'profileFilter',
              type: 'text',
              localized: true,
              defaultValue: 'Profilový predmet',
              label: { en: 'Profile filter label', sk: 'Popis filtra profilu' },
              admin: {
                description: {
                  en: 'Label for profile type filter buttons',
                  sk: 'Popis pre tlačidlá filtra typu profilu',
                },
              },
            },
            {
              name: 'profilePP',
              type: 'text',
              localized: true,
              defaultValue: 'Profilový',
              label: { en: 'Profile PP (short)', sk: 'Profilový (skratka)' },
              admin: {
                description: {
                  en: 'Short label for profile subject (PP) filter button',
                  sk: 'Krátky popis pre tlačidlo filtra profilového predmetu (PP)',
                },
              },
            },
            {
              name: 'profileDPP',
              type: 'text',
              localized: true,
              defaultValue: 'Ďalší prof.',
              label: { en: 'Profile DPP (short)', sk: 'Ďalší prof. (skratka)' },
              admin: {
                description: {
                  en: 'Short label for further profile subject (DPP) filter button',
                  sk: 'Krátky popis pre tlačidlo filtra ďalšieho prof. predmetu (DPP)',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
