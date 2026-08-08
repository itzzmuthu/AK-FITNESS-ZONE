/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gym: {
          dark: "#000000",       // Pure Black
          card: "#0a0a0a",       // Dark Surface
          border: "#1a1a1a",     // Dark Border
          gold: "#fff600",       // Signature Electric Yellow
          goldHover: "#e6dc00",  // Electric Yellow Hover
          subtext: "#a1a1aa",    // Muted Gray Text
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Oswald', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px -5px rgba(255, 246, 0, 0.45)',
        'glow-soft': '0 0 15px -3px rgba(255, 246, 0, 0.25)',
      }
    },
  },
  plugins: [],
}
