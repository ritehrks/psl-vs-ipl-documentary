import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface ChapterTitleCardProps {
  actLabel: string;
  title: string;
  subtitle?: string;
  accentColor?: string;
  crackEffect?: boolean;
  children?: React.ReactNode;
}

export const ChapterTitleCard: React.FC<ChapterTitleCardProps> = ({
  actLabel,
  title,
  subtitle,
  accentColor = COLORS.amber,
  crackEffect = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.editorial });
  const ruleWidth = interpolate(frame, [8, 42], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subOpacity = interpolate(frame, [20, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        justifyContent: "center",
        alignItems: "center",
        padding: "0 120px",
      }}
    >
      {/* Subtle architectural grid lines */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, opacity: 0.07 }}
      >
        {[240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
          <line key={x} x1={x} y1={0} x2={x} y2={1080} stroke={COLORS.cream} strokeWidth={1} />
        ))}
        {[270, 540, 810].map((y) => (
          <line key={y} x1={0} y1={y} x2={1920} y2={y} stroke={COLORS.cream} strokeWidth={1} />
        ))}
      </svg>

      {crackEffect && (
        <svg
          width="1920"
          height="1080"
          style={{ position: "absolute", inset: 0, opacity: interpolate(frame, [20, 50], [0, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}
        >
          <path
            d="M 880 120 L 945 310 L 910 470 L 995 620 L 940 860 L 1020 1000"
            fill="none"
            stroke={COLORS.crimson}
            strokeWidth={2.5}
            strokeDasharray="1100"
            strokeDashoffset={interpolate(frame, [15, 65], [1100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </svg>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          transform: `translateY(${interpolate(enter, [0, 1], [34, 0])}px)`,
          opacity: enter,
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.24em",
            color: accentColor,
            marginBottom: 22,
            textTransform: "uppercase",
          }}
        >
          {actLabel}
        </div>
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 88,
            fontWeight: 700,
            color: COLORS.cream,
            lineHeight: 1.06,
            letterSpacing: "-0.02em",
            maxWidth: 1440,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: ruleWidth,
            height: 4,
            backgroundColor: accentColor,
            marginTop: 28,
            marginBottom: 26,
            borderRadius: 2,
          }}
        />
        {subtitle && (
          <div
            style={{
              fontFamily: SANS_FONT,
              fontSize: 30,
              fontWeight: 400,
              color: COLORS.creamMuted,
              opacity: subOpacity,
              maxWidth: 1080,
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        )}
        {children}
      </div>
    </AbsoluteFill>
  );
};
