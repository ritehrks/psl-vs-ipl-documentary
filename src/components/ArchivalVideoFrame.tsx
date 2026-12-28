import React, { useState } from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, MONO_FONT, SERIF_FONT, SPRINGS } from "../theme/tokens";

interface ArchivalVideoFrameProps {
  filename: string;
  timecodeLabel: string;
  sourceCredit: string;
  overlayTitle?: string;
  overlaySubtitle?: string;
  accentColor?: string;
  overlayDelayFrames?: number;
  children?: React.ReactNode;
}

export const ArchivalVideoFrame: React.FC<ArchivalVideoFrameProps> = ({
  filename,
  timecodeLabel,
  sourceCredit,
  overlayTitle,
  overlaySubtitle,
  accentColor = COLORS.amber,
  overlayDelayFrames = 20,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [videoError, setVideoError] = useState(false);

  const sec = (frame / fps).toFixed(2).padStart(5, "0");
  const cardEnter = spring({ frame: Math.max(0, frame - overlayDelayFrames), fps, config: SPRINGS.editorial });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.obsidian, justifyContent: "center", alignItems: "center" }}>
      {/* Framed 16:9 archival monitor */}
      <div
        style={{
          width: 1680,
          height: 820,
          marginBottom: 46,
          borderRadius: 10,
          overflow: "hidden",
          position: "relative",
          border: "2px solid rgba(244, 239, 230, 0.2)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
          backgroundColor: "#111622",
        }}
      >
        {!videoError ? (
          <OffthreadVideo
            src={staticFile(`media/${filename}`)}
            muted
            onError={() => setVideoError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "contrast(1.06) brightness(0.75)",
            }}
          />
        ) : (
          <AbsoluteFill
            style={{
              background: `radial-gradient(circle at 50% 45%, #1E293B 0%, ${COLORS.obsidian} 75%)`,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ fontFamily: MONO_FONT, fontSize: 18, color: COLORS.slate, opacity: 0.6 }}>
              [ARCHIVAL B-ROLL: public/media/{filename} — run python scripts/fetch_assets.py]
            </div>
          </AbsoluteFill>
        )}

        {/* Scanline & vignette */}
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, rgba(11,14,20,0.5) 0%, rgba(11,14,20,0.12) 45%, rgba(11,14,20,0.82) 100%)",
          }}
        />

        {/* Top REC / Timecode HUD */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 28,
            right: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "rgba(11,14,20,0.78)",
              padding: "6px 14px",
              borderRadius: 4,
              fontFamily: MONO_FONT,
              fontSize: 15,
              color: COLORS.cream,
              letterSpacing: "0.08em",
            }}
          >
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                backgroundColor: COLORS.crimson,
                opacity: frame % 40 < 20 ? 1 : 0.25,
              }}
            />
            {timecodeLabel} · TC 00:{sec}
          </div>
          <div
            style={{
              backgroundColor: "rgba(11,14,20,0.78)",
              padding: "6px 14px",
              borderRadius: 4,
              fontFamily: MONO_FONT,
              fontSize: 14,
              color: COLORS.creamMuted,
            }}
          >
            {sourceCredit}
          </div>
        </div>

        {/* Optional overlay headline */}
        {overlayTitle && (
          <div
            style={{
              position: "absolute",
              left: 44,
              right: 44,
              bottom: 36,
              opacity: cardEnter,
              transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: SERIF_FONT,
                fontSize: 52,
                fontWeight: 700,
                color: COLORS.cream,
                lineHeight: 1.12,
              }}
            >
              {overlayTitle}
            </div>
            {overlaySubtitle && (
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 20,
                  color: accentColor,
                  marginTop: 10,
                  fontWeight: 600,
                }}
              >
                {overlaySubtitle}
              </div>
            )}
          </div>
        )}

        {children}
      </div>
    </AbsoluteFill>
  );
};
