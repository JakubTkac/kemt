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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predmety', en: 'Subjects' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'kreditov', en: 'credits' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'kr.', en: 'cr.' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zimný semester', en: 'Winter semester' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Letný semester', en: 'Summer semester' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zimný + Letný semester', en: 'Winter + Summer semester' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '1. stupeň (Bc.)', en: '1st degree (BSc.)' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '2. stupeň (Ing.)', en: '2nd degree (MSc.)' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '3. stupeň (PhD.)', en: '3rd degree (PhD.)' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Profilový predmet', en: 'Profile subject' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ďalší profilový predmet', en: 'Further profile subject' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Študijné programy', en: 'Study programs' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Informácie o výučbe', en: 'Teaching information' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Forma výučby', en: 'Teaching form' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Metóda štúdia', en: 'Study method' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Jazyk', en: 'Language' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hodiny za týždeň (denná)', en: 'Hours per week (full-time)' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hodiny za semester (externá)', en: 'Hours per semester (part-time)' })[
                  locale
                ],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Vyučujúci', en: 'Teachers' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Rozvrh', en: 'Schedule' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Podmieňujúce predmety', en: 'Prerequisites' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Výsledky vzdelávania', en: 'Learning outcomes' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Stručná osnova predmetu', en: 'Course outline' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Podmienky na absolvovanie', en: 'Completion conditions' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odporúčaná literatúra', en: 'Recommended literature' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Poznámky', en: 'Notes' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hodnotenie', en: 'Grade distribution' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Celkový počet hodnotených študentov', en: 'Total graded students' })[
                  locale
                ],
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
          label: { en: 'Schedule', sk: 'Rozvrh' },
          fields: [
            {
              name: 'scheduleDayLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'Deň', en: 'Day' })[locale],
              label: { en: 'Day column header', sk: 'Hlavička stĺpca dní' },
              admin: {
                description: {
                  en: 'Column header for the day name in the schedule table',
                  sk: 'Hlavička stĺpca s názvom dňa v tabuľke rozvrhu',
                },
              },
            },
            {
              name: 'scheduleTypeLecture',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prednáška', en: 'Lecture' })[locale],
              label: { en: 'Lecture type label', sk: 'Popis typu Prednáška' },
            },
            {
              name: 'scheduleTypeLab',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Laboratórne cvičenie', en: 'Lab' })[locale],
              label: { en: 'Lab type label', sk: 'Popis typu Laboratórne cvičenie' },
            },
            {
              name: 'scheduleTypeNumerical',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Numerické cvičenie', en: 'Numerical Exercise' })[locale],
              label: { en: 'Numerical exercise type label', sk: 'Popis typu Numerické cvičenie' },
            },
            {
              name: 'scheduleTypeSeminar',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Seminár', en: 'Seminar' })[locale],
              label: { en: 'Seminar type label', sk: 'Popis typu Seminár' },
            },
            {
              name: 'scheduleTypeProject',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Projektová práca', en: 'Project Work' })[locale],
              label: { en: 'Project work type label', sk: 'Popis typu Projektová práca' },
            },
            {
              name: 'scheduleLoadError',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nepodarilo sa načítať rozvrh', en: 'Failed to load schedule' })[locale],
              label: { en: 'Schedule load error', sk: 'Chyba načítania rozvrhu' },
              admin: {
                description: {
                  en: 'Error message when schedule API call fails',
                  sk: 'Chybová správa keď zlyhá načítanie rozvrhu z API',
                },
              },
            },
            {
              name: 'scheduleNotAvailable',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Rozvrh nie je k dispozícii', en: 'Schedule not available' })[locale],
              label: { en: 'Schedule not available', sk: 'Rozvrh nie je k dispozícii' },
              admin: {
                description: {
                  en: 'Message when no schedule data is returned',
                  sk: 'Správa keď nie sú dostupné žiadne dáta rozvrhu',
                },
              },
            },
            {
              name: 'scheduleNoClasses',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne hodiny v rozvrhu', en: 'No classes in schedule' })[locale],
              label: { en: 'No classes message', sk: 'Správa o žiadnych hodinách' },
              admin: {
                description: {
                  en: 'Message when schedule has no class entries',
                  sk: 'Správa keď rozvrh neobsahuje žiadne hodiny',
                },
              },
            },
            {
              name: 'scheduleSource',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zdroj', en: 'Source' })[locale],
              label: { en: 'Source label', sk: 'Popis zdroja' },
              admin: {
                description: {
                  en: 'Label before the MAIS Portal source link',
                  sk: 'Popis pred odkazom na MAIS Portál',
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Predmety', en: 'Subjects' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hľadať podľa názvu alebo kódu', en: 'Search by name or code' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne predmety.', en: 'No subjects found.' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Študijný program', en: 'Study program' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Typ ukončenia', en: 'Completion type' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Typ predmetu', en: 'Subject type' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Typ povinnosti', en: 'Obligation type' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Všetky', en: 'All' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Semester', en: 'Semester' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Stupeň', en: 'Degree' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ročník', en: 'Year' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zimný', en: 'Winter' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Letný', en: 'Summer' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'Oba', en: 'Both' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'Bc.', en: 'BSc.' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ing.', en: 'MSc.' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'PhD.', en: 'PhD.' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '1. ročník', en: '1st year' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '2. ročník', en: '2nd year' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '3. ročník', en: '3rd year' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: '4. ročník', en: '4th year' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Profilový predmet', en: 'Profile subject' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Profilový', en: 'Profile' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Ďalší prof.', en: 'Further prof.' })[locale],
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
