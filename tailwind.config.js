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
        'alabaster': '#FAFAFA',
        'charcoal': '#111827',
        'stone': '#78716c',
        'pearl': '#F5F5F5',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'consultancy': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'ios': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
}
