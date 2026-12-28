import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SUBTITLES } from "../data/timeline";
import { COLORS, SANS_FONT } from "../theme/tokens";

export const EnglishSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const active = SUBTITLES.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const fadeIn = interpolate(frame, [active.startFrame, active.startFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [active.endFrame - 6, active.endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [6, 0]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 44,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: "rgba(10, 12, 18, 0.78)",
          border: "1px solid rgba(244, 239, 230, 0.14)",
          borderRadius: 8,
          padding: "10px 24px",
          maxWidth: 1160,
          textAlign: "center",
          boxShadow: "0 8px 28px rgba(0,0,0,0.45)",
        }}
      >
        <span
          style={{
            fontFamily: SANS_FONT,
            fontSize: 27,
            fontWeight: 500,
            lineHeight: 1.32,
            letterSpacing: "0.01em",
            color: COLORS.cream,
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
