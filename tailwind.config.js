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
        bgprimary: "rgba(37, 99, 235, 0.7)",
        primary: "#3B82F6",
        secondary: "rgb(255 255 255 / 0.5)",
      },
    },
  },
  plugins: [],
};
