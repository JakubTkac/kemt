import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'
import { sk } from '@payloadcms/translations/languages/sk'
import { en } from '@payloadcms/translations/languages/en'

import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { Navigation } from './Navigation/config'
import { ArticleCategories } from './collections/ArticleCategories'
import { Articles } from './collections/Articles'
import { ContactCategories } from './collections/ContactCategories'
import { Contacts } from './collections/Contacts'
import { CompletionTypes } from './collections/CompletionTypes'
import { SubjectTypes } from './collections/SubjectTypes'
import { ObligationTypes } from './collections/ObligationTypes'
import { StudyPrograms } from './collections/StudyPrograms'
import { Subjects } from './collections/Subjects'
import { Calendars } from './collections/Calendars'
import { Events } from './collections/Events'
import { MaisSettings } from './globals/MaisSettings/config'
import { ArticleTranslations } from './globals/ArticleTranslations/config'
import { ContactTranslations } from './globals/ContactTranslations/config'
import { SubjectTranslations } from './globals/SubjectTranslations/config'
import { UiTranslations } from './globals/UiTranslations/config'
import { FindMore } from './globals/FindMore/config'
import { WebsiteSettings } from './globals/WebsiteSettings/config'
import { EventTranslations } from './globals/EventTranslations/config'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'
import { emailAdapter } from './utilities/email'
import { NewsletterSubscriptions } from './collections/NewsletterSubscriptions'
import { EmailTemplates } from './globals/EmailTemplates/config'
import { BlockTranslations } from './globals/BlockTranslations/config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    components: {},
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  localization: {
    locales: [
      {
        code: 'sk',
        label: 'Slovenčina',
      },
      {
        code: 'en',
        label: 'English',
      },
    ],
    defaultLocale: 'sk',
    fallback: true,
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { sk, en },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
      max: 3,
    },
    push: true, // Enable auto schema push in development
    // push: process.env.NODE_ENV === 'development',
  }),
  collections: [
    Pages,
    Media,
    Users,
    ArticleCategories,
    Articles,
    ContactCategories,
    Contacts,
    CompletionTypes,
    SubjectTypes,
    ObligationTypes,
    StudyPrograms,
    Subjects,
    Calendars,
    Events,
    NewsletterSubscriptions,
  ],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [
    Header,
    Footer,
    Navigation,
    MaisSettings,
    ArticleTranslations,
    ContactTranslations,
    SubjectTranslations,
    UiTranslations,
    FindMore,
    WebsiteSettings,
    EventTranslations,
    EmailTemplates,
    BlockTranslations,
  ],
  ...(emailAdapter ? { email: emailAdapter } : {}),
  plugins,
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${process.env.CRON_SECRET}`
      },
    },
    tasks: [],
  },
})
