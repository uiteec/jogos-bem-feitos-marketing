import type { Caption } from "@remotion/captions";
import { createTikTokStyleCaptions } from "@remotion/captions";
import React, { useMemo } from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  type InteractiveTransformProps,
  type InteractivitySchema,
  type SequenceProps,
} from "remotion";
import { FONT_SANS } from "../../theme";

type BrandCaptionsProps = InteractiveTransformProps &
  Pick<SequenceProps, "width"> & {
    readonly captions: Caption[];
    readonly combineTokensWithinMilliseconds?: number;
    readonly highlightColor?: string;
    readonly fontSize?: number;
  };

const brandCaptionsSchema = {
  ...Interactive.captionsSchema,
  width: {
    type: "number",
    min: 200,
    max: 1000,
    step: 10,
    default: 800,
    description: "Largura das legendas",
    hiddenFromList: false,
  },
  combineTokensWithinMilliseconds: {
    type: "number",
    min: 100,
    max: 5000,
    step: 50,
    default: 3500,
    description: "Agrupamento de bloco (ms)",
    hiddenFromList: false,
  },
  highlightColor: {
    type: "color",
    default: "#6DDE00",
    description: "Cor da palavra ativa",
  },
  fontSize: {
    type: "number",
    min: 24,
    max: 76,
    step: 2,
    default: 50,
    description: "Tamanho da fonte",
    hiddenFromList: false,
  },
} as const satisfies InteractivitySchema;

const BrandCaptionsInner: React.FC<BrandCaptionsProps> = ({
  captions,
  combineTokensWithinMilliseconds = 3500,
  highlightColor = "#6DDE00",
  fontSize = 50,
  style,
  width = 800,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pages = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds,
      }).pages,
    [captions, combineTokensWithinMilliseconds],
  );

  const currentTimeMs = (frame / fps) * 1000;
  const page = pages.find(
    (candidate) =>
      currentTimeMs >= candidate.startMs - 40 &&
      currentTimeMs <= candidate.startMs + candidate.durationMs + 80,
  );

  const elapsedMs = page ? currentTimeMs - page.startMs : 0;
  const enterOpacity = interpolate(elapsedMs, [-40, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const enterScale = interpolate(elapsedMs, [-40, 110], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width,
        pointerEvents: "none",
        ...style,
      }}
    >
      {page ? (
        <div
          style={{
            backgroundColor: "rgba(5, 8, 7, 0.86)",
            border: "1.5px solid rgba(255, 255, 255, 0.16)",
            borderRadius: 22,
            padding: "16px 26px",
            maxWidth: width,
            textAlign: "center",
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.65)",
            backdropFilter: "blur(10px)",
            opacity: enterOpacity,
            scale: `${enterScale}`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize,
              fontWeight: 900,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "4px 12px",
            }}
          >
            {page.tokens.map((token, idx) => {
              const isCurrent =
                currentTimeMs >= token.fromMs && currentTimeMs <= token.toMs;
              const isSpoken = currentTimeMs > token.toMs;
              const wordColor = isCurrent
                ? highlightColor
                : isSpoken
                  ? "#FFFFFF"
                  : "rgba(255, 255, 255, 0.62)";

              return (
                <span
                  key={`${page.startMs}-${idx}`}
                  style={{
                    color: wordColor,
                    textShadow: isCurrent
                      ? "0 0 22px rgba(109, 222, 0, 0.45)"
                      : "0 2px 10px rgba(0, 0, 0, 0.7)",
                    scale: isCurrent ? "1.05" : "1",
                  }}
                >
                  {token.text.trim()}
                </span>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export const BrandCaptions = Interactive.create({
  Component: BrandCaptionsInner,
  layout: "none",
  componentName: "<BrandCaptions>",
  schema: brandCaptionsSchema,
});
