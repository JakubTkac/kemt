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
import { SideNavigation } from './Navigation/sideNavigation'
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
const databaseConnectionTimeoutMillis = Number(process.env.DATABASE_CONNECTION_TIMEOUT_MS || 5000)
const databaseIdleTimeoutMillis = Number(process.env.DATABASE_IDLE_TIMEOUT_MS || 10000)
const databaseStatementTimeoutMillis = Number(process.env.DATABASE_STATEMENT_TIMEOUT_MS || 60000)
const databaseIdleInTransactionSessionTimeoutMillis = Number(
  process.env.DATABASE_IDLE_IN_TRANSACTION_SESSION_TIMEOUT_MS || 30000,
)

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
  editor: defaultLexical,

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
      connectionTimeoutMillis: databaseConnectionTimeoutMillis,
      idleTimeoutMillis: databaseIdleTimeoutMillis,
      idle_in_transaction_session_timeout: databaseIdleInTransactionSessionTimeoutMillis,
      max: 3,
      statement_timeout: databaseStatementTimeoutMillis,
    },
    //ALTER ROLE your_db_user SET idle_in_transaction_session_timeout = '30s';
    // ALTER ROLE your_db_user SET statement_timeout = '60s';
    // add to prod DB -> helps when server crashed during create/update -> kills poisoned stuck pools
    // that blocks future updates of certain collection (id page that failed)
    push: process.env.NODE_ENV === 'development',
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
    SideNavigation,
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
        // allow logged in users to execute this endpoint
        if (req.user) return true
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${process.env.CRON_SECRET}`
      },
    },
    tasks: [],
  },
})
