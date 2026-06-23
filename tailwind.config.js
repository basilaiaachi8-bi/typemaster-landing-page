/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        orangePrimary: "#F16718",
        orangeLight: "#FF9B62",
        blueDark: "#162542",
        blueLight: "#7B8BAD",
        grayBg: "#FAFAFA",
      },
      fontFamily: {
        barlow: ["Barlow", "sans-serif"],
      },
    },
  },
  plugins: [],
};
