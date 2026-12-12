import typography from '@tailwindcss/typography';

// Colours are CSS variables (see src/styles/global.css) so the light "sticker book"
// and dark "after hours" themes swap in one place.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: v('paper'),
        card: v('card'),
        ink: v('ink'),
        ink2: v('ink-2'),
        muted: v('muted'),
        line: v('line'),
        soft: v('soft'),
        // Category sticker colours (same in both themes)
        smoking: '#ff6b35',
        cakes: '#ff8fb8',
        traybakes: '#ffb347',
        breads: '#f2c46d',
        cooking: '#6fa8ff',
        rubs: '#e6452e',
        sauces: '#7cc67a',
        tomato: '#e6452e',
        mustard: '#f5c242',
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sticker: '3px 4px 0 rgb(var(--line) / 1)',
        'sticker-lg': '5px 6px 0 rgb(var(--line) / 1)',
        lift: '0 18px 30px -18px rgb(var(--shadow) / 0.55)',
      },
      borderRadius: {
        blob: '1.4rem 1.1rem 1.5rem 1rem',
      },
      typography: () => ({
        sticker: {
          css: {
            '--tw-prose-body': 'rgb(var(--ink-2))',
            '--tw-prose-headings': 'rgb(var(--ink))',
            '--tw-prose-bold': 'rgb(var(--ink))',
            '--tw-prose-links': 'rgb(var(--ink))',
            '--tw-prose-counters': 'rgb(var(--ink))',
            '--tw-prose-bullets': '#e6452e',
            '--tw-prose-hr': 'rgb(var(--soft))',
            '--tw-prose-quotes': 'rgb(var(--ink-2))',
            '--tw-prose-quote-borders': '#f5c242',
            '--tw-prose-captions': 'rgb(var(--muted))',
            '--tw-prose-code': 'rgb(var(--ink))',
            '--tw-prose-pre-bg': 'rgb(var(--card))',
            '--tw-prose-th-borders': 'rgb(var(--line))',
            '--tw-prose-td-borders': 'rgb(var(--soft))',
          },
        },
      }),
    },
  },
  plugins: [typography],
};
