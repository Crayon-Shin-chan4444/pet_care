import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#243033",
        muted: "#66777a",
        line: "#d9e2df",
        paper: "#fffdf8",
        soft: "#f3f8f3",
        mint: "#6db6a0",
        leaf: "#2f7b65",
        sun: "#f5b85b",
        rose: "#ef8f7a"
      },
      boxShadow: {
        soft: "0 18px 48px rgba(45, 75, 65, 0.16)"
      },
      fontFamily: {
        sans: ["Microsoft YaHei", "PingFang SC", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
