/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#0066CC", light: "#3388DD", dark: "#004C99", 50: "#E6F0FF", 100: "#CCE0FF", 500: "#0066CC", 600: "#0052A3", 700: "#003D7A" },
        accent: { DEFAULT: "#00CC88", light: "#33D9A0", dark: "#009966" },
        sidebar: { DEFAULT: "#0F172A", hover: "#1E293B" },
      },
    },
  },
  plugins: [],
};
