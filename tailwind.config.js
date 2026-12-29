/** One family, one accent, two radii. Spacing between sections lives in index.css (.section). */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ['"Mona Sans"', "system-ui", "sans-serif"] },
      colors: {
        stage: "#F4F5F3", // page background, matches the cut-out photography
        ink: "#0C1714",
        mute: "#5F6A66",
        line: "#DDE1DD",
        forest: { DEFAULT: "#002A25", 600: "#0B3D36" },
      },
      borderRadius: { panel: "12px", media: "20px" },
      boxShadow: { edge: "0 0 0 1px rgba(12,23,20,0.05)", drawer: "0 24px 80px -24px rgba(12,23,20,0.28)" },
      transitionTimingFunction: {
        // Emil Kowalski's curves
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        move: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        rise: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
        "slide-in": { from: { transform: "translateX(calc(100% + 16px))" }, to: { transform: "none" } },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out both",
        rise: "rise 0.5s cubic-bezier(0.23, 1, 0.32, 1) both",
        "slide-in": "slide-in 0.42s cubic-bezier(0.32, 0.72, 0, 1) both",
      },
    },
  },
  plugins: [],
};
