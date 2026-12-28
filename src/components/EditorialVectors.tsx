import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface StylizedVectorBeatProps {
  variant: "muscle_vs_bubble" | "escrow_vault" | "noc_stamp" | "red_flag_tower";
  kicker: string;
  headline: string;
  subline: string;
}

export const StylizedIllustrationBeat: React.FC<StylizedVectorBeatProps> = ({
  variant,
  kicker,
  headline,
  subline,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SPRINGS.editorial });
  const beatPop = spring({ frame: Math.max(0, frame - 18), fps, config: SPRINGS.snappy });
  const floatY = Math.sin(frame * 0.08) * 8;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.obsidian,
        padding: "70px 100px 140px",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 64,
      }}
    >
      {/* Left editorial copy */}
      <div
        style={{
          flex: 1,
          opacity: enter,
          transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: MONO_FONT,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.amber,
            letterSpacing: "0.18em",
            marginBottom: 16,
          }}
        >
          ● {kicker}
        </div>
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 64,
            fontWeight: 700,
            color: COLORS.cream,
            lineHeight: 1.08,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 26,
            color: COLORS.creamMuted,
            marginTop: 22,
            lineHeight: 1.48,
            maxWidth: 740,
          }}
        >
          {subline}
        </div>
      </div>

      {/* Right transparent-BG bespoke animated 2D editorial vector illustration */}
      <div
        style={{
          width: 680,
          height: 620,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${interpolate(beatPop, [0, 1], [0.85, 1])}) translateY(${floatY}px)`,
          opacity: beatPop,
        }}
      >
        {variant === "muscle_vs_bubble" && (
          <svg viewBox="0 0 520 520" width="520" height="520">
            {/* Emerald stylized financial muscle bar / bicep silhouette */}
            <path
              d="M 90,340 C 70,250 110,165 185,175 C 215,178 232,202 224,238 L 285,235 C 310,235 322,265 305,295 L 250,360 L 120,365 Z"
              fill={COLORS.pslEmerald}
              stroke={COLORS.cream}
              strokeWidth={4}
            />
            <text x="175" y="295" textAnchor="middle" fill={COLORS.obsidian} fontFamily={MONO_FONT} fontSize={26} fontWeight={700}>
              MUSCLE?
            </text>
            {/* Fragile translucent amber bubble with cricket seam */}
            <g transform={`scale(${1 + 0.04 * Math.sin(frame * 0.12)})`} style={{ transformOrigin: "365px 210px" }}>
              <circle cx="365" cy="210" r="112" fill="rgba(245, 166, 35, 0.16)" stroke={COLORS.amber} strokeWidth={4} strokeDasharray="10 6" />
              <path d="M 282,160 Q 365,215 448,260" fill="none" stroke={COLORS.amber} strokeWidth={3} strokeDasharray="6 6" />
              <ellipse cx="325" cy="148" rx="26" ry="12" transform="rotate(-28 325 148)" fill="rgba(244,239,230,0.45)" />
              <text x="365" y="362" textAnchor="middle" fill={COLORS.amber} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
                OR BUBBLE?
              </text>
            </g>
          </svg>
        )}

        {variant === "escrow_vault" && (
          <svg viewBox="0 0 520 520" width="520" height="520">
            {/* Dark leather cricket kit bag */}
            <rect x="70" y="250" width="380" height="175" rx="28" fill="#1E293B" stroke={COLORS.cream} strokeWidth={4} />
            <line x1="70" y1="315" x2="450" y2="315" stroke={COLORS.amber} strokeWidth={3} strokeDasharray="12 8" />
            <rect x="195" y="218" width="130" height="32" rx="12" fill="none" stroke={COLORS.cream} strokeWidth={4} />
            {/* Brass escrow vault padlock */}
            <path d="M 215,250 L 215,175 A 45,45 0 0,1 305,175 L 305,250" fill="none" stroke={COLORS.amber} strokeWidth={14} strokeLinecap="round" />
            <rect x="175" y="238" width="170" height="145" rx="18" fill={COLORS.amber} stroke={COLORS.obsidian} strokeWidth={4} />
            <circle cx="260" cy="302" r="18" fill={COLORS.obsidian} />
            <rect x="252" y="314" width="16" height="34" rx="4" fill={COLORS.obsidian} />
            {/* Glinting gold USD coins */}
            {[
              { x: 118, y: 180 },
              { x: 404, y: 170 },
              { x: 430, y: 225 },
            ].map((c, i) => (
              <g key={i} transform={`translate(0, ${Math.sin(frame * 0.12 + i) * 7})`}>
                <circle cx={c.x} cy={c.y} r="28" fill={COLORS.iplGold} stroke={COLORS.obsidian} strokeWidth={3} />
                <text x={c.x} y={c.y + 8} textAnchor="middle" fill={COLORS.obsidian} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
                  $
                </text>
              </g>
            ))}
          </svg>
        )}

        {variant === "noc_stamp" && (
          <svg viewBox="0 0 520 520" width="520" height="520">
            {/* Gold coin with 20% board release fee pie slice */}
            <circle cx="345" cy="285" r="115" fill={COLORS.iplGold} stroke={COLORS.cream} strokeWidth={4} />
            <path d="M 345,285 L 345,170 A 115,115 0 0,1 454,249 Z" fill={COLORS.iplBlue} stroke={COLORS.cream} strokeWidth={3} />
            <text x="392" y="232" textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={22} fontWeight={700}>
              20%
            </text>
            <text x="320" y="335" textAnchor="middle" fill={COLORS.obsidian} fontFamily={MONO_FONT} fontSize={20} fontWeight={700}>
              BOARD FEE
            </text>
            {/* Rubber NOC stamp slamming down */}
            <g transform={`translate(0, ${interpolate(beatPop, [0, 1], [-80, 0])})`}>
              <rect x="112" y="100" width="56" height="105" rx="22" fill={COLORS.iplBlue} stroke={COLORS.cream} strokeWidth={3.5} />
              <rect x="65" y="198" width="150" height="44" rx="8" fill={COLORS.cream} stroke={COLORS.obsidian} strokeWidth={3} />
              <rect x="75" y="242" width="130" height="18" fill={COLORS.crimson} />
              <text x="140" y="227" textAnchor="middle" fill={COLORS.obsidian} fontFamily={MONO_FONT} fontSize={20} fontWeight={700}>
                IPL-ONLY NOC
              </text>
            </g>
          </svg>
        )}

        {variant === "red_flag_tower" && (
          <svg viewBox="0 0 520 520" width="520" height="520">
            {/* Rising golden auction base-price tower */}
            {[0, 1, 2, 3].map((i) => {
              const barH = 75 + i * 55;
              const grow = spring({ frame: Math.max(0, frame - 15 - i * 12), fps, config: SPRINGS.snappy });
              return (
                <rect
                  key={i}
                  x={195 + i * 70}
                  y={420 - barH * grow}
                  width={50}
                  height={barH * grow}
                  rx={6}
                  fill={i === 3 ? COLORS.iplGold : COLORS.iplBlue}
                  stroke={COLORS.cream}
                  strokeWidth={2.5}
                />
              );
            })}
            {/* Crimson RED FLAG pole */}
            <line x1="125" y1="110" x2="125" y2="425" stroke={COLORS.cream} strokeWidth={7} strokeLinecap="round" />
            <path d="M 129,115 L 285,155 L 129,205 Z" fill={COLORS.crimson} stroke={COLORS.cream} strokeWidth={3} />
            <text x="192" y="168" textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={20} fontWeight={700}>
              RED FLAG
            </text>
          </svg>
        )}
      </div>
    </AbsoluteFill>
  );
};
