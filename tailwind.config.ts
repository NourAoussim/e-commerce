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
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#fef7ee",
          100: "#fdedd6",
          200: "#f9d7ac",
          300: "#f4ba77",
          400: "#ee9240",
          500: "#ea761a",
          600: "#db5c10",
          700: "#b54410",
          800: "#903615",
          900: "#742f14",
          950: "#3f1508",
        },
        ink: {
          50: "#f6f6f5",
          100: "#e7e6e4",
          200: "#d1cfcb",
          300: "#b3b0a9",
          400: "#8f8b82",
          500: "#757169",
          600: "#615e57",
          700: "#504d47",
          800: "#45433e",
          900: "#3c3b37",
          950: "#1f1e1c",
        },
      },
    },
  },
  plugins: [],
};

export default config;
