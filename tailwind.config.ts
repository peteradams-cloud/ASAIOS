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
        ink: "#141414",
        field: "#f4f0e8",
        signal: "#0f766e",
        ember: "#b45309",
        steel: "#334155"
      }
    }
  },
  plugins: []
};

export default config;
