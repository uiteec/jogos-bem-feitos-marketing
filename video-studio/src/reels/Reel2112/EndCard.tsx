import React from "react";
import {
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  type InteractivitySchema,
} from "remotion";
import { FONT_SANS } from "../../theme";

const endCardSchema = {
  ...Interactive.backgroundSchema,
  headline: {
    type: "string",
    default: "Quem vai entrar no seu bolão?",
    description: "Pergunta final",
  },
  ctaText: {
    type: "string",
    default: "Organize grátis • Link na bio",
    description: "Botão de CTA",
  },
  footerText: {
    type: "string",
    default: "jogosbemfeitos.com.br",
    description: "Rodapé / site",
  },
} as const satisfies InteractivitySchema;

type EndCardProps = {
  readonly headline?: string;
  readonly ctaText?: string;
  readonly footerText?: string;
};

const MegaViradaEndCardInner: React.FC<EndCardProps> = ({
  headline = "Quem vai entrar no seu bolão?",
  ctaText = "Organize grátis • Link na bio",
  footerText = "jogosbemfeitos.com.br",
}) => {
  const frame = useCurrentFrame();

  return (
    <>
      {/* Brilho dual sutil da marca (azul + verde, sem clichê de cassino) */}
      <div
        style={{
          position: "absolute",
          left: -180,
          top: 300,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 157, 255, 0.28) 0%, rgba(0, 157, 255, 0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -180,
          top: 460,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109, 222, 0, 0.30) 0%, rgba(109, 222, 0, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 250,
          bottom: 460,
          left: 140,
          right: 140,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <CanvasImage
          name="Logo Jogos Bem Feitos"
          src={staticFile("logo-brand.png")}
          style={{
            width: 380,
            height: 380,
            objectFit: "contain",
            mixBlendMode: "lighten",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            opacity: interpolate(frame, [0, 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 14], [0.84, 1], {
              easing: Easing.spring({ damping: 16, stiffness: 150 }),
              output: "perceptual-scale",
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />

        <Interactive.Div
          name="Pergunta final"
          style={{
            fontFamily: FONT_SANS,
            fontSize: 56,
            fontWeight: 900,
            lineHeight: 1.12,
            textAlign: "center",
            color: "#FFFFFF",
            letterSpacing: "-0.025em",
            opacity: interpolate(frame, [6, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [6, 16], ["0px 20px", "0px 0px"], {
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {headline}
        </Interactive.Div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(frame, [12, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [12, 24], [0.88, 1], {
              easing: Easing.spring({ damping: 15, stiffness: 150 }),
              output: "perceptual-scale",
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              padding: "24px 48px",
              borderRadius: 999,
              background: "linear-gradient(90deg, #009DFF, #6DDE00)",
              boxShadow: "0 18px 50px rgba(109, 222, 0, 0.46)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 38,
                fontWeight: 900,
                color: "#050505",
                letterSpacing: "-0.015em",
                whiteSpace: "nowrap",
              }}
            >
              {ctaText}
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 700,
              color: "#A4B5AE",
            }}
          >
            {footerText}
          </span>
        </div>
      </div>
    </>
  );
};

export const MegaViradaEndCard = Interactive.create({
  Component: MegaViradaEndCardInner,
  layout: "absolute-fill",
  schema: endCardSchema,
});
