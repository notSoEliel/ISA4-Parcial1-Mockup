/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#F8FAFC",
          925: "#FAFBFD",
          900: "#FFFFFF",
          850: "#FFFFFF",
          800: "#F8FAFC",
          750: "#F1F5F9",
          700: "#E2E8F0",
        },
      },
      boxShadow: {
        soft: "0 14px 34px rgba(15, 23, 42, 0.07)",
        glow: "0 18px 45px rgba(15, 23, 42, 0.09)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
