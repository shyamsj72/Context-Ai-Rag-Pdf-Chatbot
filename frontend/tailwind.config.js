module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#111827",
        card: "rgba(255,255,255,0.08)",
        border: "rgba(255,255,255,0.12)",
        accent: "#8B5CF6",
        accent2: "#3B82F6",
        accent3: "#06B6D4",
      },
      boxShadow: {
        glow: "0 30px 90px rgba(59, 130, 246, 0.18)",
        soft: "0 24px 80px rgba(0, 0, 0, 0.24)",
      },
      backgroundImage: {
        aurora: "radial-gradient(circle at 20% 20%, rgba(139,92,246,0.24), transparent 26%), radial-gradient(circle at 80% 10%, rgba(6,182,212,0.18), transparent 24%), radial-gradient(circle at 50% 90%, rgba(59,130,246,0.14), transparent 26%)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
