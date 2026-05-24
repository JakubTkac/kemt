import tailwindcssAnimate from 'tailwindcss-animate'
import typography from '@tailwindcss/typography'

const SIDEBAR_MAX = '37.875rem'
const MAIN_COLUMN_MAX = '61.3125rem'
const SIDEBAR_COLUMN_WIDTH = 'calc(34.35% - 0.85875rem)'
const MAIN_COLUMN_WIDTH = 'calc(65.65% - 1.64125rem)'

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  // darkMode: ['selector', '[data-theme="dark"]'],
  plugins: [tailwindcssAnimate, typography],
  prefix: '',
  safelist: [
    'lg:col-span-3',
    'lg:col-span-4',
    'lg:col-span-6',
    'lg:col-span-8',
    'lg:col-span-9',
    'lg:col-span-12',
    'border-border',
    'bg-card',
    'border-error',
    'bg-error/30',
    'border-success',
    'bg-success/30',
    'border-warning',
    'bg-warning/30',
    'gap-sp-sm',
    'gap-sp-md',
    'gap-sp-lg',
    'gap-sp-xl',
    'gap-section',
    'gap-section-lg',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        '2xl': '2rem',
        DEFAULT: '1rem',
        lg: '2rem',
        md: '2rem',
        sm: '1rem',
        xl: '2rem',
      },
      screens: {
        '2xl': '96rem',
        lg: '64rem',
        md: '48rem',
        sm: '40rem',
        xl: '80rem',
      },
    },
    extend: {
      // Works with ALL Tailwind utilities: p-, m-, gap-, w-, h-, min-h-, max-w-, etc.
      spacing: {
        // horizontal padding scale
        // Usage: px-px-xs, px-px, px-px-lg, etc.
        'px-xs': '0.75rem',       // 12px
        'px-sm': '1rem',          // 16px — matches container px-4
        px: '1.25rem',            // 20px — default card/block padding
        'px-md': '1.5rem',        // 24px
        'px-lg': '2rem',          // 32px — large cards, collapsible body
        'px-xl': '2.5rem',        // 40px

        // vertical padding scale
        // Usage: py-py-xs, py-py, py-py-lg, etc.
        'py-xs': '0.5rem',        //  8px
        'py-sm': '0.75rem',       // 12px
        py: '1rem',               // 16px — default card vertical padding
        'py-md': '1.25rem',       // 20px
        'py-lg': '1.5rem',        // 24px
        'py-xl': '2.5rem',        // 40px — section vertical rhythm

        // gap / margin scale
        // Usage: gap-sp-xs, gap-sp, mb-sp-lg, etc.
        'sp-xs': '0.75rem',       // 12px
        'sp-sm': '1rem',          // 16px
        sp: '1.25rem',            // 20px
        'sp-md': '1.5rem',        // 24px
        'sp-lg': '2rem',          // 32px
        'sp-xl': '2.5rem',        // 40px

        // Section vertical rhythm
        section: '2.5rem',        // 40px
        'section-lg': '4rem',     // 64px
        'page-title-offset': '3.5rem', // 56px
        'anchor-offset': '1.375rem', // 22px
        'sidebar-content-gap': '2.5rem', // 40px
        'sidebar-sticky-top': '0.375rem', // 6px
        'nav-item-gap': '0.125rem', // 2px
        'toc-item-gap': '0.25rem', // 4px
        'header-logo': '4.75rem', // 76px
        'header-item-gap': '0.625rem', // 10px
        'footer-logo': '6rem', // 96px
        'footer-accent': '0.5rem', // 8px
        'footer-bottom-y': '2.4375rem', // 39px
        'scroll-top-mobile': '2.25rem', // 36px

        // element size scale
        'element-xs': '2.5rem',   // 40px
        'element-sm': '3.5rem',   // 56px
        element: '3.75rem',       // 60px
        'element-md': '5rem',     // 80px
        'element-lg': '6.25rem',  // 100px
        'element-xl': '10rem',    // 160px
        'element-2xl': '16rem',   // 256px
        'sidebar-max': SIDEBAR_MAX, // 606px
        'main-column-max': MAIN_COLUMN_MAX, // 981px

        // accent border indent
        'accent-indent': '0.75rem', // 12px

        // semantic aliases
        'avatar-sm': '3.75rem',   // = element
        avatar: '5rem',           // = element-md
        'avatar-lg': '6.25rem',   // = element-lg
        'icon-circle': '3.5rem',  // = element-sm
      },
      // border width scale
      //  Usage: border-bw-thin, border-bw-medium, border-l-bw-thick, etc.
      borderWidth: {
        'bw-thin': '1px',
        'bw-medium': '2px',
        'bw-thick': '4px',
        'bw-extra': '8px',
      },
      // icon sizes
      size: {
        'icon-xs': '1rem',        // 16px
        'icon-sm': '1.25rem',     // 20px
        icon: '1.5rem',           // 24px
        'icon-lg': '1.75rem',     // 28px
      },
      gridTemplateColumns: {
        'content-sidebar': `minmax(0, min(${SIDEBAR_MAX}, ${SIDEBAR_COLUMN_WIDTH})) minmax(0, min(${MAIN_COLUMN_MAX}, ${MAIN_COLUMN_WIDTH}))`,
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        primary: {
          DEFAULT: '#EAAA00',
          foreground: '#000000',
        },
        secondary: {
          DEFAULT: '#E8E8E8',
          foreground: '#000000',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          foreground: '#000000',
        },
        overlay: 'rgba(0, 0, 0, 0.4)',
        dark: {
          DEFAULT: '#333333',
          deep: '#222222',
        },

        link: {
          DEFAULT: '#104B98',
          hover: '#0a3268',
        },

        // base pallenete
        red: '#EF4444',
        blue: '#3B82F6',
        green: '#22C55E',
        purple: '#8B5CF6',
        pink: '#F9A8D4',
        yellow: '#FACC15',
        cyan: '#06B6D4',
        orange: '#F97316',

        // Payload / shadcn variable-based tokens
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        background: 'hsl(var(--background))',
        border: 'hsla(var(--border))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        foreground: 'hsl(var(--foreground))',
        input: 'hsl(var(--input))',
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        ring: 'hsl(var(--ring))',
        success: 'hsl(var(--success))',
        error: 'hsl(var(--error))',
        warning: 'hsl(var(--warning))',
      },
      fontFamily: {
        mono: ['var(--font-geist-mono)'],
        sans: ['var(--font-onest)', 'sans-serif'],
      },
      // consistent text sizing across all blocks
      // Usage: text-block-xs, text-block-title, text-block-heading, etc.
      fontSize: {
        'block-xs': ['0.75rem', { lineHeight: '1rem' }],          // 12px — meta, labels
        'block-sm': ['0.875rem', { lineHeight: '1.25rem' }],      // 14px — descriptions
        'block-base': ['1rem', { lineHeight: '1.5rem' }],         // 16px — body text
        'block-md': ['1.125rem', { lineHeight: '1.75rem' }],      // 18px — emphasized body
        'block-lg': ['1.25rem', { lineHeight: '1.75rem' }],       // 20px — card titles
        'block-xl': ['1.375rem', { lineHeight: '1.8rem' }],       // 22px — default content / admin base
        'block-2xl': ['1.5rem', { lineHeight: '2rem' }],          // 24px
        'block-3xl': ['1.75rem', { lineHeight: '2.25rem' }],      // 28px
        'block-4xl': ['1.875rem', { lineHeight: '2.25rem' }],     // 30px — section headings
        'block-5xl': ['2rem', { lineHeight: '2.5rem' }],          // 32px
        'block-6xl': ['2.25rem', { lineHeight: '2.75rem' }],      // 36px
        'block-7xl': ['2.625rem', { lineHeight: '3rem' }],        // 42px
        'page-title': ['2.4375rem', { lineHeight: '1.2' }],        // 39px
        'header-text': ['1rem', { lineHeight: '1rem' }],           // 16px
        'footer-heading': ['0.8rem', { lineHeight: '1rem' }],      // 12.8px
        'footer-body': ['1rem', { lineHeight: '1.5rem' }],         // 16px
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      typography: () => ({
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'hsl(var(--foreground))',
              '--tw-prose-headings': 'hsl(var(--foreground))',
              '--tw-prose-links': 'hsl(var(--foreground))',
              '--tw-prose-bold': 'hsl(var(--foreground))',
              '--tw-prose-counters': 'hsl(var(--foreground))',
              '--tw-prose-bullets': 'hsl(var(--foreground))',
              color: 'hsl(var(--foreground))',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: { fontSize: '2.5rem' },
              h2: { fontSize: '1.25rem', fontWeight: 600 },
            },
          ],
        },
        md: {
          css: [
            {
              h1: { fontSize: '3.5rem' },
              h2: { fontSize: '1.5rem' },
            },
          ],
        },
      }),
    },
  },
}

export default config
