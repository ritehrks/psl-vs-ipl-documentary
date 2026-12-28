import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

// S06: 44x Media Rights Chasm Horizontal Bar Chart
export const MediaRightsChasmChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const iplGrow = spring({ frame: Math.max(0, frame - 15), fps, config: SPRINGS.editorial });
  const pslGrow = spring({ frame: Math.max(0, frame - 45), fps, config: SPRINGS.editorial });
  const badgePop = spring({ frame: Math.max(0, frame - 90), fps, config: SPRINGS.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.cream, color: COLORS.ink, padding: "76px 110px 140px" }}>
      <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.iplBlue, letterSpacing: "0.18em" }}>
        ● ANNUAL MEDIA RIGHTS COMPARISON (2026 CYCLE)
      </div>
      <div style={{ fontFamily: SERIF_FONT, fontSize: 58, fontWeight: 700, marginTop: 10 }}>
        The 44× Broadcast Revenue Chasm
      </div>

      <div style={{ marginTop: 72, display: "flex", flexDirection: "column", gap: 56 }}>
        {/* IPL bar */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO_FONT, fontSize: 22, fontWeight: 700, marginBottom: 14 }}>
            <span>INDIAN PREMIER LEAGUE (IPL · 2023–27)</span>
            <span style={{ color: COLORS.iplBlue }}>₹9,678 CR / YR (~$1.04B)</span>
          </div>
          <div style={{ width: "100%", height: 78, backgroundColor: "rgba(20,23,31,0.08)", borderRadius: 8, overflow: "hidden" }}>
            <div style={{ width: `${100 * iplGrow}%`, height: "100%", backgroundColor: COLORS.iplBlue, borderRadius: 8 }} />
          </div>
        </div>

        {/* PSL bar (exact 2.26% visual proportion!) */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO_FONT, fontSize: 22, fontWeight: 700, marginBottom: 14 }}>
            <span>PAKISTAN SUPER LEAGUE (PSL DOMESTIC · 2026–29)</span>
            <span style={{ color: COLORS.pslEmerald }}>₹218.5 CR / YR (~$23.6M)</span>
          </div>
          <div style={{ width: "100%", height: 78, backgroundColor: "rgba(20,23,31,0.08)", borderRadius: 8, display: "flex", alignItems: "center" }}>
            <div style={{ width: `${Math.max(0.4, 2.26 * pslGrow)}%`, height: "100%", backgroundColor: COLORS.pslEmerald, borderRadius: 8 }} />
            <div
              style={{
                marginLeft: 28,
                backgroundColor: COLORS.amber,
                color: COLORS.ink,
                fontFamily: MONO_FONT,
                fontSize: 22,
                fontWeight: 700,
                padding: "10px 22px",
                borderRadius: 6,
                opacity: badgePop,
                transform: `scale(${interpolate(badgePop, [0, 1], [0.8, 1])})`,
              }}
            >
              44.3× SMALLER ANNUAL TV POOL
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S07 & S39: EvidenceTimeline Component
export const EvidenceTimeline: React.FC<{
  kicker: string;
  headline: string;
  milestones: { year: string; label: string; detail: string; accent: string }[];
}> = ({ kicker, headline, milestones }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineGrow = interpolate(frame, [10, 90], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "76px 100px 140px", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.18em" }}>
          ● {kicker}
        </div>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 56, fontWeight: 700, color: COLORS.cream, marginTop: 12 }}>
          {headline}
        </div>
      </div>

      <div style={{ position: "relative", paddingTop: 40, paddingBottom: 40 }}>
        {/* Horizontal baseline */}
        <div style={{ position: "absolute", top: 76, left: 0, right: 0, height: 4, backgroundColor: COLORS.obsidianBorder }}>
          <div style={{ width: `${lineGrow}%`, height: "100%", backgroundColor: COLORS.amber }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: 24, position: "relative", zIndex: 2 }}>
          {milestones.map((m, idx) => {
            const pop = spring({ frame: Math.max(0, frame - 20 - idx * 20), fps, config: SPRINGS.editorial });
            return (
              <div
                key={m.year + idx}
                style={{
                  flex: 1,
                  opacity: pop,
                  transform: `translateY(${interpolate(pop, [0, 1], [28, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: m.accent,
                    border: `4px solid ${COLORS.obsidian}`,
                    margin: "24px 0 22px",
                    boxShadow: `0 0 0 3px ${m.accent}`,
                  }}
                />
                <div style={{ fontFamily: MONO_FONT, fontSize: 28, fontWeight: 700, color: m.accent }}>{m.year}</div>
                <div style={{ fontFamily: SANS_FONT, fontSize: 24, fontWeight: 700, color: COLORS.cream, marginTop: 8 }}>
                  {m.label}
                </div>
                <div style={{ fontFamily: SANS_FONT, fontSize: 19, color: COLORS.creamMuted, marginTop: 8, lineHeight: 1.4 }}>
                  {m.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S12: Follow the Money Converging Trails Transition
export const FollowMoneyTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [5, 75], [900, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pop = spring({ frame: Math.max(0, frame - 30), fps, config: SPRINGS.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, justifyContent: "center", alignItems: "center" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {[
          "M 100 140 Q 520 300 960 510",
          "M 1820 140 Q 1400 300 960 510",
          "M 100 920 Q 520 720 960 510",
          "M 1820 920 Q 1400 720 960 510",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 2 === 0 ? COLORS.amber : COLORS.pslEmerald}
            strokeWidth={4}
            strokeDasharray="14 10"
            strokeDashoffset={draw}
            opacity={0.75}
          />
        ))}
      </svg>
      <div
        style={{
          backgroundColor: COLORS.obsidianCard,
          border: `3px solid ${COLORS.amber}`,
          borderRadius: 16,
          padding: "40px 68px",
          textAlign: "center",
          transform: `scale(${pop})`,
          zIndex: 2,
          boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
        }}
      >
        <div style={{ fontFamily: MONO_FONT, fontSize: 20, color: COLORS.amber, letterSpacing: "0.22em" }}>
          FORENSIC AUDIT · 4 FINANCIAL GEARS
        </div>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 68, fontWeight: 700, color: COLORS.cream, marginTop: 12 }}>
          FOLLOW THE MONEY
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S16: PCB Senate P&L Breakdown (86% Franchise Fees)
export const PcbSenateRevenueChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bar1 = spring({ frame: Math.max(0, frame - 15), fps, config: SPRINGS.editorial });
  const bar2 = spring({ frame: Math.max(0, frame - 48), fps, config: SPRINGS.editorial });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "72px 100px 140px", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.18em" }}>
          ● PCB SENATE COMMITTEE FILING · PSL 2026 P&amp;L
        </div>
        <div style={{ fontFamily: SERIF_FONT, fontSize: 54, fontWeight: 700, color: COLORS.cream, marginTop: 10 }}>
          86% of PCB’s Revenue Came From Franchise Fees
        </div>
      </div>

      {/* Stacked bar */}
      <div>
        <div style={{ display: "flex", width: "100%", height: 118, borderRadius: 10, overflow: "hidden", border: `2px solid ${COLORS.obsidianBorder}` }}>
          <div
            style={{
              width: `${86.4 * bar1}%`,
              backgroundColor: COLORS.pslEmerald,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: MONO_FONT,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.obsidian,
            }}
          >
            FRANCHISE FEES · PKR 8.80B (86.4%)
          </div>
          <div
            style={{
              width: `${13.6 * bar2}%`,
              backgroundColor: COLORS.amber,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: MONO_FONT,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.obsidian,
            }}
          >
            13.6% OTHER
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, marginTop: 42 }}>
          {[
            { label: "TOTAL PSL 2026 REVENUE", val: "PKR 10.19B", sub: "~₹341 cr / ~$36.8M", accent: COLORS.cream },
            { label: "OPERATING EXPENSES", val: "PKR 2.64B", sub: "~₹88 cr / ~$9.5M", accent: COLORS.slate },
            { label: "PCB PRE-TAX PROFIT", val: "PKR 7.54B", sub: "~₹252 cr / ~$27.3M", accent: COLORS.pslEmerald },
          ].map((k) => (
            <div
              key={k.label}
              style={{
                flex: 1,
                backgroundColor: COLORS.obsidianCard,
                border: `1.5px solid ${COLORS.obsidianBorder}`,
                borderRadius: 10,
                padding: "26px 28px",
              }}
            >
              <div style={{ fontFamily: MONO_FONT, fontSize: 15, color: COLORS.slate }}>{k.label}</div>
              <div style={{ fontFamily: SANS_FONT, fontSize: 48, fontWeight: 800, color: k.accent, marginTop: 10 }}>{k.val}</div>
              <div style={{ fontFamily: MONO_FONT, fontSize: 16, color: COLORS.creamMuted, marginTop: 6 }}>{k.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S20: Uncapped Direct Signings Bypass Diagram
export const UncappedBypassDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pipeDraw = interpolate(frame, [20, 95], [1000, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "64px 96px 130px" }}>
      <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.18em" }}>
        ● DEC 9, 2026 RULE CHANGE · SALARY CAP BYPASS
      </div>
      <div style={{ fontFamily: SERIF_FONT, fontSize: 52, fontWeight: 700, color: COLORS.cream, marginTop: 10 }}>
        How 3 Uncapped Direct Signings Break the Purse Ceiling
      </div>

      <svg viewBox="0 0 1720 640" style={{ width: "100%", height: 620, marginTop: 16 }}>
        {/* Locked salary cap box */}
        <rect x="40" y="180" width="440" height="260" rx="14" fill={COLORS.obsidianCard} stroke={COLORS.slate} strokeWidth={3} />
        <text x="260" y="255" textAnchor="middle" fill={COLORS.slate} fontFamily={MONO_FONT} fontSize={22} fontWeight={700}>
          REGULAR AUCTION CAP
        </text>
        <text x="260" y="330" textAnchor="middle" fill={COLORS.cream} fontFamily={SANS_FONT} fontSize={54} fontWeight={800}>
          PKR 45 CR
        </text>
        <text x="260" y="382" textAnchor="middle" fill={COLORS.creamMuted} fontFamily={MONO_FONT} fontSize={20}>
          (~₹15.1 cr · Local + Squad)
        </text>

        {/* 3 Glowing Bypass Pipes */}
        {[
          { y: 110, label: "DIRECT SIGNING #1 · MARSH ($2.8M/YR)", color: COLORS.pslEmerald },
          { y: 310, label: "DIRECT SIGNING #2 · LIVINGSTONE ($1.17M/YR)", color: COLORS.amber },
          { y: 510, label: "DIRECT SIGNING #3 · UNLIMITED CEILING", color: COLORS.crimson },
        ].map((slot, i) => {
          const pop = spring({ frame: Math.max(0, frame - 45 - i * 24), fps, config: SPRINGS.snappy });
          return (
            <g key={slot.label}>
              <path
                d={`M 480 310 C 680 310, 740 ${slot.y}, 940 ${slot.y}`}
                fill="none"
                stroke={slot.color}
                strokeWidth={6}
                strokeDasharray="1000"
                strokeDashoffset={pipeDraw}
              />
              <g opacity={pop}>
                <rect x="945" y={slot.y - 52} width="720" height="104" rx="12" fill={COLORS.obsidianCard} stroke={slot.color} strokeWidth={3} />
                <text x="980" y={slot.y - 8} fill={slot.color} fontFamily={MONO_FONT} fontSize={21} fontWeight={700}>
                  OUTSIDE SALARY CAP · NO AUCTION BIDDING
                </text>
                <text x="980" y={slot.y + 30} fill={COLORS.cream} fontFamily={SANS_FONT} fontSize={25} fontWeight={700}>
                  {slot.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// S23: Arbitrage Slope Chart (Marsh & Livingstone)
export const ArbitrageSlopeChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw1 = interpolate(frame, [18, 72], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const draw2 = interpolate(frame, [68, 120], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badgePop = spring({ frame: Math.max(0, frame - 85), fps, config: SPRINGS.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "68px 100px 135px" }}>
      <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.18em" }}>
        ● GEAR 4 · SALARY ARBITRAGE (ANNUAL INR EQUIVALENT)
      </div>
      <div style={{ fontFamily: SERIF_FONT, fontSize: 54, fontWeight: 700, color: COLORS.cream, marginTop: 10 }}>
        Targeting Under-Priced IPL Retentions &amp; Trades
      </div>

      <svg viewBox="0 0 1720 620" style={{ width: "100%", height: 590, marginTop: 18 }}>
        {/* Left Axis IPL, Right Axis PSL */}
        <line x1="340" y1="70" x2="340" y2="550" stroke={COLORS.iplBlue} strokeWidth={4} />
        <line x1="1380" y1="70" x2="1380" y2="550" stroke={COLORS.pslEmerald} strokeWidth={4} />
        <text x="340" y="46" textAnchor="middle" fill={COLORS.iplBlue} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
          IPL 2027 CONTRACT
        </text>
        <text x="1380" y="46" textAnchor="middle" fill={COLORS.pslEmerald} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
          PSL 2027 DIRECT DEAL
        </text>

        {/* Marsh Slope: ₹3.4 cr (y=485) -> ₹26.1 cr/yr (y=110) */}
        <line
          x1="340"
          y1="485"
          x2={340 + 1040 * draw1}
          y2={485 - 375 * draw1}
          stroke={COLORS.pslEmerald}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <circle cx="340" cy="485" r="12" fill={COLORS.iplBlue} />
        <text x="310" y="493" textAnchor="end" fill={COLORS.cream} fontFamily={SANS_FONT} fontSize={26} fontWeight={700}>
          Marsh · ₹3.4 cr (LSG)
        </text>
        {draw1 > 0.9 && (
          <>
            <circle cx="1380" cy="110" r="14" fill={COLORS.pslEmerald} />
            <text x="1410" y="118" fill={COLORS.pslEmerald} fontFamily={SANS_FONT} fontSize={28} fontWeight={800}>
              ₹26.1 cr/yr (7.7×)
            </text>
          </>
        )}

        {/* Livingstone Slope: ₹6.0 cr (y=425) -> ₹10.9 cr/yr (y=325) */}
        <line
          x1="340"
          y1="425"
          x2={340 + 1040 * draw2}
          y2={425 - 100 * draw2}
          stroke={COLORS.amber}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <circle cx="340" cy="425" r="11" fill={COLORS.iplBlue} />
        <text x="310" y="433" textAnchor="end" fill={COLORS.creamMuted} fontFamily={SANS_FONT} fontSize={24} fontWeight={600}>
          Livingstone · ₹6.0 cr (CSK)
        </text>
        {draw2 > 0.9 && (
          <>
            <circle cx="1380" cy="325" r="13" fill={COLORS.amber} />
            <text x="1410" y="333" fill={COLORS.amber} fontFamily={SANS_FONT} fontSize={26} fontWeight={800}>
              ₹10.9 cr/yr (1.8×)
            </text>
          </>
        )}

        {/* Center Callout */}
        <g opacity={badgePop}>
          <rect x="690" y="465" width="340" height="72" rx="10" fill={COLORS.obsidianCard} stroke={COLORS.amber} strokeWidth={2.5} />
          <text x="860" y="510" textAnchor="middle" fill={COLORS.amber} fontFamily={MONO_FONT} fontSize={22} fontWeight={700}>
            + DAVID WARNER: UNSOLD → $400K
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// S27: Currency Trap Balance Scale
export const CurrencyTrapScale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tilt = interpolate(spring({ frame: Math.max(0, frame - 20), fps, config: SPRINGS.editorial }), [0, 1], [0, -14]);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "68px 100px 135px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.crimson, letterSpacing: "0.18em" }}>
            ● THE CURRENCY TRAP · FX MISMATCH
          </div>
          <div style={{ fontFamily: SERIF_FONT, fontSize: 54, fontWeight: 700, color: COLORS.cream, marginTop: 10 }}>
            Earning in PKR. Paying Megastars in USD.
          </div>
        </div>
        <div
          style={{
            backgroundColor: COLORS.crimsonSoft,
            border: `2px solid ${COLORS.crimson}`,
            color: COLORS.crimson,
            fontFamily: MONO_FONT,
            fontSize: 22,
            fontWeight: 700,
            padding: "12px 22px",
            borderRadius: 8,
          }}
        >
          1 USD = PKR 276.56
        </div>
      </div>

      <svg viewBox="0 0 1720 620" style={{ width: "100%", height: 580 }}>
        {/* Fulcrum */}
        <polygon points="860,320 790,540 930,540" fill={COLORS.obsidianCard} stroke={COLORS.slate} strokeWidth={3} />
        {/* Tilting beam */}
        <g transform={`rotate(${tilt} 860 320)`}>
          <line x1="260" y1="320" x2="1460" y2="320" stroke={COLORS.cream} strokeWidth={10} strokeLinecap="round" />
          {/* Left heavy USD weight */}
          <rect x="190" y="185" width="240" height="130" rx="14" fill={COLORS.iplGold} stroke={COLORS.obsidian} strokeWidth={4} />
          <text x="310" y="245" textAnchor="middle" fill={COLORS.obsidian} fontFamily={SANS_FONT} fontSize={44} fontWeight={800}>
            $1.0M
          </text>
          <text x="310" y="286" textAnchor="middle" fill={COLORS.obsidian} fontFamily={MONO_FONT} fontSize={18} fontWeight={700}>
            OVERSEAS SALARY
          </text>

          {/* Right PKR cost pan */}
          <rect x="1220" y="185" width="320" height="130" rx="14" fill={COLORS.obsidianCard} stroke={COLORS.crimson} strokeWidth={4} />
          <text x="1380" y="245" textAnchor="middle" fill={COLORS.crimson} fontFamily={SANS_FONT} fontSize={42} fontWeight={800}>
            PKR 27.66 CR
          </text>
          <text x="1380" y="286" textAnchor="middle" fill={COLORS.creamMuted} fontFamily={MONO_FONT} fontSize={18} fontWeight={700}>
            61% OF ENTIRE BASE CAP!
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// S32: 6-League Lifetime Global Blacklist Web
export const BlacklistWebDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leagues = [
    { name: "IPL", sub: "India · Lifetime Ban", angle: -90 },
    { name: "SA20", sub: "6/6 IPL-Owned", angle: -30 },
    { name: "ILT20", sub: "UAE · MI / DC / KKR", angle: 30 },
    { name: "MLC", sub: "USA · MI / KKR / CSK", angle: 90 },
    { name: "CPL", sub: "Caribbean · TKR / RR", angle: 150 },
    { name: "HUNDRED", sub: "UK · 4/8 IPL-Owned", angle: 210 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, padding: "56px 96px 125px" }}>
      <div style={{ fontFamily: MONO_FONT, fontSize: 18, fontWeight: 700, color: COLORS.crimson, letterSpacing: "0.18em" }}>
        ● BCCI &amp; INDIAN CO-OWNER DETERRENCE · DEC 16, 2026
      </div>
      <div style={{ fontFamily: SERIF_FONT, fontSize: 52, fontWeight: 700, color: COLORS.cream, marginTop: 8 }}>
        The 6-League Global Blacklist Warning
      </div>

      <svg viewBox="0 0 1720 660" style={{ width: "100%", height: 630 }}>
        {leagues.map((lg, idx) => {
          const rad = (lg.angle * Math.PI) / 180;
          const x = 860 + Math.cos(rad) * 440;
          const y = 330 + Math.sin(rad) * 235;
          const pop = spring({ frame: Math.max(0, frame - 22 - idx * 14), fps, config: SPRINGS.snappy });

          return (
            <g key={lg.name} opacity={pop}>
              <line x1="860" y1="330" x2={x} y2={y} stroke={COLORS.crimson} strokeWidth={3.5} strokeDasharray="8 6" />
              <rect x={x - 120} y={y - 46} width="240" height="92" rx="12" fill={COLORS.obsidianCard} stroke={COLORS.crimson} strokeWidth={3} />
              <text x={x} y={y - 6} textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={26} fontWeight={700}>
                🔒 {lg.name}
              </text>
              <text x={x} y={y + 26} textAnchor="middle" fill={COLORS.creamMuted} fontFamily={SANS_FONT} fontSize={17}>
                {lg.sub}
              </text>
            </g>
          );
        })}

        {/* Central crimson core */}
        <circle cx="860" cy="330" r="108" fill={COLORS.crimson} stroke={COLORS.cream} strokeWidth={4} />
        <text x="860" y="320" textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
          LIFETIME
        </text>
        <text x="860" y="354" textAnchor="middle" fill={COLORS.cream} fontFamily={MONO_FONT} fontSize={24} fontWeight={700}>
          BLACKLIST
        </text>
      </svg>
    </AbsoluteFill>
  );
};
