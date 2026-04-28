import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f7f9fb",
        "surface-low": "#f0f4f7",
        "surface-lowest": "#ffffff",
        "surface-container": "#e8eff3",
        primary: "#0053db",
        "primary-dim": "#0048c1",
        "on-surface": "#2a3439",
        "on-surface-variant": "#566166",
        "on-primary": "#f8f7ff",
        "primary-container": "#dbe1ff",
        "secondary-container": "#d3e4fe",
        "on-secondary-container": "#435368",
        "tertiary-container": "#e3dbfd",
        "on-tertiary-container": "#514d68",
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        cloud: "0px 20px 40px rgba(42, 52, 57, 0.06)",
        "cloud-sm": "0px 10px 20px rgba(42, 52, 57, 0.03)",
      },
      borderRadius: {
        xl: "0.75rem",
      },
      letterSpacing: {
        display: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
