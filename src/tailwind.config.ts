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
        inter: ["var(--font-inter)", "sans-serif"], // 👈 linked to next/font Inter
      },
      boxShadow: {
        "bottom-only": "0 4px 6px -1px rgba(0, 0, 0, 0.1)", // 👈 bottom
        "top-only": "0 -4px 6px -1px rgba(0, 0, 0, 0.1)",
        "left-only": "-4px 0 6px -1px rgba(0, 0, 0, 0.1)",
        "right-only": "4px 0 6px -1px rgba(0, 0, 0, 0.1)",
      },
    },
  },
  plugins: [],
};

export default config;
