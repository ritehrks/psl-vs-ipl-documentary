import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ArchivalPhotoCard } from "../components/ArchivalPhotoCard";
import { ChapterTitleCard } from "../components/ChapterTitleCard";
import { BlacklistWebDiagram, CurrencyTrapScale } from "../components/CodedVectorCharts";
import { EditorialMapPath } from "../components/EditorialMapPath";
import { StylizedIllustrationBeat } from "../components/EditorialVectors";
import { KineticStatCallout } from "../components/KineticStatCallout";
import { NewspaperHighlight } from "../components/NewspaperHighlight";
import { ACTS, getSceneTiming } from "../data/timeline";
import { COLORS } from "../theme/tokens";

export const Act03: React.FC = () => {
  const actStart = ACTS[2].startFrame;
  const rel = (id: string) => {
    const s = getSceneTiming(id);
    return { from: s.startFrame - actStart, durationInFrames: s.durationInFrames };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian }}>
      <Sequence {...rel("S25")}>
        <ChapterTitleCard
          actLabel="ACT III · THE CRACKS"
          title="Cracks in the Gamble"
          subtitle="Behind the $8.4M headlines lie franchise distress, FX pressure, domestic unrest, and BCCI’s deterrence wall."
          accentColor={COLORS.crimson}
        />
      </Sequence>

      <Sequence {...rel("S26")}>
        <NewspaperHighlight
          kicker="FRANCHISE DISTRESS · NOV 2025 – MAR 2026"
          badgeText="OWNER EXIT & DISTRESS"
          badgeColor={COLORS.crimson}
          clippings={[
            {
              publication: "DAWN / ESPNCRICINFO",
              date: "NOV 2025",
              headline: "Ali Tareen steps down from Multan Sultans after years of red ink",
              quote: "I have endured financial losses year after year. Standing on my feet is better than running the team on my knees.",
              highlightText: "financial losses year after year",
              speaker: "Ali Tareen, Former Owner, Multan Sultans",
            },
            {
              publication: "GEO SUPER / PCB RECORDS",
              date: "JAN – MAR 2026",
              headline: "Sialkot Stallionz hit financial distress weeks after PKR 185 cr bid",
              quote: "Within weeks of buying Sialkot for PKR 1.85 billion per year, OZ Developers faced cash-flow strain — forcing a quick restructuring into Multan Sultans under CD Ventures (Gohar Shah) at PKR 200 cr/year.",
              highlightText: "cash-flow strain",
              speaker: "PSL 2026 Expansion Restructuring Filing",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S27")}>
        <CurrencyTrapScale />
      </Sequence>

      <Sequence {...rel("S28")}>
        <NewspaperHighlight
          kicker="GLOBAL CRICKET SKEPTICS · DEC 2026"
          badgeText="UNSUSTAINABLE ECONOMICS?"
          badgeColor={COLORS.crimson}
          clippings={[
            {
              publication: "LALIT MODI · X / PUBLIC STATEMENT",
              date: "DEC 2026",
              headline: "Former IPL Founder Calls Out PSL Unit Economics",
              quote: "The ECONOMICS DON’T LIE... Will it last — Definitely Not.",
              highlightText: "Will it last — Definitely Not",
              speaker: "Lalit Modi, Founder & Former Chairman, IPL",
            },
            {
              publication: "WISDEN / SKY SPORTS PODCAST",
              date: "DEC 2026",
              headline: "Questions Over Capital Source & Grassroots Drain",
              quote: "Where is this sudden money coming from — government money? Meanwhile Nasser Hussain warns mega-salaries risk draining grassroots funding.",
              highlightText: "government money",
              speaker: "Mark Butcher & Nasser Hussain, England Cricket Analysts",
            },
            {
              publication: "BBC SPORT / TELEGRAPH",
              date: "DEC 27, 2026",
              headline: "ECB CEO Questions How PSL Franchises Fund Record Deals",
              quote: "I have no idea how they are funding that... It is not sustainable.",
              highlightText: "It is not sustainable",
              speaker: "Richard Gould, Chief Executive, ECB",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S29")}>
        <KineticStatCallout
          kicker="THE DOMESTIC PAY CHASM · PSL 2027"
          headline="One Foreign Star vs. Pakistan’s Flagship Icons"
          stats={[
            {
              label: "MITCHELL MARSH (HYDERABAD)",
              valuePrefix: "PKR ",
              targetNumber: 77.4,
              decimals: 1,
              valueSuffix: " CR/YR",
              subtext: "$2.8M/yr uncapped direct signing",
              accent: COLORS.crimson,
            },
            {
              label: "SAIM AYUB (TOP LOCAL)",
              valuePrefix: "PKR ",
              targetNumber: 12.6,
              decimals: 1,
              valueSuffix: " CR",
              subtext: "Highest Pakistani earner — 6.1× less than Marsh",
              accent: COLORS.pslEmerald,
            },
            {
              label: "BABAR AZAM / SHAHEEN AFRIDI",
              valuePrefix: "PKR ",
              targetNumber: 7.0,
              decimals: 1,
              valueSuffix: " CR",
              subtext: "11× less than Marsh’s annual PSL package",
              accent: COLORS.amber,
            },
          ]}
          multiplierBadge="11× PAY GAP SPARKED DOMESTIC REVOLT"
          multiplierColor={COLORS.crimson}
        />
      </Sequence>

      <Sequence {...rel("S30")}>
        <ArchivalPhotoCard
          filename="s30_haris_rauf.jpg"
          tagText="DEC 2026 · DOMESTIC PLAYERS PUSH BACK"
          tagColor={COLORS.crimson}
          headline="“Give Us Money As Well”"
          subline="Public criticism from Mohammad Hafeez and pacer Haris Rauf forced PCB Chairman Mohsin Naqvi to order an emergency domestic salary review on December 27, 2026."
          sourceCredit="SOURCE: WIKIMEDIA COMMONS (CC BY-SA 4.0)"
          stampText="DEC 27 SALARY REVIEW"
          stampColor={COLORS.amber}
          stampDelayFrames={120}
        />
      </Sequence>

      <Sequence {...rel("S31")}>
        <NewspaperHighlight
          kicker="BCCI COUNTER-STRIKE · DEC 16, 2026"
          badgeText="DOOR CLOSED FOREVER"
          badgeColor={COLORS.crimson}
          clippings={[
            {
              publication: "TIMES OF INDIA / ESPNCRICINFO",
              date: "DEC 16, 2026",
              headline: "BCCI Draws Hard Red Line on IPL ‘Retirements’ for PSL",
              quote: "There is no such thing as retiring from the IPL... if a player walks away to play a rival overlapping league, the door for the IPL or any assignment with the BCCI is closed forever.",
              highlightText: "door for the IPL or any assignment with the BCCI is closed forever",
              speaker: "Devajit Saikia, Honorary Secretary, BCCI",
            },
          ]}
        />
      </Sequence>

      <Sequence {...rel("S32")}>
        <BlacklistWebDiagram />
      </Sequence>

      <Sequence {...rel("S33")}>
        <StylizedIllustrationBeat
          variant="noc_stamp"
          kicker="BOARD RELEASE WALL · ECB & GLOBAL NOCS"
          headline="Red-Ball NOCs Blocked — Except for the IPL"
          subline="ECB CEO Richard Gould confirmed England denies red-ball NOCs for rival overlapping leagues ‘with one exception, and that is the IPL’ — backed by BCCI’s 20% board release fee."
        />
      </Sequence>

      <Sequence {...rel("S34")}>
        <EditorialMapPath
          mode="global_ipl_network"
          kicker="STRUCTURAL MOAT · THE GLOBAL IPL EMPIRE"
          headline="Six Leagues. One Interlocking Ownership Network."
          subline="Walking away from the IPL doesn’t just close India — it risks access to SA20 (6/6 IPL-owned), The Hundred (4/8), ILT20, MLC, and CPL."
        />
      </Sequence>
    </AbsoluteFill>
  );
};
