/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        medical: {
          primary: "#0D9488",
          background: "#F8FAFC",
          accent: "#4F46E5",
        },
      },
    },
  },
  plugins: [],
}

