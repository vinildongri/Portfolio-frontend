import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./context/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        serifDisplay: ['"Fraunces"', "Georgia", "serif"],
        editorialSans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        editorialMono: ['"IBM Plex Mono"', "ui-monospace", "monospace"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        }
      },
      animation: {
        float: "float 3s ease-in-out infinite"
      },
      screens: {
        gt1000: "1000px" // greater than 1000px
      }
    }
  },
  plugins: []
};

export default config;
