import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#080810",
        surface: "#0f0f1a",
        surface2: "#13131f",
        accent: "#C6FF3D",
        accent2: "#7b5cff",
      },
    },
  },
  plugins: [],
};
export default config;