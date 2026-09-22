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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        thirdary: 'var(--thirdary)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'button-hover': 'var(--button-hover)',
        'button-hero': 'var(--button-hero)',
        'button-hero-hover': 'var(--button-hero-hover)',
        'quick-stats-bg': 'var(--quick-stats-bg)',
        'bg-project-card': 'var(--bg-project-card)',
        'text-project-card': 'var(--text-project-card)',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      animation: {
        cursor: 'cursor 1s infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        cursor: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
