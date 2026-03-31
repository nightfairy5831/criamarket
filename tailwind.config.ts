import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#eef2ff",
          100: "#dbe4ff",
          200: "#bfcfff",
          300: "#93aeff",
          400: "#6384fc",
          500: "#3b5cf8",
          600: "#1e3ced",
          700: "#162cda",
          800: "#1825b1",
          900: "#0f172a",
          950: "#060a18",
        },
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12",
        },
        dark: {
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #1e3ced 0%, #3b5cf8 50%, #6384fc 100%)",
        "gradient-accent": "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fdba74 100%)",
        "gradient-hero": "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #162cda 100%)",
        "gradient-cta": "linear-gradient(135deg, #1e3ced 0%, #f97316 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
