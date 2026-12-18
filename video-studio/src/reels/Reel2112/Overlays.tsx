import React from "react";
import {
  CanvasImage,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  type InteractivitySchema,
} from "remotion";
import { FONT_MONO, FONT_SANS } from "../../theme";

/* -------------------------------------------------------------------------- */
/* 1. Hook Prize Card ("R$ 1 BILHÃO" grande, com brilho diagonal animado)     */
/* -------------------------------------------------------------------------- */

const hookPrizeSchema = {
  eyebrow: {
    type: "string",
    default: "MEGA DA VIRADA",
    description: "Etiqueta superior",
  },
  value: {
    type: "string",
    default: "R$ 1 BILHÃO",
    description: "Valor em destaque",
  },
  accentColor: {
    type: "color",
    default: "#6DDE00",
    description: "Cor de destaque",
  },
} as const satisfies InteractivitySchema;

type HookPrizeProps = {
  readonly eyebrow?: string;
  readonly value?: string;
  readonly accentColor?: string;
  readonly style?: React.CSSProperties;
};

const HookPrizeCardInner: React.FC<HookPrizeProps> = ({
  eyebrow = "MEGA DA VIRADA",
  value = "R$ 1 BILHÃO",
  accentColor = "#6DDE00",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const shineX = interpolate(frame, [6, 26], [-280, 920], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: interpolate(
          frame,
          [0, 5, durationInFrames - 6, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        scale: interpolate(frame, [0, 13], [0.72, 1], {
          easing: Easing.spring({ damping: 14, stiffness: 190 }),
          output: "perceptual-scale",
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 11], ["0px 42px", "0px 0px"], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          padding: "22px 46px",
          borderRadius: 28,
          background:
            "linear-gradient(145deg, rgba(6, 16, 12, 0.94) 0%, rgba(12, 30, 22, 0.94) 100%)",
          border: `2.5px solid ${accentColor}`,
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.72), 0 0 46px rgba(109, 222, 0, 0.32)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Reflexo de luz diagonal animado */}
        <div
          style={{
            position: "absolute",
            top: -40,
            bottom: -40,
            left: shineX,
            width: 110,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
            rotate: "18deg",
            pointerEvents: "none",
          }}
        />
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "0.20em",
            color: "#D4E8DF",
          }}
        >
          {eyebrow}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 92,
            fontWeight: 900,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            color: accentColor,
            textShadow: "0 0 36px rgba(109, 222, 0, 0.55)",
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </span>
      </div>
    </div>
  );
};

export const HookPrizeCard = Interactive.create({
  Component: HookPrizeCardInner,
  layout: "none",
  schema: hookPrizeSchema,
});

/* -------------------------------------------------------------------------- */
/* 2. Event Tip Badge ("31/12 • Dica de bolão" grande e legível)              */
/* -------------------------------------------------------------------------- */

const eventTipSchema = {
  tag: {
    type: "string",
    default: "31/12",
    description: "Data ou selo",
  },
  title: {
    type: "string",
    default: "Dica pro seu bolão",
    description: "Texto do badge",
  },
  accentColor: {
    type: "color",
    default: "#009DFF",
    description: "Cor do selo",
  },
} as const satisfies InteractivitySchema;

type EventTipProps = {
  readonly tag?: string;
  readonly title?: string;
  readonly accentColor?: string;
  readonly style?: React.CSSProperties;
};

const EventTipBadgeInner: React.FC<EventTipProps> = ({
  tag = "31/12",
  title = "Dica pro seu bolão",
  accentColor = "#009DFF",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const shineX = interpolate(frame, [8, 30], [-240, 860], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: interpolate(
          frame,
          [0, 6, durationInFrames - 6, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        translate: interpolate(frame, [0, 12], ["0px 30px", "0px 0px"], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [0, 12], [0.86, 1], {
          easing: Easing.spring({ damping: 15, stiffness: 170 }),
          output: "perceptual-scale",
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          padding: "18px 34px",
          borderRadius: 999,
          backgroundColor: "rgba(7, 16, 13, 0.94)",
          border: `2.5px solid ${accentColor}`,
          boxShadow:
            "0 20px 48px rgba(0, 0, 0, 0.65), 0 0 34px rgba(0, 157, 255, 0.28)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -30,
            bottom: -30,
            left: shineX,
            width: 90,
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.20), transparent)",
            rotate: "18deg",
            pointerEvents: "none",
          }}
        />
        <span
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: accentColor,
            color: "#050505",
            fontFamily: FONT_MONO,
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          {tag}
        </span>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 42,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </span>
      </div>
    </div>
  );
};

export const EventTipBadge = Interactive.create({
  Component: EventTipBadgeInner,
  layout: "none",
  schema: eventTipSchema,
});

/* -------------------------------------------------------------------------- */
/* 3. Bolão Benefits Card (Empilhado, gigante e legível no celular)           */
/* -------------------------------------------------------------------------- */

const bolaoBenefitsSchema = {
  item1: {
    type: "string",
    default: "Mais combinações",
    description: "Benefício 1",
  },
  item2: {
    type: "string",
    default: "Custos divididos",
    description: "Benefício 2",
  },
} as const satisfies InteractivitySchema;

type BolaoBenefitsProps = {
  readonly item1?: string;
  readonly item2?: string;
  readonly style?: React.CSSProperties;
};

const BolaoBenefitsCardInner: React.FC<BolaoBenefitsProps> = ({
  item1 = "Mais combinações",
  item2 = "Custos divididos",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cardFadeOut = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        pointerEvents: "none",
        opacity: cardFadeOut,
        ...style,
      }}
    >
      <div
        style={{
          width: 720,
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "18px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(7, 16, 13, 0.94)",
          border: "2.5px solid rgba(0, 157, 255, 0.72)",
          boxShadow:
            "0 18px 44px rgba(0, 0, 0, 0.65), 0 0 28px rgba(0, 157, 255, 0.22)",
          backdropFilter: "blur(12px)",
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 11], ["-70px 0px", "0px 0px"], {
            easing: Easing.spring({ damping: 16, stiffness: 170 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            backgroundColor: "#009DFF",
            color: "#050505",
            fontFamily: FONT_MONO,
            fontSize: 38,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 0 20px rgba(0, 157, 255, 0.55)",
          }}
        >
          +
        </div>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
          }}
        >
          {item1}
        </span>
      </div>

      <div
        style={{
          width: 720,
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "18px 28px",
          borderRadius: 24,
          backgroundColor: "rgba(7, 16, 13, 0.94)",
          border: "2.5px solid rgba(109, 222, 0, 0.75)",
          boxShadow:
            "0 18px 44px rgba(0, 0, 0, 0.65), 0 0 28px rgba(109, 222, 0, 0.24)",
          backdropFilter: "blur(12px)",
          opacity: interpolate(frame, [26, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [26, 37], ["70px 0px", "0px 0px"], {
            easing: Easing.spring({ damping: 16, stiffness: 170 }),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            backgroundColor: "#6DDE00",
            color: "#050505",
            fontFamily: FONT_MONO,
            fontSize: 38,
            fontWeight: 800,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 0 20px rgba(109, 222, 0, 0.55)",
          }}
        >
          ÷
        </div>
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
          }}
        >
          {item2}
        </span>
      </div>
    </div>
  );
};

export const BolaoBenefitsCard = Interactive.create({
  Component: BolaoBenefitsCardInner,
  layout: "none",
  schema: bolaoBenefitsSchema,
});

/* -------------------------------------------------------------------------- */
/* 4. WhatsApp Chaos Card (Bolhas gigantes, alto contraste e tremor sutil)    */
/* -------------------------------------------------------------------------- */

const whatsAppChaosSchema = {
  groupTitle: {
    type: "string",
    default: "Bolão da Firma",
    description: "Nome do grupo",
  },
  msg1: {
    type: "string",
    default: "Quem já pagou?",
    description: "Mensagem 1",
  },
  msg2: {
    type: "string",
    default: "Cadê os números?!",
    description: "Mensagem 2",
  },
  msg3: {
    type: "string",
    default: "Quantas cotas eu tenho?",
    description: "Mensagem 3",
  },
} as const satisfies InteractivitySchema;

type WhatsAppChaosProps = {
  readonly groupTitle?: string;
  readonly msg1?: string;
  readonly msg2?: string;
  readonly msg3?: string;
  readonly style?: React.CSSProperties;
};

const WhatsAppChaosCardInner: React.FC<WhatsAppChaosProps> = ({
  groupTitle = "Bolão da Firma",
  msg1 = "Quem já pagou?",
  msg2 = "Cadê os números?!",
  msg3 = "Quantas cotas eu tenho?",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitTranslate = interpolate(
    frame,
    [durationInFrames - 6, durationInFrames],
    ["0px 0px", "0px -28px"],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const microShake =
    frame > 10 && frame < 34 ? Math.sin(frame * 2.1) * 1.1 : 0;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: exitOpacity,
        translate: exitTranslate,
        rotate: `${microShake}deg`,
        ...style,
      }}
    >
      <div
        style={{
          width: 760,
          borderRadius: 28,
          padding: "20px 26px",
          backgroundColor: "rgba(16, 18, 22, 0.95)",
          border: "2.5px solid rgba(255, 94, 91, 0.78)",
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.76), 0 0 40px rgba(255, 94, 91, 0.28)",
          backdropFilter: "blur(12px)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          scale: interpolate(frame, [0, 10], [0.88, 1], {
            easing: Easing.spring({ damping: 14, stiffness: 190 }),
            output: "perceptual-scale",
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 10,
            borderBottom: "1.5px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 32,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.015em",
            }}
          >
            {groupTitle}
          </span>
          <span
            style={{
              padding: "6px 16px",
              borderRadius: 999,
              backgroundColor: "#FF5E5B",
              color: "#FFFFFF",
              fontFamily: FONT_MONO,
              fontSize: 26,
              fontWeight: 800,
              boxShadow: "0 0 18px rgba(255, 94, 91, 0.55)",
            }}
          >
            99+
          </span>
        </div>

        <div
          style={{
            alignSelf: "flex-start",
            padding: "12px 22px",
            borderRadius: "20px 20px 20px 4px",
            backgroundColor: "rgba(255, 94, 91, 0.24)",
            border: "1.5px solid rgba(255, 94, 91, 0.55)",
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 800,
            color: "#FFFFFF",
            opacity: interpolate(frame, [2, 7], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [2, 9], [0.85, 1], {
              easing: Easing.spring({ damping: 14, stiffness: 200 }),
              output: "perceptual-scale",
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {msg1}
        </div>

        <div
          style={{
            alignSelf: "flex-end",
            padding: "12px 22px",
            borderRadius: "20px 20px 4px 20px",
            backgroundColor: "rgba(255, 159, 28, 0.24)",
            border: "1.5px solid rgba(255, 159, 28, 0.58)",
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 800,
            color: "#FFFFFF",
            opacity: interpolate(frame, [10, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [10, 17], [0.85, 1], {
              easing: Easing.spring({ damping: 14, stiffness: 200 }),
              output: "perceptual-scale",
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {msg2}
        </div>

        <div
          style={{
            alignSelf: "flex-start",
            padding: "12px 22px",
            borderRadius: "20px 20px 20px 4px",
            backgroundColor: "rgba(255, 94, 91, 0.24)",
            border: "1.5px solid rgba(255, 94, 91, 0.55)",
            fontFamily: FONT_SANS,
            fontSize: 36,
            fontWeight: 800,
            color: "#FFFFFF",
            opacity: interpolate(frame, [18, 23], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [18, 25], [0.85, 1], {
              easing: Easing.spring({ damping: 14, stiffness: 200 }),
              output: "perceptual-scale",
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {msg3}
        </div>
      </div>
    </div>
  );
};

export const WhatsAppChaosCard = Interactive.create({
  Component: WhatsAppChaosCardInner,
  layout: "none",
  schema: whatsAppChaosSchema,
});

/* -------------------------------------------------------------------------- */
/* 5. App Organized Card (Contraste verde neon, leitura imediata no celular)  */
/* -------------------------------------------------------------------------- */

const appOrganizedSchema = {
  title: {
    type: "string",
    default: "Jogos Bem Feitos",
    description: "Título do card",
  },
  badge: {
    type: "string",
    default: "ORGANIZADO",
    description: "Selo verde",
  },
  item1: {
    type: "string",
    default: "Jogadores e saldos",
    description: "Item 1",
  },
  item2: {
    type: "string",
    default: "Cotas e jogos",
    description: "Item 2",
  },
  item3: {
    type: "string",
    default: "Link pra turma",
    description: "Item 3",
  },
} as const satisfies InteractivitySchema;

type AppOrganizedProps = {
  readonly title?: string;
  readonly badge?: string;
  readonly item1?: string;
  readonly item2?: string;
  readonly item3?: string;
  readonly style?: React.CSSProperties;
};

const AppOrganizedCardInner: React.FC<AppOrganizedProps> = ({
  title = "Jogos Bem Feitos",
  badge = "ORGANIZADO",
  item1 = "Jogadores e saldos",
  item2 = "Cotas e jogos",
  item3 = "Link pra turma",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cardOpacity = interpolate(
    frame,
    [0, 6, durationInFrames - 6, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const shineX = interpolate(frame, [10, 34], [-260, 900], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: cardOpacity,
        scale: interpolate(frame, [0, 12], [0.86, 1], {
          easing: Easing.spring({ damping: 15, stiffness: 180 }),
          output: "perceptual-scale",
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(frame, [0, 11], ["0px 34px", "0px 0px"], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          width: 760,
          borderRadius: 28,
          padding: "22px 26px",
          background:
            "linear-gradient(155deg, rgba(10, 22, 17, 0.96) 0%, rgba(16, 34, 26, 0.96) 100%)",
          border: "2.5px solid rgba(109, 222, 0, 0.80)",
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.74), 0 0 44px rgba(109, 222, 0, 0.28)",
          backdropFilter: "blur(12px)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            bottom: -40,
            left: shineX,
            width: 110,
            background:
              "linear-gradient(90deg, transparent, rgba(109,222,0,0.18), transparent)",
            rotate: "18deg",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 12,
            borderBottom: "1.5px solid rgba(255, 255, 255, 0.14)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <CanvasImage
              src={staticFile("logo-icon.png")}
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: "#FFFFFF",
                padding: 4,
              }}
            />
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 36,
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </span>
          </div>
          <span
            style={{
              padding: "7px 16px",
              borderRadius: 999,
              backgroundColor: "#6DDE00",
              color: "#050505",
              fontFamily: FONT_MONO,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            {badge}
          </span>
        </div>

        {[
          { text: item1, delay: 5 },
          { text: item2, delay: 14 },
          { text: item3, delay: 23 },
        ].map((row) => (
          <div
            key={row.text}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 18px",
              borderRadius: 18,
              backgroundColor: "rgba(255, 255, 255, 0.07)",
              border: "1px solid rgba(109, 222, 0, 0.22)",
              opacity: interpolate(frame, [row.delay, row.delay + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: interpolate(
                frame,
                [row.delay, row.delay + 9],
                ["-28px 0px", "0px 0px"],
                {
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              ),
            }}
          >
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                backgroundColor: "#6DDE00",
                color: "#050505",
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 0 14px rgba(109, 222, 0, 0.55)",
              }}
            >
              ✓
            </div>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 38,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.015em",
              }}
            >
              {row.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AppOrganizedCard = Interactive.create({
  Component: AppOrganizedCardInner,
  layout: "none",
  schema: appOrganizedSchema,
});

/* -------------------------------------------------------------------------- */
/* 6. Comment Prompt Pill (Grande e chamativo no fechamento)                  */
/* -------------------------------------------------------------------------- */

const commentPromptSchema = {
  text: {
    type: "string",
    default: "Marca nos comentários!",
    description: "Texto do convite",
  },
} as const satisfies InteractivitySchema;

type CommentPromptProps = {
  readonly text?: string;
  readonly style?: React.CSSProperties;
};

const CommentPromptPillInner: React.FC<CommentPromptProps> = ({
  text = "Marca nos comentários!",
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const pulse = interpolate(Math.sin(frame / 4), [-1, 1], [0.98, 1.04]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: interpolate(
          frame,
          [0, 5, durationInFrames - 6, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
        scale: interpolate(frame, [0, 9], [0.8, 1], {
          easing: Easing.spring({ damping: 13, stiffness: 200 }),
          output: "perceptual-scale",
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        ...style,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          padding: "22px 42px",
          borderRadius: 999,
          background: "linear-gradient(90deg, #009DFF, #6DDE00)",
          boxShadow: "0 18px 48px rgba(109, 222, 0, 0.48)",
          scale: `${pulse}`,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 44,
            fontWeight: 900,
            color: "#050505",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};

export const CommentPromptPill = Interactive.create({
  Component: CommentPromptPillInner,
  layout: "none",
  schema: commentPromptSchema,
});
