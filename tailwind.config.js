/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      paper: "#f2efe8",
      ink: "#111111",
      muted: "#5c5a55",
      line: "#111111",
      red: "#e63b1f",
      green: "#1b4332",
      yellow: "#ffd23f",
      white: "#ffffff",
      transparent: "transparent",
    },
    fontFamily: {
      display: ["Anton", "Impact", "Arial Narrow", "sans-serif"],
      sans: ["Inter", "system-ui", "sans-serif"],
    },
    extend: {
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
      },
      animation: { marquee: "marquee 28s linear infinite" },
    },
  },
  plugins: [],
};
