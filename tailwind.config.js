/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#050505',
          900: '#080808',
          850: '#0e0e10',
          800: '#141416',
          750: '#171717',
          700: '#1e1e24',
          600: '#2a2a32',
        },
        gold: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#F5B942', // primary accent
          500: '#E5A62D',
          600: '#D69B27', // secondary metallic
          700: '#B8811A',
          800: '#8F610E',
          900: '#684508',
        },
        whatsapp: {
          light: '#25D366',
          DEFAULT: '#25D366',
          dark: '#1EBE5D',
          deep: '#128C7E',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Cinzel', 'Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px -2px rgba(245, 185, 66, 0.35)',
        'gold-glow-lg': '0 0 35px -3px rgba(245, 185, 66, 0.45)',
        'gold-glow-sm': '0 0 10px -1px rgba(245, 185, 66, 0.25)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F5B942 0%, #D69B27 50%, #B8811A 100%)',
        'gold-gradient-hover': 'linear-gradient(135deg, #FFD269 0%, #E5A62D 50%, #C48B20 100%)',
        'dark-gradient': 'linear-gradient(180deg, #121214 0%, #080808 100%)',
      }
    },
  },
  plugins: [],
}
