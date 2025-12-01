import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#060014", // Deep Cosmic Purple
          lighter: "#10002b", // Dark Purple
        },
        accent: {
          purple: "#9747FF",
          blue: "#00D8FF",
          pink: "#FF0080",
        },
      },
      fontFamily: {
        heading: ["var(--font-bebas-neue)", "sans-serif"],
        body: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(to bottom, #060014, #10002b)',
        'gradient-cosmic': 'linear-gradient(to right, #9747FF, #00D8FF)',
        'gradient-purple': 'linear-gradient(to right, #9747FF, #FF0080)',
      },
    },
  },
  plugins: [],
};
export default config;

