import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SANS, REELS_SAFE_ZONE } from "../../theme";
import { PROF_TREVIN_CAPTIONS } from "./timings";

export const DialogueCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const active = PROF_TREVIN_CAPTIONS.find(
    (c) => time >= c.start - 0.05 && time <= c.end + 0.16,
  );

  if (!active) return null;

  const isTrevin = active.speaker === "trevin";
  const accent = isTrevin ? COLORS.green : COLORS.blue;
  const speakerLabel = isTrevin ? "TREVIN" : "PROFESSOR";

  const fadeIn = interpolate(time - active.start, [-0.05, 0.10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const slideY = interpolate(time - active.start, [-0.05, 0.12], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: REELS_SAFE_ZONE.left,
        right: REELS_SAFE_ZONE.right,
        bottom: REELS_SAFE_ZONE.bands.captionsBottom,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        pointerEvents: "none",
        opacity: fadeIn,
        translate: `0px ${slideY}px`,
      }}
    >
      {/* Speaker pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "5px 16px",
          borderRadius: 999,
          background: "rgba(5, 8, 7, 0.86)",
          border: `1.5px solid ${accent}88`,
          boxShadow: `0 6px 20px rgba(0, 0, 0, 0.55)`,
        }}
      >
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: accent,
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: accent,
          }}
        >
          {speakerLabel}
        </span>
      </div>

      {/* Main karaoke caption box */}
      <div
        style={{
          background: "rgba(5, 8, 7, 0.82)",
          border: `1.5px solid ${accent}55`,
          borderRadius: 22,
          padding: "16px 26px",
          maxWidth: REELS_SAFE_ZONE.contentWidth,
          textAlign: "center",
          boxShadow: "0 16px 42px rgba(0, 0, 0, 0.72)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "-0.015em",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "4px 10px",
          }}
        >
          {active.words.map((w, idx) => {
            const isCurrent = time >= w.start - 0.04 && time <= w.end + 0.06;
            const isSpoken = time >= w.start - 0.04;
            const color = w.highlight
              ? isTrevin
                ? COLORS.green
                : "#47C3FF"
              : isCurrent
                ? "#FFFFFF"
                : isSpoken
                  ? "rgba(255, 255, 255, 0.94)"
                  : "rgba(255, 255, 255, 0.52)";

            return (
              <span
                key={`${active.id}-${idx}`}
                style={{
                  color,
                  display: "inline-block",
                  scale: isCurrent ? "1.05" : "1",
                  textShadow: w.highlight
                    ? isTrevin
                      ? "0 0 18px rgba(109, 222, 0, 0.50)"
                      : "0 0 18px rgba(0, 157, 255, 0.50)"
                    : "0 2px 10px rgba(0, 0, 0, 0.85)",
                }}
              >
                {w.text}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
