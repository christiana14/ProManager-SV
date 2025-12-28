import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b1120",
        accent: "#2563eb",
        "bg-body": "#f3f4f6",
        "text-main": "#1f2937",
        "text-light": "#6b7280",
        border: "#e5e7eb",
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        gray: "#9ca3af",
        purple: "#8b5cf6",
        cyan: "#06b6d4",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        sidebar: "4px 0 15px rgba(0,0,0,0.1)",
        soft: "0 10px 30px -10px rgba(0, 0, 0, 0.1)",
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.5" }],
        sm: ["0.875rem", { lineHeight: "1.5" }],
      },
    },
  },
  plugins: [],
};
export default config;

