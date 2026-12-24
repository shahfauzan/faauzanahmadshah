import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#121212',
        surface: 'rgba(255, 255, 255, 0.04)',
        'surface-hover': 'rgba(255, 255, 255, 0.08)',
        orange: {
          brand: '#FD6F00',
          deep: '#E46400',
          dark: '#984300',
          mid: '#CA5900',
          logo: '#FA6E00',
        },
        crimson: '#E60026',
        light: '#FEFEFE',
        soft: '#DFDFDF',
        muted: '#959595',
        subtle: '#707070',
        dim: '#575757',
      },
      fontFamily: {
        sans: ['Lato', 'system-ui', '-apple-system', 'sans-serif'],
        logo: ['K2D', 'Lato', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
        reading: '780px',
      },
      typography: {
        darkbrand: {
          css: {
            '--tw-prose-body': '#DFDFDF',
            '--tw-prose-headings': '#FEFEFE',
            '--tw-prose-lead': '#BABABA',
            '--tw-prose-links': '#FD6F00',
            '--tw-prose-bold': '#FEFEFE',
            '--tw-prose-counters': '#FD6F00',
            '--tw-prose-bullets': '#FD6F00',
            '--tw-prose-hr': 'rgba(255,255,255,0.1)',
            '--tw-prose-quotes': '#FEFEFE',
            '--tw-prose-quote-borders': '#FD6F00',
            '--tw-prose-captions': '#959595',
            '--tw-prose-code': '#FEFEFE',
            '--tw-prose-pre-code': '#FEFEFE',
            '--tw-prose-pre-bg': 'rgba(255,255,255,0.06)',
            fontFamily: 'Lato, system-ui, -apple-system, sans-serif',
            lineHeight: '1.75',
          },
        },
      },
    },
  },
  plugins: [typography],
};
