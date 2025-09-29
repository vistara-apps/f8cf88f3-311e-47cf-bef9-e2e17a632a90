import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        // GlowUp AI Design System Colors
        primary: {
          DEFAULT: "hsl(315, 71%, 50%)", // Magenta
          50: "hsl(315, 71%, 95%)",
          100: "hsl(315, 71%, 90%)",
          200: "hsl(315, 71%, 80%)",
          300: "hsl(315, 71%, 70%)",
          400: "hsl(315, 71%, 60%)",
          500: "hsl(315, 71%, 50%)",
          600: "hsl(315, 71%, 40%)",
          700: "hsl(315, 71%, 30%)",
          800: "hsl(315, 71%, 20%)",
          900: "hsl(315, 71%, 10%)",
        },
        accent: {
          DEFAULT: "hsl(140, 60%, 50%)", // Green
          50: "hsl(140, 60%, 95%)",
          100: "hsl(140, 60%, 90%)",
          200: "hsl(140, 60%, 80%)",
          300: "hsl(140, 60%, 70%)",
          400: "hsl(140, 60%, 60%)",
          500: "hsl(140, 60%, 50%)",
          600: "hsl(140, 60%, 40%)",
          700: "hsl(140, 60%, 30%)",
          800: "hsl(140, 60%, 20%)",
          900: "hsl(140, 60%, 10%)",
        },
        bg: "hsl(0, 0%, 96%)", // Light gray background
        surface: "hsl(0, 0%, 100%)", // White surface
        "text-primary": "hsl(0, 0%, 15%)", // Dark gray text
        "text-secondary": "hsl(0, 0%, 45%)", // Medium gray text
      },
      fontSize: {
        // Typography scale
        display: ["3rem", { lineHeight: "1", letterSpacing: "-0.025em", fontWeight: "700" }],
        heading: ["2rem", { lineHeight: "1.2", letterSpacing: "-0.025em", fontWeight: "600" }],
        subheading: ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.025em", fontWeight: "500" }],
        body: ["1rem", { lineHeight: "1.6" }],
        caption: ["0.875rem", { lineHeight: "1.4" }],
      },
      spacing: {
        // Spacing scale
        xs: "0.25rem", // 4px
        sm: "0.5rem",  // 8px
        md: "0.75rem", // 12px
        lg: "1.25rem", // 20px
        xl: "2rem",   // 32px
      },
      borderRadius: {
        // Border radius scale
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px",
      },
      boxShadow: {
        // Shadow system
        card: "0 2px 8px hsla(0, 0%, 0%, 0.1)",
      },
      animation: {
        // Motion system
        "fade-in": "fadeIn 0.25s ease-in-out",
        "slide-up": "slideUp 0.25s ease-out",
        "scale-in": "scaleIn 0.15s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

