import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@taigakilla/arcane-ui/dist/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        arcane: {
          dark: '#0F172A',
          darker: '#020617',
          blue: {
            DEFAULT: '#1E40AF',
            light: '#3B82F6',
            dark: '#1E3A8A',
          },
          gold: {
            DEFAULT: '#F59E0B',
            light: '#FCD34D',
            dark: '#D97706',
          },
          purple: '#8B5CF6',
          slate: {
            700: '#334155',
            800: '#1E293B',
            900: '#0F172A',
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
