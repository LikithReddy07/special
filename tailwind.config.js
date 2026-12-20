/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Story palette (design 2.2). Night world.
        night: {
          DEFAULT: "#121110",
          raised: "#1C1A17",
          line: "rgba(239,231,218,0.10)",
        },
        moon: { DEFAULT: "#EFE7DA", 2: "#A99F90" },
        // Paper world.
        paper: { DEFAULT: "#F1EBE1", deep: "#E7DFD2" },
        ink: { DEFAULT: "#1D1A16", 2: "#5E564C", line: "rgba(29,26,22,0.18)" },
        pencil: { DEFAULT: "#B23A24", night: "#E2654A" },
        // App recreations (design 2.2), kept apart from the story palette.
        px: {
          field: "#1E1A2E",
          "shape-1": "#3B3170",
          "shape-2": "#2B2550",
          "shape-3": "#5A3B5E",
          "on-surface": "#E6E1F2",
          "on-surface-variant": "#C9C3D9",
          container: "#221F2C",
          "container-high": "#2C2938",
          "primary-fixed": "#E4DFFF",
          "on-primary-fixed": "#1A1340",
          secondary: "#C8C3DC",
          "on-secondary-fixed": "#1B1830",
          clock: "#E4DFFF",
          error: "#FFB4AB",
        },
        ig: {
          bg: "#0C1014",
          "bg-2": "#25292E",
          elevated: "#212328",
          text: "#F8F9F9",
          "text-2": "#A2AAB4",
          "text-3": "#737373",
          separator: "#2B3036",
          stroke: "#363636",
          primary: "#4A5DF9",
          badge: "#FF3040",
          destructive: "#ED4956",
          link: "#E0F1FF",
          success: "#58C322",
          "bubble-in": "#25292E",
          "bubble-out": "#4A5DF9",
        },
        wa: {
          accent: "#21C063",
          brand: "#25D366",
          end: "#EA0038",
          panel: "#0B141A",
          "panel-2": "#111B21",
          bar: "#202C33",
          text: "#E9EDEF",
          "text-2": "#AEBAC1",
        },
      },
      // 4px base scale (design 2.6).
      spacing: {
        s1: "4px",
        s2: "8px",
        s3: "12px",
        s4: "16px",
        s5: "24px",
        s6: "32px",
        s7: "48px",
        s8: "64px",
        s9: "96px",
      },
      fontFamily: {
        serif: ['"Special Serif"', '"Newsreader Variable"', "Georgia", '"Times New Roman"', "serif"],
        sans: ["system-ui", "-apple-system", '"Segoe UI"', "Roboto", '"Noto Sans"', "sans-serif"],
      },
      // Editorial scale (design 2.3): mobile value at 412px, desktop value at 1440px.
      fontSize: {
        display: ["clamp(60px, 5.06vw + 39.16px, 112px)", { lineHeight: "0.95", letterSpacing: "-0.02em", fontWeight: "380" }],
        title: ["clamp(32px, 1.167vw + 27.19px, 44px)", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "400" }],
        body: ["clamp(19px, 0.195vw + 18.2px, 21px)", { lineHeight: "1.5" }],
        label: ["clamp(12px, 0.097vw + 11.6px, 13px)", { lineHeight: "1.3", letterSpacing: "0.08em", fontWeight: "600" }],
      },
    },
  },
  plugins: [],
};
