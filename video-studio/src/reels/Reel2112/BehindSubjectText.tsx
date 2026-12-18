import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  type InteractivitySchema,
} from "remotion";
import { FONT_SANS } from "../../theme";

const behindTextSchema = {
  line1: {
    type: "string",
    default: "R$ 1",
    description: "Linha superior gigante",
  },
  line2: {
    type: "string",
    default: "BILHÃO",
    description: "Linha inferior gigante",
  },
  line1Color: {
    type: "color",
    default: "#FFFFFF",
    description: "Cor linha 1",
  },
  line2Color: {
    type: "color",
    default: "#6DDE00",
    description: "Cor linha 2",
  },
  fontSize1: {
    type: "number",
    default: 148,
    min: 60,
    max: 260,
    step: 4,
    description: "Tamanho linha 1",
    hiddenFromList: false,
  },
  fontSize2: {
    type: "number",
    default: 186,
    min: 60,
    max: 260,
    step: 4,
    description: "Tamanho linha 2",
    hiddenFromList: false,
  },
  tiltDeg: {
    type: "number",
    default: -2,
    min: -15,
    max: 15,
    step: 0.5,
    description: "Inclinação (graus)",
    hiddenFromList: false,
  },
  maxOpacity: {
    type: "number",
    default: 0.92,
    min: 0.1,
    max: 1,
    step: 0.05,
    description: "Opacidade máxima",
    hiddenFromList: false,
  },
} as const satisfies InteractivitySchema;

type BehindTextProps = {
  readonly line1?: string;
  readonly line2?: string;
  readonly line1Color?: string;
  readonly line2Color?: string;
  readonly fontSize1?: number;
  readonly fontSize2?: number;
  readonly tiltDeg?: number;
  readonly maxOpacity?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Tipografia gigante que passa por trás do apresentador recortado,
 * criando efeito de profundidade cinematográfico totalmente editável no Studio.
 */
const BehindSubjectTextInner: React.FC<BehindTextProps> = ({
  line1 = "R$ 1",
  line2 = "BILHÃO",
  line1Color = "#FFFFFF",
  line2Color = "#6DDE00",
  fontSize1 = 148,
  fontSize2 = 186,
  tiltDeg = -2,
  maxOpacity = 0.92,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 6, durationInFrames - 7, durationInFrames],
    [0, maxOpacity, maxOpacity, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const line1X = interpolate(frame, [0, 12, durationInFrames], [-120, -18, 22], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line2X = interpolate(frame, [0, 12, durationInFrames], [120, 18, -22], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const popScale = interpolate(frame, [0, 11], [0.84, 1], {
    easing: Easing.spring({ damping: 16, stiffness: 170 }),
    output: "perceptual-scale",
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        scale: `${popScale}`,
        rotate: `${tiltDeg}deg`,
        ...style,
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: fontSize1,
          fontWeight: 900,
          lineHeight: 0.92,
          letterSpacing: "-0.04em",
          color: line1Color,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          textShadow: "0 14px 44px rgba(0, 0, 0, 0.65)",
          translate: `${line1X}px 0px`,
        }}
      >
        {line1}
      </div>
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: fontSize2,
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: "-0.045em",
          color: line2Color,
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          textShadow: `0 12px 54px ${line2Color}55, 0 10px 30px rgba(0, 0, 0, 0.72)`,
          translate: `${line2X}px 0px`,
        }}
      >
        {line2}
      </div>
    </div>
  );
};

export const BehindSubjectText = Interactive.create({
  Component: BehindSubjectTextInner,
  layout: "none",
  schema: behindTextSchema,
});
