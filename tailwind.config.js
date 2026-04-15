/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbff",
          100: "#d7f4fd",
          200: "#b4ecfb",
          300: "#7ce0f9",
          400: "#3dcef4",
          500: "#14b8e5",
          600: "#0994c0",
          700: "#0b769b",
          800: "#105f7c",
          900: "#134f67"
        }
      },
      boxShadow: {
        soft: "0 18px 45px -22px rgba(15, 23, 42, 0.45)"
      },
      backgroundImage: {
        "mesh-glow":
          "radial-gradient(circle at top left, rgba(20, 184, 229, 0.18), transparent 35%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.12), transparent 30%)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
