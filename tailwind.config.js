/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sathiblue: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#bae0fd',
          300: '#7cc7fb',
          400: '#38a9f6',
          500: '#0e8de7',
          600: '#026fc5',
          700: '#0358a0',
          800: '#074c84',
          900: '#0c406e',
          950: '#082949',
        },
        sathigreen: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        sathisaffron: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      fontSize: {
        'senior-sm': '1.05rem',
        'senior-base': '1.25rem',
        'senior-lg': '1.5rem',
        'senior-xl': '1.875rem',
        'senior-2xl': '2.25rem',
      },
      boxShadow: {
        'senior-card': '0 4px 20px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'senior-active': '0 8px 30px rgba(14, 141, 231, 0.25)',
        'senior-glow': '0 0 35px rgba(16, 185, 129, 0.35)',
      }
    },
  },
  plugins: [],
}
