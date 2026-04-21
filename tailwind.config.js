/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      textColor: {
        DEFAULT: "#ffffff",
      },
      colors: {
        primary: "#3B82F6",
        secondary: "#FBBF24",
      },
    },
  },
  plugins: [],
};
