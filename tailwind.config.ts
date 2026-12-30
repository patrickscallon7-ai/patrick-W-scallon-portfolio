import type { Config } from "tailwindcss";

/* Quiet editorial ivory. Hex values (not CSS variables) so opacity modifiers
 * such as bg-secondary/40 keep working. The same values are declared on :root
 * in globals.css for plain CSS. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        background: "#f6f4ef",
        foreground: "#0d0d0d",
        charcoal: "#2c2c2b",
        muted: { DEFAULT: "#66655f", foreground: "#66655f" },
        "muted-foreground": "#66655f",
        secondary: { DEFAULT: "#ebe8df", foreground: "#0d0d0d" },
        border: "rgba(13, 13, 13, 0.14)",
        input: "rgba(13, 13, 13, 0.14)",
        ring: "#0d0d0d",
        card: "#fbfaf7",
        surface: "#fbfaf7",
        ink: "#0d0d0d",
        line: "rgba(13, 13, 13, 0.14)",
        primary: { DEFAULT: "#0d0d0d", foreground: "#f6f4ef" },
      },
      fontFamily: {
        sans: ["'Inter Tight'", "'Helvetica Neue'", "Arial", "sans-serif"],
        display: ["'Inter Tight'", "'Helvetica Neue'", "Arial", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "'Times New Roman'", "serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "Menlo", "Consolas", "monospace"],
      },
      borderRadius: { lg: "0.75rem", md: "0.5rem", sm: "0.375rem" },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
