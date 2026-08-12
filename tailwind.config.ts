import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070807",
        surface: "#101210",
        card: "#101210",
        primary: "#00E676",
        "primary-hover": "#18EF88",
        accent: "#00E676",
        ink: "#FFFFFF",
        panel: "#101210",
        muted: "#A9AEA9",
        line: "#292C29",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(0, 230, 118, 0.14)",
      },
      maxWidth: {
        content: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
