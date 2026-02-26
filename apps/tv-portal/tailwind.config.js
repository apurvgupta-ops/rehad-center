/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0066CC", light: "#3388DD", dark: "#004C99" },
        accent: "#00CC88",
        surface: { DEFAULT: "#1A1A2E", card: "#16213E", dark: "#0F0F23" },
      },
      fontSize: {
        "tv-xs": "1.25rem",
        "tv-sm": "1.5rem",
        "tv-base": "1.75rem",
        "tv-lg": "2.25rem",
        "tv-xl": "3rem",
        "tv-2xl": "4rem",
        "tv-3xl": "5rem",
      },
    },
  },
  plugins: [],
};
