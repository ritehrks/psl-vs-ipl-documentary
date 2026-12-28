import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface StatCard {
  label: string;
  valuePrefix?: string;
  targetNumber: number;
  decimals?: number;
  valueSuffix?: string;
  subtext: string;
  accent: string;
}

interface KineticStatCalloutProps {
  kicker: string;
  headline: string;
  stats: StatCard[];
  multiplierBadge?: string;
  multiplierColor?: string;
}

export const KineticStatCallout: React.FC<KineticStatCalloutProps> = ({
  kicker,
  headline,
  stats,
  multiplierBadge,
  multiplierColor = COLORS.amber,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRINGS.editorial });
  const badgeEnter = spring({ frame: Math.max(0, frame - 75), fps, config: SPRINGS.snappy });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        padding: "72px 100px 140px",
        justifyContent: "space-between",
      }}
    >
      <div style={{ opacity: headerEnter, transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)` }}>
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.amber,
            letterSpacing: "0.18em",
            marginBottom: 12,
          }}
        >
          ● {kicker}
        </div>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 56, fontWeight: 700, color: COLORS.cream, lineHeight: 1.1 }}>
          {headline}
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: "flex", gap: 36, alignItems: "stretch", marginTop: 20 }}>
        {stats.map((st, idx) => {
          const delay = 14 + idx * 18;
          const enter = spring({ frame: Math.max(0, frame - delay), fps, config: SPRINGS.editorial });
          const countProgress = interpolate(frame, [delay, delay + 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const val = (st.targetNumber * countProgress).toFixed(st.decimals ?? 0);

          return (
            <div
              key={st.label}
              style={{
                flex: 1,
                backgroundColor: COLORS.obsidianCard,
                border: `1.5px solid ${COLORS.obsidianBorder}`,
                borderTop: `5px solid ${st.accent}`,
                borderRadius: 10,
                padding: "40px 38px",
                opacity: enter,
                transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 700,
                  color: COLORS.slate,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {st.label}
              </div>
              <div
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: stats.length > 2 ? 72 : 96,
                  fontWeight: 800,
                  color: st.accent,
                  letterSpacing: "-0.03em",
                  margin: "24px 0 18px",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {st.valuePrefix ?? ""}
                {val}
                {st.valueSuffix ?? ""}
              </div>
              <div style={{ fontFamily: SANS_FONT, fontSize: 23, color: COLORS.creamMuted, lineHeight: 1.4 }}>
                {st.subtext}
              </div>
            </div>
          );
        })}
      </div>

      {/* Multiplier stamp */}
      {multiplierBadge && (
        <div
          style={{
            alignSelf: "center",
            marginTop: 26,
            backgroundColor: multiplierColor,
            color: COLORS.obsidian,
            fontFamily: MONO_FONT,
            fontSize: 26,
            fontWeight: 700,
            padding: "12px 34px",
            borderRadius: 8,
            letterSpacing: "0.12em",
            opacity: badgeEnter,
            transform: `scale(${interpolate(badgeEnter, [0, 1], [0.82, 1])})`,
          }}
        >
          {multiplierBadge}
        </div>
      )}
    </AbsoluteFill>
  );
};
