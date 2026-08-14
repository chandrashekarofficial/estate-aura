import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-navy": "#101D32",
        "brand-blue": "#315B88",
        "brand-brown": "#80634B",
        "brand-tan": "#C8AF92",
        "brand-cream": "#F7F5F1",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      letterSpacing: {
        "tightest": "-0.055em",
      },
    },
  },
  plugins: [],
};

export default config;
