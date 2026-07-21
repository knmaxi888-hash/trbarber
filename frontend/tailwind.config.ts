const { fontFamily } = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#A6FF00",
          dark: "#84D400",
        },
        dark: {
          DEFAULT: "#090909",
          card: "#171717",
          lighter: "#1a1a1a",
        },
        light: {
          DEFAULT: "#F8F8F8",
          muted: "#CFCFCF",
        },
      },
      fontFamily: {
        heading: ["Bebas Neue", ...fontFamily.sans],
        sans: ["Poppins", ...fontFamily.sans],
        inter: ["Inter", ...fontFamily.sans],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(166,255,0,0.1)" },
          "100%": { boxShadow: "0 0 40px rgba(166,255,0,0.2)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
