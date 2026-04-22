/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1e3a5f",
        secondary: "#f59e0b",
        accent: "#10b981",
      },
    },
  },
  plugins: [],
};
