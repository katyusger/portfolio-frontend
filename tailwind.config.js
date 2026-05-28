export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      animation: {
        glow: "glow 2s infinite alternate"
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 10px #7c3aed" },
          "100%": { boxShadow: "0 0 25px #22d3ee" }
        }
      }
    }
  },
  plugins: []
};