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
        background: {
          primary: "#0f0f0f",
          secondary: "#1a1a1a",
          tertiary: "#262626",
        },
        border: "#2a2a2a",
        accent: {
          DEFAULT: "#3b82f6",
          hover: "#2563eb",
        },
        status: {
          todo: "#6b7280",
          progress: "#f59e0b",
          complete: "#10b981",
        },
      },
    },
  },
  plugins: [],
};

export default config;
