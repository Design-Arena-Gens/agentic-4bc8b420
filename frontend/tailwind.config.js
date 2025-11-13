/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "ayurveda-forest": "#2F5233",
        "ayurveda-moss": "#4F772D",
        "ayurveda-sand": "#F0E5CF",
        "ayurveda-clay": "#B08968",
        "ayurveda-sun": "#F5C16C",
        "ayurveda-dark": "#1C2A1C",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        ritual: "0 20px 45px rgba(47, 82, 51, 0.25)",
      },
      backgroundImage: {
        "texture-paper":
          "linear-gradient(rgba(240, 229, 207, 0.9), rgba(240, 229, 207, 0.95)), url('https://images.unsplash.com/photo-1523365280197-f1783db9fe62?auto=format&fit=crop&w=1600&q=80')",
      },
    },
  },
  plugins: [],
};
