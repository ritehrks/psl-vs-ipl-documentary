import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { Easing } from "remotion";

export const { fontFamily: SERIF_FONT } = loadNewsreader("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const { fontFamily: SANS_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: MONO_FONT } = loadJetBrainsMono("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

export const COLORS = {
  obsidian: "#0B0E14",
  obsidianCard: "#131824",
  obsidianBorder: "#232B3E",
  cream: "#F4EFE6",
  creamMuted: "#D8D1C4",
  ink: "#14171F",
  amber: "#F5A623",
  amberSoft: "rgba(245, 166, 35, 0.28)",
  pslEmerald: "#00A86B",
  pslEmeraldSoft: "rgba(0, 168, 107, 0.2)",
  iplBlue: "#2563EB",
  iplGold: "#EAB308",
  crimson: "#EF4444",
  crimsonSoft: "rgba(239, 68, 68, 0.22)",
  slate: "#94A3B8",
} as const;

export const SPRINGS = {
  snappy: { damping: 18, stiffness: 220, mass: 0.7 },
  editorial: { damping: 24, stiffness: 130, mass: 0.9 },
  slowReveal: { damping: 30, stiffness: 80, mass: 1.2 },
} as const;

export const EDITORIAL_EASE = Easing.bezier(0.22, 1, 0.36, 1);
