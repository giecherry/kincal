import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fffaf0",
        honey: "#f7c873",
        peach: "#f8aFA6",
        sage: "#9fbea8",
        skysoft: "#9fc7df",
        ink: "#243036"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(82, 57, 34, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
