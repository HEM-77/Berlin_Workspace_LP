/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        berlin: {
          red: "#E4002B",
          "red-dark": "#C40025",
          ink: "#1A1A1A",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        heading: [
          "Inter Tight",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(15, 15, 15, 0.03), 0 4px 12px -6px rgba(15, 15, 15, 0.05)",
        "card-hover":
          "0 24px 44px -22px rgba(15, 15, 15, 0.16), 0 10px 22px -12px rgba(15, 15, 15, 0.08), 0 2px 8px -3px rgba(15, 15, 15, 0.05)",
        "tile-emerald":
          "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px -6px rgba(16,185,129,0.42)",
        "tile-blue":
          "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px -6px rgba(37,99,235,0.42)",
        "tile-red":
          "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px -6px rgba(228,0,43,0.42)",
        "tile-amber":
          "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px -6px rgba(217,119,6,0.42)",
        "tile-violet":
          "inset 0 1px 0 rgba(255,255,255,0.3), 0 8px 18px -6px rgba(124,58,237,0.42)",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "clip-reveal": {
          "0%": { clipPath: "inset(0 100% 0 0)" },
          "100%": { clipPath: "inset(0 0 0 0)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        "live-ping": {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "70%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "clip-reveal": "clip-reveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        breathe: "breathe 13s ease-in-out infinite",
        "live-ping": "live-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
}