import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GLOBAL_HUBS, PAKISTAN_OUTLINE_VIEWPORT, PSL_CITY_PINS } from "../data/mapData";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface EditorialMapPathProps {
  mode: "pakistan_expansion" | "global_ipl_network" | "liv_golf_parallel";
  kicker: string;
  headline: string;
  subline: string;
}

export const EditorialMapPath: React.FC<EditorialMapPathProps> = ({ mode, kicker, headline, subline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: SPRINGS.editorial });
  const strokeReveal = interpolate(frame, [5, 85], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (mode === "pakistan_expansion") {
    return (
      <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "56px 90px 130px" }}>
        <div style={{ display: "flex", height: "100%", gap: 48, alignItems: "center" }}>
          {/* Left editorial summary */}
          <div
            style={{
              width: 680,
              opacity: headerEnter,
              transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.16em" }}>
              ● {kicker}
            </div>
            <div style={{ fontFamily: SERIF_FONT, fontSize: 54, fontWeight: 700, color: COLORS.cream, marginTop: 14, lineHeight: 1.1 }}>
              {headline}
            </div>
            <div style={{ fontFamily: SANS_FONT, fontSize: 24, color: COLORS.creamMuted, marginTop: 18, lineHeight: 1.45 }}>
              {subline}
            </div>

            {/* Fee tier legend */}
            <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { label: "Rawalpindiz (Walee Tech)", fee: "PKR 245 cr/yr", color: COLORS.amber },
                { label: "Multan Sultans (CD Ventures)", fee: "PKR 200 cr/yr", color: COLORS.amber },
                { label: "Hyderabad Kingsmen (FKS Group)", fee: "PKR 175 cr/yr", color: COLORS.amber },
                { label: "5 Legacy Franchises (Avg)", fee: "PKR 34–67 cr/yr", color: COLORS.pslEmerald },
              ].map((row, i) => {
                const rowEnter = spring({ frame: Math.max(0, frame - 35 - i * 16), fps, config: SPRINGS.snappy });
                return (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      backgroundColor: COLORS.obsidianCard,
                      borderLeft: `4px solid ${row.color}`,
                      padding: "14px 20px",
                      borderRadius: 6,
                      opacity: rowEnter,
                      transform: `translateX(${interpolate(rowEnter, [0, 1], [-24, 0])}px)`,
                    }}
                  >
                    <span style={{ fontFamily: SANS_FONT, fontSize: 20, color: COLORS.cream, fontWeight: 600 }}>{row.label}</span>
                    <span style={{ fontFamily: MONO_FONT, fontSize: 20, color: row.color, fontWeight: 700 }}>{row.fee}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right WGS84 Pakistan SVG Map */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <svg viewBox="0 0 900 760" width="940" height="790">
              <path
                d={PAKISTAN_OUTLINE_VIEWPORT}
                fill="rgba(0, 168, 107, 0.1)"
                stroke={COLORS.pslEmerald}
                strokeWidth={3}
                strokeDasharray="3400"
                strokeDashoffset={3400 * strokeReveal}
              />
              {PSL_CITY_PINS.map((pin, idx) => {
                const pinDelay = pin.isNew2026 ? 95 + idx * 14 : 25 + idx * 8;
                const pop = spring({ frame: Math.max(0, frame - pinDelay), fps, config: SPRINGS.snappy });
                const pulse = pin.isNew2026 ? 1 + 0.35 * Math.sin((frame - pinDelay) * 0.14) : 1;
                const pinColor = pin.isNew2026 ? COLORS.amber : COLORS.pslEmerald;

                return (
                  <g key={pin.city} opacity={pop}>
                    {pin.isNew2026 && (
                      <circle cx={pin.x} cy={pin.y} r={16 * pulse} fill="none" stroke={COLORS.amber} strokeWidth={2} opacity={0.55} />
                    )}
                    <circle cx={pin.x} cy={pin.y} r={pin.isNew2026 ? 9 : 6.5} fill={pinColor} stroke={COLORS.obsidian} strokeWidth={2} />
                    <text
                      x={pin.x + pin.dx}
                      y={pin.y + pin.dy}
                      textAnchor={pin.anchor}
                      fill={pin.isNew2026 ? COLORS.amber : COLORS.cream}
                      fontFamily={MONO_FONT}
                      fontSize={pin.isNew2026 ? 17 : 14}
                      fontWeight={700}
                    >
                      {pin.city.toUpperCase()} ({pin.annualFeePkrCr}cr)
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  // Global IPL network or LIV Golf parallel world map
  const hubs = mode === "liv_golf_parallel"
    ? GLOBAL_HUBS.filter((h) => ["mumbai", "lahore", "riyadh", "london", "new_york"].includes(h.id))
    : GLOBAL_HUBS.filter((h) => h.id !== "riyadh");
  const mumbai = GLOBAL_HUBS.find((h) => h.id === "mumbai")!;
  const riyadh = GLOBAL_HUBS.find((h) => h.id === "riyadh")!;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "48px 72px 120px" }}>
      <div style={{ opacity: headerEnter, zIndex: 2 }}>
        <div style={{ fontFamily: MONO_FONT, fontSize: 17, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.18em" }}>
          ● {kicker}
        </div>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 48, fontWeight: 700, color: COLORS.cream, marginTop: 8 }}>
          {headline}
        </div>
        <div style={{ fontFamily: SANS_FONT, fontSize: 22, color: COLORS.creamMuted, marginTop: 6 }}>{subline}</div>
      </div>

      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {/* Stylized latitude/longitude editorial graticule */}
        {[240, 420, 600, 780].map((y) => (
          <line key={y} x1={80} y1={y} x2={1840} y2={y} stroke="rgba(244,239,230,0.07)" strokeWidth={1} />
        ))}
        {[380, 680, 980, 1280, 1580].map((x) => (
          <line key={x} x1={x} y1={160} x2={x} y2={920} stroke="rgba(244,239,230,0.07)" strokeWidth={1} />
        ))}

        {/* Simplified abstract continent silhouettes */}
        <g fill="rgba(244, 239, 230, 0.05)" stroke="rgba(244, 239, 230, 0.14)" strokeWidth={1.2}>
          {/* North America */}
          <path d="M 320,250 L 660,240 L 640,420 L 520,470 L 420,410 Z" />
          {/* South America / Caribbean */}
          <path d="M 590,530 L 760,570 L 700,830 L 610,790 Z" />
          {/* Europe */}
          <path d="M 900,220 L 1160,210 L 1140,340 L 920,345 Z" />
          {/* Africa */}
          <path d="M 920,380 L 1160,390 L 1130,840 L 1010,855 L 910,560 Z" />
          {/* Asia / Middle East / India / Pakistan */}
          <path d="M 1160,230 L 1660,250 L 1620,560 L 1360,560 L 1220,470 L 1160,400 Z" />
          {/* Australia */}
          <path d="M 1500,680 L 1720,690 L 1700,840 L 1510,820 Z" />
        </g>

        {/* Arcs from Mumbai to IPL-owned global leagues */}
        {hubs
          .filter((h) => h.color === "ipl" && h.id !== "mumbai")
          .map((hub, idx) => {
            const arcProgress = interpolate(frame, [25 + idx * 18, 95 + idx * 18], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const mx = (mumbai.x + hub.x) / 2;
            const my = Math.min(mumbai.y, hub.y) - 110;
            const d = `M ${mumbai.x} ${mumbai.y} Q ${mx} ${my} ${hub.x} ${hub.y}`;
            return (
              <path
                key={hub.id}
                d={d}
                fill="none"
                stroke={COLORS.iplBlue}
                strokeWidth={3}
                strokeDasharray="1400"
                strokeDashoffset={1400 * arcProgress}
                opacity={0.85}
              />
            );
          })}

        {/* LIV Golf parallel amber dashed arcs in S38 */}
        {mode === "liv_golf_parallel" &&
          hubs
            .filter((h) => ["london", "new_york", "lahore"].includes(h.id))
            .map((hub, idx) => {
              const p = interpolate(frame, [40 + idx * 20, 110 + idx * 20], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const mx = (riyadh.x + hub.x) / 2;
              const my = Math.min(riyadh.y, hub.y) - 70;
              return (
                <path
                  key={`liv-${hub.id}`}
                  d={`M ${riyadh.x} ${riyadh.y} Q ${mx} ${my} ${hub.x} ${hub.y}`}
                  fill="none"
                  stroke={COLORS.amber}
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                  opacity={1 - p}
                />
              );
            })}

        {/* Hub Pins */}
        {hubs.map((hub, idx) => {
          const pop = spring({ frame: Math.max(0, frame - 18 - idx * 12), fps, config: SPRINGS.snappy });
          const fill =
            hub.color === "ipl" ? COLORS.iplGold : hub.color === "psl" ? COLORS.pslEmerald : COLORS.amber;
          const pulse = 1 + 0.25 * Math.sin(frame * 0.1 + idx);

          return (
            <g key={hub.id} opacity={pop}>
              <circle cx={hub.x} cy={hub.y} r={18 * pulse} fill="none" stroke={fill} strokeWidth={2} opacity={0.45} />
              <circle cx={hub.x} cy={hub.y} r={9} fill={fill} stroke={COLORS.obsidian} strokeWidth={2.5} />
              <rect
                x={hub.x - 95}
                y={hub.y + 14}
                width={190}
                height={50}
                rx={6}
                fill="rgba(11, 14, 20, 0.88)"
                stroke={fill}
                strokeWidth={1.2}
              />
              <text x={hub.x} y={hub.y + 34} textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={14} fontWeight={700}>
                {hub.league}
              </text>
              <text x={hub.x} y={hub.y + 53} textAnchor="middle" fill={fill} fontFamily={SANS_FONT} fontSize={13} fontWeight={600}>
                {hub.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
