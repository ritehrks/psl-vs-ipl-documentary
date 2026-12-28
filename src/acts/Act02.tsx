import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ArchivalPhotoCard } from "../components/ArchivalPhotoCard";
import { ArchivalVideoFrame } from "../components/ArchivalVideoFrame";
import { ChapterTitleCard } from "../components/ChapterTitleCard";
import {
  ArbitrageSlopeChart,
  PcbSenateRevenueChart,
  UncappedBypassDiagram,
} from "../components/CodedVectorCharts";
import { EditorialMapPath } from "../components/EditorialMapPath";
import { StylizedIllustrationBeat } from "../components/EditorialVectors";
import { KineticStatCallout } from "../components/KineticStatCallout";
import { NewspaperHighlight } from "../components/NewspaperHighlight";
import { ACTS, getSceneTiming } from "../data/timeline";
import { COLORS, MONO_FONT } from "../theme/tokens";

export const Act02: React.FC = () => {
  const actStart = ACTS[1].startFrame;
  const rel = (id: string) => {
    const s = getSceneTiming(id);
    return { from: s.startFrame - actStart, durationInFrames: s.durationInFrames };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <Sequence {...rel("S13")}>
        <ChapterTitleCard
          actLabel="ACT II · THE ENGINE"
          title="Follow the Money"
          subtitle="Four financial gears power PSL’s 2026–2027 spending surge."
          accentColor={COLORS.pslEmerald}
        />
      </Sequence>

      <Sequence {...rel("S14")}>
        <EditorialMapPath
          mode="pakistan_expansion"
          kicker="GEAR 1 · 8-TEAM EXPANSION (JAN–FEB 2026)"
          headline="New Franchises Pay 3× to 7× Legacy Fees"
          subline="Expanding from 6 to 8 teams unlocked PKR 8.82 billion (~$31.9M) in annual franchise fee revenue."
        />
      </Sequence>

      <Sequence {...rel("S15")}>
        <KineticStatCallout
          kicker="FEB 9, 2026 · RECORD FRANCHISE RE-AUCTION"
          headline="Walee Technologies Buys Rawalpindiz"
          stats={[
            {
              label: "ANNUAL FRANCHISE FEE",
              valuePrefix: "PKR ",
              targetNumber: 245,
              valueSuffix: " CR",
              subtext: "~$8.8M per year — highest fee in PSL history",
              accent: COLORS.pslEmerald,
            },
            {
              label: "10-YEAR COMMITMENT",
              valuePrefix: "PKR ",
              targetNumber: 24.5,
              decimals: 1,
              valueSuffix: "B",
              subtext: "Relocated original Multan franchise to Rawalpindi",
              accent: COLORS.amber,
            },
          ]}
          multiplierBadge="7.2× QUETTA GLADIATORS’ ANNUAL FEE"
          multiplierColor={COLORS.amber}
        />
      </Sequence>

      <Sequence {...rel("S16")}>
        <PcbSenateRevenueChart />
      </Sequence>

      <Sequence {...rel("S17")}>
        <ArchivalPhotoCard
          filename="s17_broadcast_stadium.jpg"
          tagText="FEB 28, 2026 · WALEE TECHNOLOGIES"
          tagColor={COLORS.amber}
          headline="Record $93M Domestic Broadcast Deal"
          subline="PKR 26.11 billion over 4 years (2026–2029) for Pakistan TV & streaming — lifting per-match value by 21%."
          sourceCredit="SOURCE: A CRICKET PREMI / WIKIMEDIA COMMONS (CC BY-SA 4.0)"
          stampText="+21% PER MATCH"
          stampColor={COLORS.pslEmerald}
          stampDelayFrames={110}
        />
      </Sequence>

      <Sequence {...rel("S18")}>
        <NewspaperHighlight
          kicker="BBC SPORT INTERVIEW · DEC 2026"
          badgeText="95% CENTRAL POOL TO TEAMS"
          badgeColor={COLORS.pslEmerald}
          clippings={[
            {
              publication: "BBC SPORT / THE INDIAN EXPRESS",
              date: "DEC 17–18, 2026",
              headline: "Other leagues may not be comfortable sharing profits with players, says PSL CEO",
              quote: "If we want to take a huge chunk and spend it on players, it is a conscious decision. We are trying to be the best. That has been declared as the new vision for the next 10 years.",
              highlightText: "a conscious decision",
              speaker: "Salman Naseer, CEO, Pakistan Super League (PKR 85 cr min guarantee/team)",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S19")}>
        <ArchivalVideoFrame
          filename="s19_auction_broll.mp4"
          timecodeLabel="FEB 11, 2026 · FIRST PSL AUCTION"
          sourceCredit="SOURCE: SUNO SPORTS / YOUTUBE"
          overlayTitle="From PKR 45 Cr Cap to the Dec 9 Loophole"
          overlaySubtitle="PCB CHAIRMAN MOHSIN NAQVI OPENS UNCAPPED OVERSEAS DIRECT SIGNINGS"
          accentColor={COLORS.crimson}
        />
      </Sequence>

      <Sequence {...rel("S20")}>
        <UncappedBypassDiagram />
      </Sequence>

      <Sequence {...rel("S21")}>
        <StylizedIllustrationBeat
          variant="escrow_vault"
          kicker="GEAR 3 · PRIVATE BILLIONAIRE CAPITAL"
          headline="TV Money Isn’t Writing the $8.4M Check"
          subline="Hyderabad Kingsmen owner Fawad Sarwar (US healthcare entrepreneur, FKS Group) funded Mitchell Marsh’s deal from personal wealth backed by third-party escrow."
        />
      </Sequence>

      <Sequence {...rel("S22")}>
        <NewspaperHighlight
          kicker="THE LOSS-LEADER PLAYBOOK"
          badgeText="BUYING CREDIBILITY"
          badgeColor={COLORS.amber}
          clippings={[
            {
              publication: "THE GUARDIAN / THEPRINT",
              date: "DEC 17, 2026",
              headline: "How did Pakistan Super League get the financial muscle to compete for IPL talent?",
              quote: "This is basically the cricketing equivalent of early Abu Dhabi-era Manchester City blowing the family cash on Robinho and Wayne Bridge: a statement, a loss leader, a way of signalling to the world that you're open for business.",
              highlightText: "a statement, a loss leader",
              speaker: "Jonathan Liew, Cricket Writer, The Guardian",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S23")}>
        <ArbitrageSlopeChart />
      </Sequence>

      <Sequence {...rel("S24")}>
        <ArchivalPhotoCard
          filename="s24_marsh_portrait.jpg"
          tagText="46 DAYS (PSL) vs 65 DAYS (IPL)"
          tagColor={COLORS.pslEmerald}
          headline="“Commercially Amazing, Plus More Family Time”"
          subline="Mitchell Marsh cited a shorter window ahead of the 2027 WTC Final, ODI World Cup, and 2028 LA Olympics."
          sourceCredit="SOURCE: DAVID MOLLOY PHOTOGRAPHY / WIKIMEDIA COMMONS (CC BY 2.0)"
          kenBurnsDirection="out"
          footerBar={
            <div style={{ display: "flex", gap: 24, fontFamily: MONO_FONT, fontSize: 18 }}>
              <div style={{ backgroundColor: COLORS.pslEmerald, color: COLORS.obsidian, padding: "8px 18px", borderRadius: 6, fontWeight: 700 }}>
                PSL 2027: MAR 18 – MAY 2 (46 DAYS)
              </div>
              <div style={{ backgroundColor: COLORS.iplBlue, color: COLORS.cream, padding: "8px 18px", borderRadius: 6, fontWeight: 700 }}>
                IPL 2027: MAR 27 – MAY 30 (65 DAYS)
              </div>
            </div>
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};
