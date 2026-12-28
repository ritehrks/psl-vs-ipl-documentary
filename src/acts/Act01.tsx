import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { ArchivalPhotoCard } from "../components/ArchivalPhotoCard";
import { ArchivalVideoFrame } from "../components/ArchivalVideoFrame";
import { ChapterTitleCard } from "../components/ChapterTitleCard";
import {
  EvidenceTimeline,
  FollowMoneyTransition,
  MediaRightsChasmChart,
} from "../components/CodedVectorCharts";
import { StylizedIllustrationBeat } from "../components/EditorialVectors";
import { KineticStatCallout } from "../components/KineticStatCallout";
import { NewspaperHighlight } from "../components/NewspaperHighlight";
import { ACTS, getSceneTiming } from "../data/timeline";
import { COLORS, MONO_FONT, SERIF_FONT } from "../theme/tokens";

const S04TitleDropOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const show = interpolate(frame, [260, 290], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (show <= 0.01) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(11, 14, 20, ${0.95 * show})`,
        justifyContent: "center",
        alignItems: "center",
        opacity: show,
      }}
    >
      <div style={{ fontFamily: MONO_FONT, fontSize: 22, color: COLORS.amber, letterSpacing: "0.26em" }}>
        INVESTIGATIVE DOCUMENTARY
      </div>
      <div style={{ fontFamily: SERIF_FONT, fontSize: 96, fontWeight: 700, color: COLORS.cream, marginTop: 18 }}>
        THE $8.4 MILLION GAMBLE
      </div>
      <div style={{ fontFamily: MONO_FONT, fontSize: 24, color: COLORS.pslEmerald, marginTop: 16 }}>
        HOW PSL IS RAIDING THE IPL
      </div>
    </AbsoluteFill>
  );
};

export const Act01: React.FC = () => {
  const actStart = ACTS[0].startFrame;
  const rel = (id: string) => {
    const s = getSceneTiming(id);
    return { from: s.startFrame - actStart, durationInFrames: s.durationInFrames };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <Sequence {...rel("S01")}>
        <ArchivalPhotoCard
          filename="s01_marsh_ipl.jpg"
          tagText="BREAKING · DEC 13, 2026"
          tagColor={COLORS.crimson}
          headline="Mitchell Marsh Walks Away From the IPL"
          subline="Australia’s T20I captain drops his ₹3.4 crore Lucknow Super Giants retention and announces IPL retirement."
          sourceCredit="SOURCE: DAVE MORTON / WIKIMEDIA COMMONS (PD)"
          stampText="DEC 13 · WITHDRAWN"
          stampDelayFrames={130}
          desaturateAfterFrame={115}
        />
      </Sequence>

      <Sequence {...rel("S02")}>
        <KineticStatCallout
          kicker="24 HOURS LATER · DEC 14, 2026"
          headline="Hyderabad Kingsmen Unveil a Record $8.4M Deal"
          stats={[
            {
              label: "LSG IPL RETENTION",
              valuePrefix: "₹",
              targetNumber: 3.4,
              decimals: 1,
              valueSuffix: " CR",
              subtext: "Single-season IPL 2027 retention (~$367K/yr)",
              accent: COLORS.iplBlue,
            },
            {
              label: "HYDERABAD KINGSMEN (PSL)",
              valuePrefix: "$",
              targetNumber: 8.4,
              decimals: 1,
              valueSuffix: "M",
              subtext: "3-year guaranteed deal ($2.8M/yr ≈ ₹26.1 cr/yr)",
              accent: COLORS.pslEmerald,
            },
          ]}
          multiplierBadge="7.7× HIS IPL ANNUAL SALARY"
          multiplierColor={COLORS.amber}
        />
      </Sequence>

      <Sequence {...rel("S03")}>
        <ArchivalPhotoCard
          filename="s03_livingstone.jpg"
          tagText="IPL 2027 AUCTION DAY · DEC 16, 2026"
          tagColor={COLORS.pslEmerald}
          headline="Liam Livingstone Quits CSK for Karachi Kings"
          subline="Walks away from a ₹6 crore Chennai trade on auction day for a reported 3-year, $3.5 million PSL contract."
          sourceCredit="SOURCE: THE PSL DESK (DEC 2026)"
          stampText="KARACHI KINGS · $3.5M"
          stampColor={COLORS.pslEmerald}
          stampDelayFrames={120}
        />
      </Sequence>

      <Sequence {...rel("S04")}>
        <ArchivalVideoFrame
          filename="s04_stars_broll.mp4"
          timecodeLabel="PSL 11 ARCHIVE"
          sourceCredit="SOURCE: TAPMAD / YOUTUBE"
          overlayTitle="The December 2026 Overseas Exodus"
          overlaySubtitle="KUSAL MENDIS ($1.5M) · DARYL MITCHELL ($1M) · STEVE SMITH (AUD 4.5M) · DAVID WARNER ($400K)"
        >
          <S04TitleDropOverlay />
        </ArchivalVideoFrame>
      </Sequence>

      <Sequence {...rel("S05")}>
        <ChapterTitleCard
          actLabel="ACT I · THE PARADOX"
          title="The December Shockwave"
          subtitle="IPL Business Value: $20.6 Billion  vs.  PSL Value: ~$260 Million — A 79× Valuation Gap"
          accentColor={COLORS.iplGold}
        />
      </Sequence>

      <Sequence {...rel("S06")}>
        <MediaRightsChasmChart />
      </Sequence>

      <Sequence {...rel("S07")}>
        <EvidenceTimeline
          kicker="2016 – 2024 · PEACEFUL COEXISTENCE"
          headline="Nine Seasons Without a Single Clash"
          milestones={[
            { year: "2016", label: "PSL Launches", detail: "5 teams in Feb–Mar window, zero IPL overlap", accent: COLORS.pslEmerald },
            { year: "2018", label: "6-Team Growth", detail: "Multan Sultans added; steady Feb–Mar calendar", accent: COLORS.pslEmerald },
            { year: "2023", label: "IPL $6.2B Deal", detail: "₹48,390 cr 5-year IPL media rights begin", accent: COLORS.iplBlue },
            { year: "2024", label: "Last Calm Year", detail: "PSL finishes March 18 before IPL opens", accent: COLORS.amber },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S08")}>
        <ArchivalVideoFrame
          filename="s08_pakistan_stadium.mp4"
          timecodeLabel="LAHORE · 2025 CLASH"
          sourceCredit="SOURCE: EVENTS & HAPPENINGS SPORTS / YOUTUBE"
          overlayTitle="Champions Trophy 2025 Forces the Collision"
          overlaySubtitle="PSL SHIFTS TO APRIL–MAY · FIRST HEAD-TO-HEAD WINDOW CLASH WITH IPL"
          accentColor={COLORS.crimson}
        />
      </Sequence>

      <Sequence {...rel("S09")}>
        <NewspaperHighlight
          kicker="2025 – 2026 · REVERSE POACHING"
          badgeText="PCB BANS ISSUED"
          badgeColor={COLORS.crimson}
          clippings={[
            {
              publication: "PCB OFFICIAL RELEASE",
              date: "APR 10, 2025",
              headline: "Corbin Bosch Banned 1 Year After Ditching Peshawar Zalmi for Mumbai Indians",
              quote: "South African all-rounder Corbin Bosch withdrew from Peshawar Zalmi to join Mumbai Indians as an IPL 2025 replacement, receiving a one-year PSL ban and fine.",
              highlightText: "one-year PSL ban and fine",
              stamp: "1-YR BAN",
            },
            {
              publication: "CRICKET RECORD",
              date: "APR 14, 2026",
              headline: "Blessing Muzarabani Handed 2-Year PSL Ban After KKR Switch",
              quote: "After agreeing to represent Islamabad United, Zimbabwe pacer Blessing Muzarabani joined Kolkata Knight Riders in IPL 2026 — triggering a doubled two-year ban.",
              highlightText: "doubled two-year ban",
              stamp: "2-YR BAN",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S10")}>
        <ArchivalPhotoCard
          filename="s10_gaddafi_stadium.jpg"
          tagText="2026 PIVOT · LAHORE"
          tagColor={COLORS.pslEmerald}
          headline="Pakistan Refuses to Surrender April–May"
          subline="Instead of retreating to February, the PCB upgrades stadiums, expands to 8 teams, and goes straight on offense."
          sourceCredit="SOURCE: PCB / WIKIMEDIA COMMONS (CC0)"
          stampText="2026: DOUBLE DOWN"
          stampColor={COLORS.pslEmerald}
          stampDelayFrames={110}
        />
      </Sequence>

      <Sequence {...rel("S11")}>
        <StylizedIllustrationBeat
          variant="muscle_vs_bubble"
          kicker="THE CENTRAL QUESTION"
          headline="Real Financial Muscle — or a Ticking Bubble?"
          subline="How did a league with 44× smaller TV rights suddenly write multi-million-dollar checks to raid IPL stars?"
        />
      </Sequence>

      <Sequence {...rel("S12")}>
        <FollowMoneyTransition />
      </Sequence>
    </AbsoluteFill>
  );
};
