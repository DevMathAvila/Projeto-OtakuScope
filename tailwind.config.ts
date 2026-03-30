import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#2b1000",
        mist: "#fffdf8",
        ember: "#ff6b00",
        amber: "#ff7a2f",
        peach: "#fff1e3",
        cream: "#fff8ef",
        sand: "#f5e1cc",
        panel: "#fffaf3"
      },
      boxShadow: {
        glow: "0 18px 40px rgba(255, 107, 0, 0.18)",
        card: "0 18px 50px rgba(140, 61, 0, 0.10)",
        stamp: "6px 6px 0 rgba(255, 107, 0, 0.16)"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(255,107,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.07) 1px, transparent 1px)",
        asanoha:
          "radial-gradient(circle at 25% 25%, rgba(255,107,0,0.08) 0 2px, transparent 2px), radial-gradient(circle at 75% 25%, rgba(255,107,0,0.08) 0 2px, transparent 2px), radial-gradient(circle at 50% 75%, rgba(255,107,0,0.08) 0 2px, transparent 2px)"
      }
    }
  },
  plugins: []
};

export default config;
