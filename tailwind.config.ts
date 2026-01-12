// tailwind.config.js

const { fontFamily } = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
    
	],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom colors for the theme
        'dark': 'rgb(2, 6, 23)', // deep dark blue almost black
        'dark-lighter': 'rgb(12, 17, 43)', // slightly lighter dark blue
        'primary-glow': 'rgb(255, 193, 7)', // A vibrant gold/yellow for accents
        'primary-glow-dark': 'rgb(204, 153, 0)', // Darker version of primary-glow
        'secondary-glow': 'rgb(147, 51, 234)', // A vibrant purple
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(-5px) translateX(5px)' },
          '50%': { transform: 'translateY(5px) translateX(-5px)' },
          '75%': { transform: 'translateY(-5px) translateX(5px)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '25%': { transform: 'translateY(5px) translateX(-5px)' },
          '50%': { transform: 'translateY(-5px) translateX(5px)' },
          '75%': { transform: 'translateY(5px) translateX(-5px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        'glow-pulse': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.7' },
          '50%': { transform: 'scale(1.03)', opacity: '1' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'fade-in-up': {
            '0%': { opacity: '0', transform: 'translateY(20px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-left': {
            '0%': { opacity: '0', transform: 'translateX(-20px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-in-right': {
            '0%': { opacity: '0', transform: 'translateX(20px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'bounce-in': {
          '0%, 20%, 40%, 60%, 80%, 100%': {
              transitionTimingFunction: 'cubic-bezier(0.215, 0.61, 0.355, 1)',
          },
          '0%': {
              opacity: '0',
              transform: 'scale3d(0.3, 0.3, 0.3)',
          },
          '20%': {
              transform: 'scale3d(1.1, 1.1, 1.1)',
          },
          '40%': {
              transform: 'scale3d(0.9, 0.9, 0.9)',
          },
          '60%': {
              opacity: '1',
              transform: 'scale3d(1.03, 1.03, 1.03)',
          },
          '80%': {
              transform: 'scale3d(0.97, 0.97, 0.97)',
          },
          '100%': {
              opacity: '1',
              transform: 'scale3d(1, 1, 1)',
          },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: 'float 4s ease-in-out infinite',
        'float-reverse': 'float-reverse 4s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse-slow': 'float-reverse 6s ease-in-out infinite',
        sparkle: 'sparkle 1.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glow-pulse 2s cubic-bezier(0.0, 0, 0.2, 1) infinite',
        'gradient': 'gradient-shift 8s ease infinite',
        'gradient-slow-reverse': 'gradient-shift 12s ease infinite reverse',

        // Scroll animations (will be controlled by JS for trigger)
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'fade-in-left': 'fade-in-left 0.6s ease-out forwards',
        'fade-in-right': 'fade-in-right 0.6s ease-out forwards',
        'bounce-in': 'bounce-in 0.8s ease-out forwards',
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...fontFamily.sans],
        // You might want to add a more bold/modern font from Google Fonts or similar
        // heading: ["Montserrat", "sans-serif"], 
      },
      boxShadow: {
        'glow': '0 0 15px rgba(255, 193, 7, 0.6), 0 0 30px rgba(255, 193, 7, 0.4)',
        'glow-sm': '0 0 8px rgba(255, 193, 7, 0.4)',
        'luxury': '0 10px 30px rgba(0, 0, 0, 0.3), 0 0 60px rgba(255, 193, 7, 0.2)',
        'card': '0 4px 15px rgba(0, 0, 0, 0.2), 0 0 5px rgba(255, 193, 7, 0.05)',
        'project': '0 8px 25px rgba(0, 0, 0, 0.3), 0 0 10px rgba(255, 193, 7, 0.1)',
        'project-glow': '0 8px 25px rgba(255, 193, 7, 0.3), 0 0 15px rgba(255, 193, 7, 0.2)',
        'gold': '0 0 20px rgba(255, 215, 0, 0.6)',
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
        'transform': 'transform',
        'colors': 'color, background-color, border-color, text-decoration-color, fill, stroke',
        'opacity': 'opacity',
        'shadow': 'box-shadow',
        'all': 'all',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};