import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const oswald = loadOswald("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

const mono = loadJetBrainsMono("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "600", "800"],
  subsets: ["latin"],
});

export const FONT_DISPLAY = oswald.fontFamily;
export const FONT_MONO = mono.fontFamily;
export const FONT_SANS = inter.fontFamily;

export const PALETTE = {
  bgDeep: "#070b0f",
  bgPanel: "rgba(9, 14, 20, 0.88)",
  emerald: "#10b981",
  emeraldBright: "#34d399",
  emeraldGlow: "rgba(16, 185, 129, 0.35)",
  gold: "#facc15",
  amber: "#f59e0b",
  crimson: "#ef4444",
  crimsonBright: "#fb7185",
  cyan: "#38bdf8",
  textPrimary: "#f8fafc",
  textMuted: "#94a3b8",
  borderSubtle: "rgba(148, 163, 184, 0.24)",
} as const;
