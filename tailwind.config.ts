import type { Config } from "tailwindcss";

/**
 * 3-colour palette per specification:
 * - mint (#E6F4EA): primary soft section backgrounds & panels
 * - warm (#FCFBF7): warm white main background
 * - leaf (#6DB57F): accent buttons & highlights (paired with dark #12281C text)
 * - ink (#12281C) & muted (#5B5B5B): readable typography
 * - frost (#DCEFF5): optional cold-themed highlight
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      mint: "#E6F4EA",
      warm: "#FCFBF7",
      leaf: "#6DB57F",
      ink: "#12281C",
      muted: "#5B5B5B",
      frost: "#DCEFF5",
      white: "#FFFFFF",
      transparent: "transparent",
      current: "currentColor",
    },
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
