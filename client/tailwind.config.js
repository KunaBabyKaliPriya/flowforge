export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#06061a", 900: "#0b0b1f", 800: "#11122b", 700: "#1a1c3a" },
        violet: { glow: "#7c5cff" },
        aqua: "#22d3ee",
        amber: "#fbbf24"
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(124,92,255,.6)",
        card: "0 10px 40px -20px rgba(0,0,0,.6)"
      },
      backgroundImage: {
        "aurora": "radial-gradient(80% 60% at 20% 10%, rgba(124,92,255,.25), transparent), radial-gradient(60% 50% at 90% 30%, rgba(34,211,238,.18), transparent), radial-gradient(70% 70% at 50% 100%, rgba(251,191,36,.12), transparent)",
        "grid": "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};
