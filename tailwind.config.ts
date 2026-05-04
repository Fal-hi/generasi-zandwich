import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/app.vue',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0faf0',
          100: '#daf2da',
          200: '#b8e6b8',
          300: '#81C784',
          400: '#66BB6A',
          500: '#4CAF50',
          600: '#43A047',
          700: '#388E3C',
          800: '#2E7D32',
          900: '#1B5E20',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F5F5F5',
          subtle: '#FAFAFA',
        },
        content: {
          DEFAULT: '#1B1B1B',
          secondary: '#555555',
          tertiary: '#888888',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 2px 16px 0 rgba(0,0,0,0.06)',
        'card-hover': '0 8px 32px 0 rgba(76,175,80,0.12)',
      },
    },
  },
  plugins: [],
} satisfies Config
