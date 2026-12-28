import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

export interface ClippingItem {
  publication: string;
  date: string;
  headline: string;
  quote: string;
  highlightText: string;
  speaker?: string;
  stamp?: string;
  stampColor?: string;
}

interface NewspaperHighlightProps {
  clippings: ClippingItem[];
  kicker?: string;
  badgeText?: string;
  badgeColor?: string;
}

export const NewspaperHighlight: React.FC<NewspaperHighlightProps> = ({
  clippings,
  kicker = "ARCHIVAL PRESS RECORD",
  badgeText,
  badgeColor = COLORS.pslEmerald,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: SPRINGS.editorial });
  const isMulti = clippings.length > 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        justifyContent: "center",
        alignItems: "center",
        padding: "70px 100px 130px",
      }}
    >
      {/* Top kicker bar */}
      <div
        style={{
          position: "absolute",
          top: 46,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.amber,
            letterSpacing: "0.18em",
          }}
        >
          ● {kicker}
        </div>
        {badgeText && (
          <div
            style={{
              fontFamily: MONO_FONT,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.obsidian,
              backgroundColor: badgeColor,
              padding: "8px 18px",
              borderRadius: 6,
              letterSpacing: "0.08em",
            }}
          >
            {badgeText}
          </div>
        )}
      </div>

      {/* Clippings row / single card */}
      <div
        style={{
          display: "flex",
          gap: 32,
          width: "100%",
          justifyContent: "center",
          alignItems: "stretch",
        }}
      >
        {clippings.map((clip, idx) => {
          const delay = idx * 28;
          const localEnter = spring({ frame: Math.max(0, frame - delay), fps, config: SPRINGS.editorial });
          const sweep = interpolate(frame, [delay + 32, delay + 78], [0, 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const tilt = isMulti ? (idx % 2 === 0 ? -1.1 : 1.1) : -0.6;
          const parts = clip.quote.split(clip.highlightText);

          return (
            <div
              key={clip.headline + idx}
              style={{
                flex: 1,
                maxWidth: isMulti ? 560 : 1240,
                backgroundColor: COLORS.cream,
                color: COLORS.ink,
                borderRadius: 6,
                padding: isMulti ? "34px 36px" : "48px 58px",
                boxShadow: "0 26px 70px rgba(0,0,0,0.62)",
                transform: `translateY(${interpolate(localEnter, [0, 1], [50, 0])}px) rotate(${tilt}deg) scale(${interpolate(cardEnter, [0, 1], [0.96, 1])})`,
                opacity: localEnter,
                position: "relative",
                borderTop: `6px solid ${COLORS.ink}`,
              }}
            >
              {/* Masthead */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1.5px solid rgba(20, 23, 31, 0.25)",
                  paddingBottom: 14,
                  marginBottom: 22,
                }}
              >
                <span
                  style={{
                    fontFamily: SERIF_FONT,
                    fontSize: isMulti ? 22 : 28,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {clip.publication}
                </span>
                <span
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: isMulti ? 15 : 18,
                    color: "#4B5563",
                    fontWeight: 600,
                  }}
                >
                  {clip.date}
                </span>
              </div>

              {/* Headline */}
              <div
                style={{
                  fontFamily: SERIF_FONT,
                  fontSize: isMulti ? 28 : 44,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  marginBottom: 24,
                  color: COLORS.ink,
                }}
              >
                {clip.headline}
              </div>

              {/* Quote with sweeping amber highlighter */}
              <div
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: isMulti ? 22 : 31,
                  lineHeight: 1.55,
                  color: "#1F2937",
                  fontWeight: 500,
                }}
              >
                “{parts[0]}
                <span
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${COLORS.amber} 0%, ${COLORS.amber} ${sweep}%, transparent ${sweep}%)`,
                    padding: "2px 6px",
                    borderRadius: 3,
                    fontWeight: 700,
                    color: COLORS.ink,
                  }}
                >
                  {clip.highlightText}
                </span>
                {parts.slice(1).join(clip.highlightText)}”
              </div>

              {clip.speaker && (
                <div
                  style={{
                    marginTop: 24,
                    fontFamily: MONO_FONT,
                    fontSize: isMulti ? 15 : 19,
                    fontWeight: 700,
                    color: "#374151",
                    letterSpacing: "0.04em",
                  }}
                >
                  — {clip.speaker}
                </div>
              )}

              {clip.stamp && (
                <div
                  style={{
                    position: "absolute",
                    top: 26,
                    right: 28,
                    border: `3.5px solid ${clip.stampColor ?? COLORS.crimson}`,
                    color: clip.stampColor ?? COLORS.crimson,
                    fontFamily: MONO_FONT,
                    fontSize: isMulti ? 16 : 22,
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: 4,
                    transform: `rotate(-8deg) scale(${spring({ frame: Math.max(0, frame - delay - 45), fps, config: SPRINGS.snappy })})`,
                    opacity: frame > delay + 45 ? 0.92 : 0,
                    letterSpacing: "0.1em",
                  }}
                >
                  {clip.stamp}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
