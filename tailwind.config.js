export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 50:"#eef2f9",100:"#d9e2f1",200:"#b3c5e3",300:"#8ca7d3",400:"#5f80bb",500:"#3a5d9e",600:"#264380",700:"#1b3365",800:"#142750",900:"#0c1a3a" },
        beige: { 50:"#fcfaf5",100:"#f7f1e5",200:"#efe4cf",300:"#e3d3b3" },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ["Inter", "sans-serif"],
      },
      keyframes: {
        fadeUp: { "0%": { opacity: 0, transform: "translateY(20px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
      },
      animation: { fadeUp: "fadeUp .6s ease both" },
    },
  },
  plugins: [],
};