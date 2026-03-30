/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070b",
          900: "#090c12",
          800: "#0f141d",
          700: "#161e29",
        },
        neon: {
          cyan: "#00d5ff",
          violet: "#8a6bff",
          blue: "#0a7cff",
        },
      },
      boxShadow: {
        glow: "0 0 18px rgba(0, 213, 255, 0.22), 0 0 48px rgba(138, 107, 255, 0.16)",
      },
    },
  },
  plugins: [],
};

