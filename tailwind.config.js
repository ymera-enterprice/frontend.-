/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ymera-dark': '#1a1a2e', // Matches canvas background
        'ymera-accent': '#4ecdc4', // High-quality crystal color
        'ymera-medium': '#45b7d1', // Medium-quality crystal color
        'ymera-low': '#ff6b6b', // Low-quality crystal color
        'ymera-bg': '#0f3460', // Gradient background color
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};