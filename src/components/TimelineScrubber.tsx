import React from "react";
import { useCurrentFrame } from "remotion";
import { ACTS, TOTAL_DURATION_IN_FRAMES } from "../data/timeline";
import { COLORS, MONO_FONT } from "../theme/tokens";

export const TimelineScrubber: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, Math.max(0, frame / TOTAL_DURATION_IN_FRAMES));
  const currentAct =
    ACTS.find((a) => frame >= a.startFrame && frame < a.startFrame + a.durationInFrames) ?? ACTS[ACTS.length - 1];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 30,
        backgroundColor: "rgba(11, 14, 20, 0.88)",
        borderTop: "1px solid rgba(244, 239, 230, 0.1)",
        display: "flex",
        alignItems: "center",
        padding: "0 36px",
        gap: 20,
        zIndex: 90,
      }}
    >
      <div
        style={{
          fontFamily: MONO_FONT,
          fontSize: 12,
          fontWeight: 600,
          color: COLORS.amber,
          letterSpacing: "0.08em",
          whiteSpace: "nowrap",
        }}
      >
        ACT 0{currentAct.act} · {currentAct.title.toUpperCase()}
      </div>
      <div
        style={{
          flex: 1,
          height: 4,
          backgroundColor: "rgba(244, 239, 230, 0.14)",
          borderRadius: 2,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: COLORS.amber,
            borderRadius: 2,
          }}
        />
      </div>
      <div
        style={{
          fontFamily: MONO_FONT,
          fontSize: 11,
          color: COLORS.slate,
          letterSpacing: "0.06em",
          whiteSpace: "nowrap",
        }}
      >
        THE $8.4M GAMBLE · DEC 2026
      </div>
    </div>
  );
};
