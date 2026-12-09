import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS } from "../../theme";
import { REEL_12_12_LINES } from "./timings";

const chunkWords = (words: string[], maxChars = 30): string[][] => {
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

export const CaptionsOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const activeLine = REEL_12_12_LINES.find(
    (l) => time >= l.start - 0.08 && time <= l.end + 0.16,
  );

  if (!activeLine) return null;

  const words = activeLine.caption.split(" ");
  const chunks = chunkWords(words, 42);
  const lineDur = Math.max(0.2, activeLine.end - activeLine.start);
  const progress = Math.max(0, Math.min(1, (time - activeLine.start) / lineDur));

  // Distribute chunks proportionally by character count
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

  const fadeIn = interpolate(
    time - activeLine.start,
    [-0.08, 0.12],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const highlightSet = new Set(
    (activeLine.highlightWords ?? []).map((w) =>
      w.toLowerCase().replace(/[.,!?]/g, ""),
    ),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 245,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: fadeIn,
      }}
    >
      <div
        style={{
          background: "rgba(5, 8, 7, 0.82)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 24,
          padding: "20px 30px",
          maxWidth: 920,
          textAlign: "center",
          boxShadow: "0 18px 44px rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "-0.015em",
            color: COLORS.white,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "6px 12px",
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
                    ? "0 0 22px rgba(109, 222, 0, 0.45)"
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
