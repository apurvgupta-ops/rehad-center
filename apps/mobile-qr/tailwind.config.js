/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0066CC", light: "#3388DD", dark: "#004C99" },
        accent: "#00CC88",
      },
    },
  },
  plugins: [],
};
