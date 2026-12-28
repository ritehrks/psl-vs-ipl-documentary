import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Act01 } from "./acts/Act01";
import { Act02 } from "./acts/Act02";
import { Act03 } from "./acts/Act03";
import { Act04 } from "./acts/Act04";
import { EnglishSubtitles } from "./components/EnglishSubtitles";
import { TimelineScrubber } from "./components/TimelineScrubber";
import { ACTS, SCENES } from "./data/timeline";
import { COLORS } from "./theme/tokens";

const SFX_MAP: Record<string, { file: string; volume: number }> = {
  whoosh: { file: "audio/whoosh.wav", volume: 0.22 },
  highlighter_tick: { file: "audio/highlighter_tick.wav", volume: 0.26 },
  chapter_hit: { file: "audio/chapter_hit.wav", volume: 0.32 },
};

export const Documentary: React.FC = () => {
  const frame = useCurrentFrame();
  // Subtle deterministic film grain seed shift every 3 frames (20fps editorial texture)
  const grainSeed = Math.floor(frame / 3) % 12;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      {/* Master 4-Act Visual Sequence */}
      <Sequence from={ACTS[0].startFrame} durationInFrames={ACTS[0].durationInFrames} name="Act 01 — The December Shockwave">
        <Act01 />
      </Sequence>
      <Sequence from={ACTS[1].startFrame} durationInFrames={ACTS[1].durationInFrames} name="Act 02 — Follow the Money">
        <Act02 />
      </Sequence>
      <Sequence from={ACTS[2].startFrame} durationInFrames={ACTS[2].durationInFrames} name="Act 03 — Cracks in the Gamble">
        <Act03 />
      </Sequence>
      <Sequence from={ACTS[3].startFrame} durationInFrames={ACTS[3].durationInFrames} name="Act 04 — The Real Impact on IPL">
        <Act04 />
      </Sequence>

      {/* Master Hindi Voiceover (Locked single narrator, -16 LUFS normalized) */}
      <Audio src={staticFile("audio/voiceover.mp3")} volume={1.0} />

      {/* Subtle Ducked Ambient Documentary Music Bed */}
      <Audio src={staticFile("audio/ambient_bed.mp3")} volume={0.13} loop />

      {/* Deterministic Scene Transition & Highlight SFX */}
      {SCENES.map((scene) => {
        if (scene.sfxCue === "none") return null;
        const sfx = SFX_MAP[scene.sfxCue];
        if (!sfx) return null;
        return (
          <Sequence
            key={`sfx-${scene.sceneId}`}
            from={scene.startFrame}
            durationInFrames={90}
            name={`SFX ${scene.sceneId} (${scene.sfxCue})`}
          >
            <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
          </Sequence>
        );
      })}

      {/* Editorial Vignette & Subtle Film Grain Overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background: "radial-gradient(circle at 50% 48%, transparent 58%, rgba(5, 7, 12, 0.55) 100%)",
          zIndex: 60,
        }}
      />
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, opacity: 0.035, pointerEvents: "none", zIndex: 65 }}
      >
        <filter id="doc-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed={grainSeed} />
        </filter>
        <rect width="1920" height="1080" filter="url(#doc-grain)" />
      </svg>

      {/* Compact Bottom English Subtitles & Persistent Editorial Chapter Scrubber */}
      <EnglishSubtitles />
      <TimelineScrubber />
    </AbsoluteFill>
  );
};
