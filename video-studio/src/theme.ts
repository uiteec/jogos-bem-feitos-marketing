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

// Official Instagram Reels Safe Zone constants for 1080x1920 (9:16)
// Standard for all NEW Reels (combined reference video + Meta guidelines)
export const REELS_SAFE_ZONE = {
  width: 1080,
  height: 1920,
  /** Top 13% (250px): Reels header, back/camera icons, notch/Dynamic Island */
  top: 250,
  /** Bottom 24% (460px): Organic Reels safe zone (above @username, caption, audio bar) */
  bottom: 460,
  /** Bottom 35% (672px): Strict Meta Ads safe zone (when running paid CTA button) */
  bottomAdsStrict: 672,
  /** Symmetric 13% (140px) side margins: clean centered frame & clears right-side Like/Comment/Share buttons */
  left: 140,
  right: 140,
  /** Usable centered box dimensions */
  contentWidth: 800,   // 1080 - 140 - 140
  contentHeight: 1210, // 1920 - 250 - 460
  /** 3 vertical bands inside the safe zone */
  bands: {
    headlineTop: 250,
    headlineMaxBottom: 500,
    centerTop: 500,
    centerMaxBottom: 1220,
    captionsBottom: 460, // sits cleanly at Y: ~1260..1460
  },
} as const;
