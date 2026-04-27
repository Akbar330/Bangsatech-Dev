/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#42b883', // Vue-inspired, brand anchor
          dark: '#2d8f65', // hover/active states
          tint: '#f0faf5', // section bg tint, callout fills
        },
        dark: {
          DEFAULT: '#1a1a2e', // headings, navbar, footer
          accent: '#2c3e50', // body text, subheadings
        },
        light: {
          DEFAULT: '#f8fafb', // off-white
          pure: '#ffffff',
          muted: '#e2e8f0', // borders
        },
        charcoal: '#2c3e50',
        'pure-white': '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'count-up': 'countUp 2s ease-out forwards',
        'draw-line': 'drawLine 1.2s ease-in-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        drawLine: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 8px rgba(66, 184, 131, 0.4))' },
          '50%': { opacity: '0.8', filter: 'drop-shadow(0 0 2px rgba(66, 184, 131, 0.1))' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
