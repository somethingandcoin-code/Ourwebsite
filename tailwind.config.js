export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        serif: ['"Space Grotesk"', "system-ui", "sans-serif"],
        display: ['"Instrument Serif"', "Georgia", "serif"],
      },
      colors: {
        cream: "#F7F5F0",
        "cream-50": "#FBFAF6",
        "cream-100": "#F2EFE8",
        forest: {
          DEFAULT: "#002A25",
          600: "#003d35",
          500: "#0E5D4E",
          300: "#A8D5C0",
        },
        clay: {
          DEFAULT: "#C45C26",
          400: "#C47A4A",
          200: "#E6C9B2",
        },
        ink: "#111111",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(17,17,17,0.03), 0 8px 24px -10px rgba(17,17,17,0.10)",
        lift: "0 2px 6px rgba(17,17,17,0.04), 0 24px 48px -16px rgba(17,17,17,0.18)",
        float: "0 2px 8px rgba(17,17,17,0.04), 0 18px 40px -14px rgba(17,17,17,0.16)",
        "float-lg": "0 10px 20px rgba(17,17,17,0.05), 0 40px 80px -24px rgba(17,17,17,0.24)",
        glow: "0 20px 60px -12px rgba(0,42,37,0.35)",
        ring: "0 0 0 1px rgba(17,17,17,0.06)",
      },
      borderRadius: {
        "4xl": "28px",
        "5xl": "36px",
        "6xl": "44px",
        "7xl": "56px",
      },
      transitionTimingFunction: {
        // Emil Kowalski's curves — stronger than the built-in CSS easings.
        spring: "cubic-bezier(0.23, 1, 0.32, 1)", // strong ease-out (enter/exit UI)
        smooth: "cubic-bezier(0.23, 1, 0.32, 1)",
        io: "cubic-bezier(0.77, 0, 0.175, 1)", // ease-in-out (on-screen movement)
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)", // iOS-like drawer curve
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.23, 1, 0.32, 1) both",
        "fade-in": "fade-in 0.5s cubic-bezier(0.23, 1, 0.32, 1) both",
        "scale-in": "scale-in 0.32s cubic-bezier(0.23, 1, 0.32, 1) both",
        "slide-in-right": "slide-in-right 0.42s cubic-bezier(0.32, 0.72, 0, 1) both",
        marquee: "marquee 40s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
