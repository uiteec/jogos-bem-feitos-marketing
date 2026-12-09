import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const jakarta = loadJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const mono = loadMono("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const FONT_SANS = jakarta.fontFamily;
export const FONT_MONO = mono.fontFamily;

export const COLORS = {
  bg: "#050505",
  uiBg: "#0D1713",
  cardBg: "#12201B",
  cardBgSoft: "rgba(18, 32, 27, 0.88)",
  border: "rgba(109, 222, 0, 0.24)",
  borderCyan: "rgba(0, 157, 255, 0.30)",
  blue: "#009DFF",
  blueDark: "#006DDA",
  green: "#6DDE00",
  greenDark: "#2FBF1A",
  white: "#FFFFFF",
  muted: "#A4B5AE",
  warn: "#FF9F1C",
  warnSoft: "rgba(255, 159, 28, 0.16)",
  danger: "#FF5E5B",
  dangerSoft: "rgba(255, 94, 91, 0.16)",
} as const;
