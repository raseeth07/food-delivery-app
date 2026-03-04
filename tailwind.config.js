/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backdropBlur: {
        xs: '2px',
      },
      colors: {
        white: "#d4af37", // Redirect white to gold to avoid light text
        black: "#020617",
        gray: "#1e293b",
        darkGray: "#334155",
        textColor: "#d4af37", // Default to Gold
        secondaryText: "#a68a3a", // Muted Gold
        primary: "#050a15", // Deeper Luxury Navy
        accent: "#d4af37", // Premium Gold
        gold: "#ffd700", // Bright Gold
        goldLight: "#f4db7d", // For highlights
      },
      boxShadow: {
        'gold': '0 0 15px rgba(212, 175, 55, 0.3)',
        'gold-lg': '0 0 25px rgba(212, 175, 55, 0.5)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Lato"', "sans-serif"],
      },
      letterSpacing: {
        luxury: '0.15em',
      }
    },
  },
  plugins: [],
};
