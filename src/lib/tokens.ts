/**
 * The colour tokens TypeScript needs (the browser address-bar colour and the
 * share image), kept equal to :root and [data-theme="light"] in globals.css.
 * Change both together.
 */
export const COLORS = {
  dark: {
    bg: "#000000",
    text: "#f4f7fc",
    text2: "#c4cddc",
    text3: "#8e99ad",
    accent: "#62b3ee",
    brandBlue: "#013fe9",
    grid: "rgb(244 247 252 / 0.07)",
  },
  light: {
    bg: "#f7f9fc",
    text: "#000000",
    text2: "#354052",
    text3: "#556275",
    accent: "#013fe9",
    brandBlue: "#013fe9",
    grid: "rgb(0 0 0 / 0.065)",
  },
} as const;
