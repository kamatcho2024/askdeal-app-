import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1a1a2e",
        canvas: "#f7f5f0",
        signal: "#2f6f5e",
        signalDark: "#1d4a3e",
        amber: "#c97a2b",
        line: "#e2ddd2",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
