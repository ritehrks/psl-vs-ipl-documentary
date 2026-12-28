import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ArchivalPhotoCard } from "../components/ArchivalPhotoCard";
import { ArchivalVideoFrame } from "../components/ArchivalVideoFrame";
import { ChapterTitleCard } from "../components/ChapterTitleCard";
import { EvidenceTimeline } from "../components/CodedVectorCharts";
import { EditorialMapPath } from "../components/EditorialMapPath";
import { StylizedIllustrationBeat } from "../components/EditorialVectors";
import { ACTS, getSceneTiming } from "../data/timeline";
import { COLORS, MONO_FONT, SERIF_FONT } from "../theme/tokens";

export const Act04: React.FC = () => {
  const actStart = ACTS[3].startFrame;
  const rel = (id: string) => {
    const s = getSceneTiming(id);
    return { from: s.startFrame - actStart, durationInFrames: s.durationInFrames };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <Sequence {...rel("S35")}>
        <ChapterTitleCard
          actLabel="ACT IV · THE REAL IMPACT"
          title="The Real Impact on IPL"
          subtitle="Is PSL a true rival to India’s $20.6B colossus — or a high-stakes inflation catalyst?"
          accentColor={COLORS.iplBlue}
        />
      </Sequence>

      <Sequence {...rel("S36")}>
        <ArchivalPhotoCard
          filename="s36_ipl_stadium.jpg"
          tagText="DEC 25, 2026 · DELHI CAPITALS CO-OWNER"
          tagColor={COLORS.iplBlue}
          headline="“A Retirement Package” — Parth Jindal"
          subline="IPL franchises insist the core Indian fanbase, broadcast dominance, and prime-age superstars remain untouchable — comparing PSL’s 35+ deals to Saudi Pro League or MLS."
          sourceCredit="SOURCE: WIKIMEDIA COMMONS (CC BY-SA 4.0)"
          stampText="CORE AUDIENCE INTACT"
          stampColor={COLORS.iplBlue}
          stampDelayFrames={115}
        />
      </Sequence>

      <Sequence {...rel("S37")}>
        <StylizedIllustrationBeat
          variant="red_flag_tower"
          kicker="THE REAL PRESSURE POINT · AUCTION INFLATION"
          headline="Middle-Tier Overseas Stars Now Have Leverage"
          subline="Even if prime icons stay in IPL, mid-tier overseas veterans priced at ₹3–6 cr suddenly have a credible $1M–$2.8M floor — raising a red flag for IPL auction base prices and purse math."
        />
      </Sequence>

      <Sequence {...rel("S38")}>
        <EditorialMapPath
          mode="liv_golf_parallel"
          kicker="SPORTS ECONOMICS PARALLEL · LIV GOLF vs PGA"
          headline="The Upfront Loss-Leader Playbook"
          subline="Like LIV Golf challenging the PGA Tour, PSL is burning private billionaire cash today to force global visibility — betting that TV rights will eventually catch up."
        />
      </Sequence>

      <Sequence {...rel("S39")}>
        <EvidenceTimeline
          kicker="THE 2029–2030 MOMENT OF TRUTH"
          headline="When the Escrow Runs Out & Rights Renew"
          milestones={[
            {
              year: "2027",
              label: "Direct Clash Begins",
              detail: "PSL (Mar 18–May 2) collides head-on with IPL (Mar 27–May 30).",
              accent: COLORS.pslEmerald,
            },
            {
              year: "2028",
              label: "IPL Next Media Cycle",
              detail: "BCCI renegotiates mega broadcast rights beyond the ₹48,390 cr deal.",
              accent: COLORS.iplBlue,
            },
            {
              year: "2029",
              label: "PSL TV Deal Expires",
              detail: "Walee’s 4-yr PKR 26.11B deal ends — must surge to justify $8.4M contracts.",
              accent: COLORS.amber,
            },
            {
              year: "2030",
              label: "Verdict Delivered",
              detail: "Either a true two-league market emerges — or the billionaire bubble bursts.",
              accent: COLORS.crimson,
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S40")}>
        <ArchivalVideoFrame
          filename="s40_night_stadium.mp4"
          timecodeLabel="FINALE · CRICKET’S NEW COLD WAR"
          sourceCredit="SOURCE: STADIUM ARCHIVE / YOUTUBE"
          accentColor={COLORS.amber}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, rgba(11,14,20,0.35) 0%, rgba(11,14,20,0.88) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "0 120px",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 20, fontWeight: 700, color: COLORS.amber, letterSpacing: "0.24em" }}>
              THE $8.4 MILLION GAMBLE
            </div>
            <div style={{ fontFamily: SERIF_FONT, fontSize: 66, fontWeight: 700, color: COLORS.cream, marginTop: 18, lineHeight: 1.1 }}>
              Muscle, or a Bubble Waiting to Pop?
            </div>
            <div
              style={{
                width: 120,
                height: 4,
                backgroundColor: COLORS.pslEmerald,
                marginTop: 28,
                borderRadius: 2,
              }}
            />
          </div>
        </ArchivalVideoFrame>
      </Sequence>
    </AbsoluteFill>
  );
};
