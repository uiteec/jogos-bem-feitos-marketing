import React from "react";
import {
  CanvasImage,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  type InteractivitySchema,
} from "remotion";

const studioBackdropSchema = {
  primaryGlow: {
    type: "color",
    default: "#009DFF",
    description: "Luz lateral esquerda (azul)",
  },
  secondaryGlow: {
    type: "color",
    default: "#6DDE00",
    description: "Luz lateral direita (verde)",
  },
  studioImageOpacity: {
    type: "number",
    default: 0.34,
    min: 0,
    max: 1,
    step: 0.02,
    description: "Opacidade do estúdio",
    hiddenFromList: false,
  },
} as const satisfies InteractivitySchema;

type StudioBackdropProps = {
  readonly primaryGlow?: string;
  readonly secondaryGlow?: string;
  readonly studioImageOpacity?: number;
};

const BOKEH_ORBS = [
  { x: 110, baseY: 1650, size: 18, speed: 0.9, color: "#6DDE00", opacity: 0.42 },
  { x: 260, baseY: 1420, size: 12, speed: 1.2, color: "#009DFF", opacity: 0.48 },
  { x: 890, baseY: 1580, size: 22, speed: 0.75, color: "#6DDE00", opacity: 0.36 },
  { x: 960, baseY: 1180, size: 14, speed: 1.1, color: "#FFE599", opacity: 0.34 },
  { x: 150, baseY: 880, size: 16, speed: 0.85, color: "#009DFF", opacity: 0.38 },
  { x: 840, baseY: 760, size: 10, speed: 1.35, color: "#FFE599", opacity: 0.42 },
  { x: 420, baseY: 1750, size: 14, speed: 1.0, color: "#6DDE00", opacity: 0.32 },
  { x: 710, baseY: 1680, size: 18, speed: 0.95, color: "#009DFF", opacity: 0.36 },
  { x: 980, baseY: 520, size: 12, speed: 0.8, color: "#6DDE00", opacity: 0.35 },
  { x: 80, baseY: 460, size: 14, speed: 1.05, color: "#FFE599", opacity: 0.30 },
];

const StudioBackdropInner: React.FC<StudioBackdropProps> = ({
  primaryGlow = "#009DFF",
  secondaryGlow = "#6DDE00",
  studioImageOpacity = 0.34,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const slowZoom = interpolate(frame, [0, durationInFrames], [1.08, 1.18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glowPulse = interpolate(
    Math.sin(frame / 22),
    [-1, 1],
    [0.86, 1.08],
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background:
          "radial-gradient(ellipse 90% 65% at 50% 34%, #10241F 0%, #07110E 55%, #040706 100%)",
      }}
    >
      {/* Cenário de estúdio desfocado com movimento lento de profundidade */}
      <CanvasImage
        src={staticFile("ambiente.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: studioImageOpacity,
          filter: "blur(16px) saturate(1.15) brightness(0.85)",
          scale: `${slowZoom}`,
        }}
      />

      {/* Grade arquitetônica sutil no fundo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 65% at 50% 42%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 65% at 50% 42%, black 20%, transparent 80%)",
        }}
      />

      {/* Luz de recorte azul à esquerda */}
      <div
        style={{
          position: "absolute",
          left: -240,
          top: 120,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryGlow}66 0%, ${primaryGlow}00 70%)`,
          scale: `${glowPulse}`,
          pointerEvents: "none",
        }}
      />

      {/* Luz de recorte verde à direita */}
      <div
        style={{
          position: "absolute",
          right: -240,
          top: 260,
          width: 860,
          height: 860,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondaryGlow}5E 0%, ${secondaryGlow}00 70%)`,
          scale: `${2 - glowPulse}`,
          pointerEvents: "none",
        }}
      />

      {/* Halo sutil festivo de virada no topo (sem clichê de cassino) */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: -180,
          width: 800,
          height: 620,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255, 224, 140, 0.18) 0%, rgba(255, 224, 140, 0) 68%)",
          pointerEvents: "none",
        }}
      />

      {/* Partículas de bokeh suaves subindo lentamente */}
      {BOKEH_ORBS.map((orb, idx) => {
        const y = ((orb.baseY - frame * orb.speed * 1.4) % 1920 + 1920) % 1920;
        const driftX = Math.sin(frame / 28 + idx) * 18;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: orb.x + driftX,
              top: y,
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              backgroundColor: orb.color,
              opacity: orb.opacity,
              filter: "blur(3px)",
              boxShadow: `0 0 ${orb.size * 1.6}px ${orb.color}`,
              pointerEvents: "none",
            }}
          />
        );
      })}
    </div>
  );
};

export const StudioBackdrop = Interactive.create({
  Component: StudioBackdropInner,
  layout: "absolute-fill",
  schema: studioBackdropSchema,
});
