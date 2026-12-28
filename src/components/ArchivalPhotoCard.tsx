import React, { useState } from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SANS_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface ArchivalPhotoCardProps {
  filename: string;
  headline: string;
  subline: string;
  sourceCredit: string;
  tagText?: string;
  tagColor?: string;
  stampText?: string;
  stampColor?: string;
  stampDelayFrames?: number;
  desaturateAfterFrame?: number;
  kenBurnsDirection?: "in" | "out";
  footerBar?: React.ReactNode;
}

export const ArchivalPhotoCard: React.FC<ArchivalPhotoCardProps> = ({
  filename,
  headline,
  subline,
  sourceCredit,
  tagText,
  tagColor = COLORS.amber,
  stampText,
  stampColor = COLORS.crimson,
  stampDelayFrames = 150,
  desaturateAfterFrame,
  kenBurnsDirection = "in",
  footerBar,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [imgFailed, setImgFailed] = useState(false);

  const scale =
    kenBurnsDirection === "in"
      ? interpolate(frame, [0, durationInFrames], [1.02, 1.12], { extrapolateRight: "clamp" })
      : interpolate(frame, [0, durationInFrames], [1.12, 1.02], { extrapolateRight: "clamp" });

  const panX = interpolate(frame, [0, durationInFrames], [-14, 14], { extrapolateRight: "clamp" });
  const desat =
    desaturateAfterFrame !== undefined
      ? interpolate(frame, [desaturateAfterFrame, desaturateAfterFrame + 30], [0, 75], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 15;

  const overlayEnter = spring({ frame: Math.max(0, frame - 14), fps, config: SPRINGS.editorial });
  const stampEnter = spring({ frame: Math.max(0, frame - stampDelayFrames), fps, config: SPRINGS.snappy });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, overflow: "hidden" }}>
      {/* Photo layer or clean archival fallback */}
      {!imgFailed ? (
        <Img
          src={staticFile(`media/${filename}`)}
          onError={() => setImgFailed(true)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale}) translateX(${panX}px)`,
            filter: `grayscale(${desat}%) contrast(1.06) brightness(0.72)`,
          }}
        />
      ) : (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 35% 35%, #1D2538 0%, ${COLORS.obsidian} 75%)`,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: MONO_FONT, fontSize: 18, color: COLORS.slate, opacity: 0.55 }}>
            [ARCHIVAL PHOTO: public/media/{filename} — run python scripts/fetch_assets.py]
          </div>
        </AbsoluteFill>
      )}

      {/* Editorial vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(11,14,20,0.45) 0%, rgba(11,14,20,0.12) 40%, rgba(11,14,20,0.88) 88%, rgba(11,14,20,0.96) 100%)",
        }}
      />

      {/* Source credit badge top-right */}
      <div
        style={{
          position: "absolute",
          top: 38,
          right: 54,
          backgroundColor: "rgba(11, 14, 20, 0.78)",
          border: "1px solid rgba(244, 239, 230, 0.2)",
          padding: "7px 14px",
          borderRadius: 4,
          fontFamily: MONO_FONT,
          fontSize: 13,
          color: COLORS.creamMuted,
          letterSpacing: "0.05em",
        }}
      >
        {sourceCredit}
      </div>

      {/* Optional animated stamp */}
      {stampText && frame >= stampDelayFrames && (
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 88,
            border: `4px solid ${stampColor}`,
            backgroundColor: "rgba(11, 14, 20, 0.8)",
            color: stampColor,
            fontFamily: MONO_FONT,
            fontSize: 28,
            fontWeight: 700,
            padding: "12px 26px",
            borderRadius: 6,
            letterSpacing: "0.12em",
            transform: `rotate(-5deg) scale(${interpolate(stampEnter, [0, 1], [1.45, 1])})`,
            opacity: stampEnter,
            boxShadow: "0 14px 40px rgba(0,0,0,0.6)",
          }}
        >
          {stampText}
        </div>
      )}

      {/* Lower-third editorial card */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          bottom: 136,
          transform: `translateY(${interpolate(overlayEnter, [0, 1], [36, 0])}px)`,
          opacity: overlayEnter,
        }}
      >
        {tagText && (
          <div
            style={{
              display: "inline-block",
              backgroundColor: tagColor,
              color: COLORS.obsidian,
              fontFamily: MONO_FONT,
              fontSize: 16,
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: 4,
              letterSpacing: "0.12em",
              marginBottom: 14,
            }}
          >
            {tagText}
          </div>
        )}
        <div
          style={{
            fontFamily: SERIF_FONT,
            fontSize: 58,
            fontWeight: 700,
            color: COLORS.cream,
            lineHeight: 1.12,
            maxWidth: 1320,
            textShadow: "0 4px 24px rgba(0,0,0,0.7)",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            fontFamily: SANS_FONT,
            fontSize: 26,
            fontWeight: 500,
            color: COLORS.creamMuted,
            marginTop: 12,
            maxWidth: 1180,
          }}
        >
          {subline}
        </div>
        {footerBar && <div style={{ marginTop: 22 }}>{footerBar}</div>}
      </div>
    </AbsoluteFill>
  );
};
