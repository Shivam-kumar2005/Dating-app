/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          500: '#ff4d6d',
          600: '#ff2d55'
        },
        purple: {
          600: '#7c3aed'
        }
      }
    },
  },
  plugins: [],
}