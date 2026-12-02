import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0091E3', soft: '#E6F4FD', dark: '#1E5B7F' },
        navy: '#01112B',
        surface: '#FAFAFA',
        ink: '#2B2B2B',
        muted: '#757575',
        line: '#D9D9D9',
        success: { DEFAULT: '#5BB85D', soft: '#EAF7EA' },
        danger: '#E5483B',
        gold: '#FBB916',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      borderRadius: { xl: '14px', '2xl': '20px' },
    },
  },
  plugins: [],
};

export default config;
