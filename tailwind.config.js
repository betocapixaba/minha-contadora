/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0F0A1F',
          900: '#160F2B',
          800: '#1E1638',
          700: '#2A2049'
        },
        violet: {
          400: '#B08CFF',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9'
        },
        mint: {
          400: '#4ADE80',
          500: '#22C55E'
        },
        coral: {
          400: '#FB7185',
          500: '#F43F5E'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(139, 92, 246, 0.55)'
      },
      keyframes: {
        pulseRing: {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' }
        }
      },
      animation: {
        pulseRing: 'pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite'
      }
    }
  },
  plugins: []
}
