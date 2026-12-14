import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS, REELS_SAFE_ZONE } from "../theme";

export interface SafeCaptionLine {
  id: number;
  scene: string;
  caption: string;
  start: number;
  end: number;
  highlightWords?: string[];
}

const chunkWords = (words: string[], maxChars = 34): string[][] => {
  const chunks: string[][] = [];
  let current: string[] = [];
  let len = 0;
  for (const w of words) {
    if (current.length > 0 && len + w.length + 1 > maxChars) {
      chunks.push(current);
      current = [w];
      len = w.length;
    } else {
      current.push(w);
      len += (len > 0 ? 1 : 0) + w.length;
    }
  }
  if (current.length > 0) chunks.push(current);
  return chunks;
};

/**
 * Reusable synchronized captions positioned strictly inside REELS_SAFE_ZONE
 * (Band 3: left=140px, right=140px, bottom=460px) for all NEW Reels.
 */
export const SafeZoneCaptions: React.FC<{
  lines: readonly SafeCaptionLine[];
  adsMode?: boolean;
}> = ({ lines, adsMode = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const activeLine = lines.find(
    (l) => time >= l.start - 0.06 && time <= l.end + 0.14,
  );
  if (!activeLine) return null;

  const words = activeLine.caption.split(" ");
  const chunks = chunkWords(words, 34);
  const lineDur = Math.max(0.2, activeLine.end - activeLine.start);
  const progress = Math.max(0, Math.min(1, (time - activeLine.start) / lineDur));

  const totalChars = chunks.reduce((acc, c) => acc + c.join(" ").length, 0);
  let accChars = 0;
  let activeChunkIdx = chunks.length - 1;
  let chunkLocalProgress = 1;
  for (let i = 0; i < chunks.length; i++) {
    const cLen = chunks[i].join(" ").length;
    const startFrac = accChars / totalChars;
    const endFrac = (accChars + cLen) / totalChars;
    if (progress <= endFrac || i === chunks.length - 1) {
      activeChunkIdx = i;
      chunkLocalProgress = Math.max(
        0,
        Math.min(1, (progress - startFrac) / Math.max(0.01, endFrac - startFrac)),
      );
      break;
    }
    accChars += cLen;
  }

  const activeChunk = chunks[activeChunkIdx];
  const wordIdx = Math.min(
    activeChunk.length - 1,
    Math.floor(chunkLocalProgress * activeChunk.length),
  );

  const fadeIn = interpolate(time - activeLine.start, [-0.06, 0.12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const highlightSet = new Set(
    (activeLine.highlightWords ?? []).map((w) =>
      w.toLowerCase().replace(/[.,!?]/g, ""),
    ),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: REELS_SAFE_ZONE.left,
        right: REELS_SAFE_ZONE.right,
        bottom: adsMode
          ? REELS_SAFE_ZONE.bottomAdsStrict
          : REELS_SAFE_ZONE.bands.captionsBottom,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          background: "rgba(5, 8, 7, 0.84)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 22,
          padding: "16px 26px",
          maxWidth: REELS_SAFE_ZONE.contentWidth,
          textAlign: "center",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 40,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "-0.015em",
            color: COLORS.white,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "5px 10px",
          }}
        >
          {activeChunk.map((word, idx) => {
            const clean = word.toLowerCase().replace(/[.,!?]/g, "");
            const isKey = highlightSet.has(clean);
            const isCurrent = idx === wordIdx;
            const isSpoken = idx <= wordIdx;
            const color = isKey
              ? COLORS.green
              : isCurrent
                ? "#D6F5FF"
                : isSpoken
                  ? COLORS.white
                  : "rgba(255, 255, 255, 0.56)";
            return (
              <span
                key={`${activeChunkIdx}-${idx}`}
                style={{
                  color,
                  textShadow: isKey
                    ? "0 0 20px rgba(109, 222, 0, 0.45)"
                    : "0 2px 10px rgba(0, 0, 0, 0.7)",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/**
 * Subtle progress bar positioned cleanly inside the safe top margin.
 */
export const SafeZoneProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: REELS_SAFE_ZONE.top - 22,
        left: REELS_SAFE_ZONE.left,
        right: REELS_SAFE_ZONE.right,
        height: 5,
        borderRadius: 99,
        background: "rgba(255, 255, 255, 0.12)",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          borderRadius: 99,
          background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
        }}
      />
    </div>
  );
};
