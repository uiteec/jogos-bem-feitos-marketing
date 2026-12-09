import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_MONO, FONT_SANS } from "../../theme";
import { SCENE_TIMINGS } from "./timings";

const AmbientGlow: React.FC<{
  blueOpacity?: number;
  greenOpacity?: number;
}> = ({ blueOpacity = 0.24, greenOpacity = 0.22 }) => (
  <>
    <div
      style={{
        position: "absolute",
        left: -180,
        top: 260,
        width: 680,
        height: 680,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(0, 157, 255, ${blueOpacity}) 0%, rgba(0, 157, 255, 0) 70%)`,
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        right: -180,
        top: 380,
        width: 700,
        height: 700,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(109, 222, 0, ${greenOpacity}) 0%, rgba(109, 222, 0, 0) 70%)`,
        pointerEvents: "none",
      }}
    />
  </>
);

const TopTag: React.FC<{ label: string; accent?: string; centered?: boolean }> = ({
  label,
  accent = COLORS.green,
  centered = false,
}) => (
  <div
    style={{
      alignSelf: centered ? "center" : "flex-start",
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 26px",
      borderRadius: 999,
      background: "rgba(13, 23, 19, 0.88)",
      border: `1.5px solid ${accent}55`,
      boxShadow: `0 0 28px ${accent}22`,
    }}
  >
    <div
      style={{
        width: 12,
        height: 12,
        borderRadius: "50%",
        background: accent,
        boxShadow: `0 0 14px ${accent}`,
      }}
    />
    <span
      style={{
        fontFamily: FONT_SANS,
        fontSize: 28,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: COLORS.white,
      }}
    >
      {label}
    </span>
  </div>
);

/* ============================================================================
 * SCENE 1: HOOK + PUNCH (0.00s -> 8.00s, 240 frames)
 * Studio backdrop (ambiente.png) + Trevin floating with contact shadow +
 * kinetic headline "ALEATÓRIO ≠ VARIEDADE" on exact beat of Fala 2
 * ============================================================================ */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgScale = interpolate(frame, [0, 240], [1.02, 1.1], {
    extrapolateRight: "clamp",
  });

  const trevinEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const floatY = Math.sin(frame / 18) * 10;
  const trevinScale = interpolate(trevinEnter, [0, 1], [0.84, 1]);
  const trevinY = interpolate(trevinEnter, [0, 1], [120, 0]) + floatY;

  const punchFrame = SCENE_TIMINGS.s1PunchFrame;
  const punchProgress = spring({
    frame: Math.max(0, frame - punchFrame),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const headlineOpacity = interpolate(frame, [6, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <Img
        src={staticFile("ambiente.png")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: `${bgScale}`,
          filter: "brightness(0.76) contrast(1.06)",
        }}
      />

      {/* Cinematic vignette for legibility */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.78) 0%, rgba(5,5,5,0.22) 38%, rgba(5,5,5,0.35) 68%, rgba(5,5,5,0.88) 100%)",
        }}
      />

      {/* Top safe headline area */}
      <div
        style={{
          position: "absolute",
          top: 175,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          opacity: headlineOpacity,
        }}
      >
        <TopTag label="Trevin • Gerador de IA" accent={COLORS.blue} centered />

        {frame < punchFrame ? (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.08,
              textAlign: "center",
              color: COLORS.white,
              letterSpacing: "-0.03em",
              textShadow: "0 12px 36px rgba(0,0,0,0.7)",
            }}
          >
            Tudo no{" "}
            <span style={{ color: COLORS.warn }}>aleatório</span>?
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              scale: `${interpolate(punchProgress, [0, 1], [0.85, 1])}`,
              opacity: punchProgress,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 84,
                fontWeight: 800,
                lineHeight: 1.02,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: COLORS.white,
                textShadow: "0 12px 36px rgba(0,0,0,0.8)",
              }}
            >
              ALEATÓRIO{" "}
              <span
                style={{
                  color: COLORS.green,
                  textShadow: "0 0 36px rgba(109, 222, 0, 0.7)",
                }}
              >
                ≠
              </span>
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 1.02,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: COLORS.green,
                textShadow: "0 0 42px rgba(109, 222, 0, 0.55)",
              }}
            >
              VARIEDADE
            </div>
          </div>
        )}
      </div>

      {/* Trevin standing on studio desk */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 635,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          translate: `0px ${trevinY}px`,
          scale: `${trevinScale}`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 560,
            height: 780,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Neon aura behind Trevin */}
          <div
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 45%, rgba(0,157,255,0.34), rgba(109,222,0,0.28) 55%, rgba(0,0,0,0) 75%)",
              filter: "blur(26px)",
            }}
          />
          <Img
            src={staticFile("trevin-cutout.png")}
            style={{
              width: 510,
              height: "auto",
              position: "relative",
              filter: "drop-shadow(0 28px 34px rgba(0, 0, 0, 0.75))",
            }}
          />
        </div>
        {/* Ground contact shadow */}
        <div
          style={{
            width: 340,
            height: 36,
            marginTop: -46,
            borderRadius: "50%",
            background: "rgba(0, 0, 0, 0.72)",
            filter: "blur(14px)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: PROBLEMA DO ALEATÓRIO PURO (8.00s -> 15.10s, 213 frames)
 * ============================================================================ */
const RANDOM_GAMES = [
  {
    id: "#01",
    nums: ["02", "04", "06", "08", "10", "12", "14", "15", "16", "18", "19", "20", "22", "24", "25"],
    tag: "11 pares • soma 215",
  },
  {
    id: "#02",
    nums: ["02", "04", "06", "08", "09", "12", "14", "16", "18", "19", "20", "21", "22", "24", "25"],
    tag: "10 pares • soma 220",
  },
  {
    id: "#03",
    nums: ["01", "04", "06", "08", "10", "12", "14", "16", "17", "18", "20", "22", "23", "24", "25"],
    tag: "10 pares • soma 220",
  },
  {
    id: "#04",
    nums: ["02", "04", "05", "08", "10", "12", "14", "15", "16", "18", "20", "21", "22", "24", "25"],
    tag: "10 pares • soma 216",
  },
  {
    id: "#05",
    nums: ["02", "04", "06", "08", "10", "11", "14", "16", "18", "19", "20", "22", "23", "24", "25"],
    tag: "10 pares • soma 222",
  },
];

export const Scene2ProblemRandom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Counter synced with "10, 20, 30 jogos" (roughly 1s to 2.5s into scene => frames 24..75)
  const count = Math.round(
    interpolate(frame, [16, 42, 62, 82], [1, 10, 20, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const warnPhase = interpolate(frame, [95, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scrollY = interpolate(frame, [0, 213], [0, -135], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 25%, rgba(255, 159, 28, 0.14) 0%, rgba(5, 5, 5, 1) 68%)",
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <TopTag label="Modo: Aleatório Puro" accent={COLORS.warn} />
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: 44,
              fontWeight: 700,
              color: COLORS.warn,
              background: COLORS.warnSoft,
              border: `1.5px solid ${COLORS.warn}66`,
              padding: "10px 24px",
              borderRadius: 18,
            }}
          >
            {count} jogos
          </div>
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            color: COLORS.white,
          }}
        >
          Números soltos,{" "}
          <span style={{ color: COLORS.warn }}>padrões repetidos</span>
        </div>
      </div>

      {/* Stylized App Window */}
      <div
        style={{
          position: "absolute",
          top: 470,
          left: 68,
          right: 68,
          height: 980,
          borderRadius: 34,
          background: COLORS.uiBg,
          border: `2px solid ${warnPhase > 0.3 ? "rgba(255,159,28,0.45)" : "rgba(255,255,255,0.12)"}`,
          overflow: "hidden",
          padding: 28,
          boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
        }}
      >
        {/* Top bar of UI */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 20,
            marginBottom: 20,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.muted,
            }}
          >
            Gerador • Sem critério de conjunto
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.warn,
              opacity: warnPhase,
            }}
          >
            ⚠ Muito parecidos
          </span>
        </div>

        {/* Scrolling Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            translate: `0px ${scrollY}px`,
          }}
        >
          {RANDOM_GAMES.map((g, i) => {
            const enter = spring({
              frame: Math.max(0, frame - i * 8),
              fps,
              config: { damping: 20, stiffness: 120 },
            });
            return (
              <div
                key={g.id}
                style={{
                  background: COLORS.cardBg,
                  borderRadius: 24,
                  padding: "20px 24px",
                  border: `1.5px solid rgba(255, 159, 28, ${0.18 + warnPhase * 0.42})`,
                  opacity: enter,
                  translate: `0px ${interpolate(enter, [0, 1], [40, 0])}px`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 28,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    Jogo {g.id}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 24,
                      fontWeight: 700,
                      color: COLORS.warn,
                      background: COLORS.warnSoft,
                      padding: "6px 16px",
                      borderRadius: 999,
                      opacity: 0.4 + warnPhase * 0.6,
                    }}
                  >
                    {g.tag}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                  }}
                >
                  {g.nums.map((n) => {
                    const isEven = Number(n) % 2 === 0;
                    const highlight = isEven && warnPhase > 0.2;
                    return (
                      <div
                        key={n}
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: 14,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: FONT_MONO,
                          fontSize: 26,
                          fontWeight: 700,
                          background: highlight
                            ? "rgba(255, 159, 28, 0.24)"
                            : "rgba(255, 255, 255, 0.06)",
                          color: highlight ? COLORS.warn : COLORS.white,
                          border: highlight
                            ? "1.5px solid rgba(255, 159, 28, 0.7)"
                            : "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom fade mask */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 120,
            background: `linear-gradient(180deg, rgba(13,23,19,0) 0%, ${COLORS.uiBg} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: A VIRADA DO TREVIN + 5 ESTRATÉGIAS (15.10s -> 21.87s, 203 frames)
 * ============================================================================ */
const FIVE_STRATEGIES = [
  { num: "01", name: "Aleatório Equilibrado", desc: "Equilíbrio básico e diversidade", color: COLORS.blue },
  { num: "02", name: "Equilíbrio Estatístico", desc: "Pares, ímpares, primos e soma", color: COLORS.green },
  { num: "03", name: "Repetição Equilibrada", desc: "Controle de dezenas do último sorteio", color: COLORS.blue },
  { num: "04", name: "Tendência Histórica", desc: "Quentes, neutras, atrasadas e frias", color: COLORS.green },
  { num: "05", name: "Similaridade Histórica", desc: "Padrões estruturais de 100 concursos", color: COLORS.blue },
];

export const Scene3TurnAndList: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const listFrame = SCENE_TIMINGS.s3ListFrame;
  const showList = frame >= listFrame;
  const listTransition = spring({
    frame: Math.max(0, frame - listFrame),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const introEnter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.28} greenOpacity={0.26} />

      {!showList ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 72px 220px",
            gap: 36,
          }}
        >
          <TopTag label="A diferença do Trevin" accent={COLORS.green} centered />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.05,
              textAlign: "center",
              letterSpacing: "-0.03em",
              color: COLORS.white,
              opacity: introEnter,
              translate: `0px ${interpolate(introEnter, [0, 1], [40, 0])}px`,
            }}
          >
            Eu não trabalho de{" "}
            <span style={{ color: COLORS.green }}>um jeito só</span>
          </div>
          <Img
            src={staticFile("trevin-cutout.png")}
            style={{
              width: 440,
              height: "auto",
              scale: `${interpolate(introEnter, [0, 1], [0.85, 1])}`,
              translate: `0px ${Math.sin(frame / 10) * 8}px`,
              filter: "drop-shadow(0 24px 40px rgba(0, 157, 255, 0.22))",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 165,
            left: 72,
            right: 72,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* Compact header with Trevin avatar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
              opacity: listTransition,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <TopTag label="Seletor do Gerador" accent={COLORS.blue} />
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 64,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: COLORS.white,
                  letterSpacing: "-0.025em",
                }}
              >
                <span style={{ color: COLORS.green }}>5</span> estratégias
              </div>
            </div>
            <Img
              src={staticFile("trevin-cutout.png")}
              style={{
                width: 170,
                height: "auto",
                filter: "drop-shadow(0 12px 24px rgba(109,222,0,0.22))",
              }}
            />
          </div>

          {/* 5 strategy rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {FIVE_STRATEGIES.map((s, idx) => {
              const rowEnter = spring({
                frame: Math.max(0, frame - (listFrame + 4 + idx * 10)),
                fps,
                config: { damping: 18, stiffness: 140 },
              });
              return (
                <div
                  key={s.num}
                  style={{
                    background: COLORS.cardBg,
                    border: `1.5px solid ${s.color}44`,
                    borderRadius: 26,
                    padding: "24px 28px",
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    opacity: rowEnter,
                    translate: `${interpolate(rowEnter, [0, 1], [65, 0])}px 0px`,
                    boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 20,
                      background: `${s.color}20`,
                      border: `1.5px solid ${s.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 30,
                      fontWeight: 700,
                      color: s.color,
                      flexShrink: 0,
                    }}
                  >
                    {s.num}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 36,
                        fontWeight: 800,
                        color: COLORS.white,
                      }}
                    >
                      {s.name}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 26,
                        fontWeight: 500,
                        color: COLORS.muted,
                      }}
                    >
                      {s.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: CORTE RÁPIDO DAS 4 ESTRATÉGIAS (21.87s -> 34.87s, 390 frames)
 * Exact sync with Lines 6, 7, 8, 9:
 *  - 0..72f: Equilíbrio Estatístico
 *  - 72..174f: Repetição Equilibrada
 *  - 174..243f: Tendência Histórica
 *  - 243..390f: Similaridade Histórica
 * ============================================================================ */
export const Scene4StrategiesSpotlight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const [, c1, c2, c3] = SCENE_TIMINGS.s4Cuts;
  let activeIdx = 0;
  let localFrame = frame;
  if (frame >= c3) {
    activeIdx = 3;
    localFrame = frame - c3;
  } else if (frame >= c2) {
    activeIdx = 2;
    localFrame = frame - c2;
  } else if (frame >= c1) {
    activeIdx = 1;
    localFrame = frame - c1;
  }

  const cardEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const accent = activeIdx % 2 === 0 ? COLORS.green : COLORS.blue;

  const titles = [
    { label: "Estratégia 1 de 4", title: "Equilíbrio Estatístico", sub: "Pares, ímpares, primos e faixa de soma" },
    { label: "Estratégia 2 de 4", title: "Repetição Equilibrada", sub: "Reaproveita de 7 a 11 dezenas do último concurso" },
    { label: "Estratégia 3 de 4", title: "Tendência Histórica", sub: "Proporção entre quentes, neutras, atrasadas e frias" },
    { label: "Estratégia 4 de 4", title: "Similaridade Histórica", sub: "Analisa os padrões estruturais dos últimos 100 sorteios" },
  ];

  const meta = titles[activeIdx];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow
        blueOpacity={activeIdx % 2 === 1 ? 0.34 : 0.16}
        greenOpacity={activeIdx % 2 === 0 ? 0.34 : 0.16}
      />

      {/* 4-step segmented progress bar */}
      <div
        style={{
          position: "absolute",
          top: 155,
          left: 72,
          right: 72,
          display: "flex",
          gap: 14,
        }}
      >
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              height: 10,
              borderRadius: 99,
              background:
                idx <= activeIdx
                  ? idx % 2 === 0
                    ? COLORS.green
                    : COLORS.blue
                  : "rgba(255,255,255,0.12)",
              boxShadow:
                idx === activeIdx ? `0 0 18px ${accent}` : "none",
            }}
          />
        ))}
      </div>

      {/* Main Spotlight Card */}
      <div
        style={{
          position: "absolute",
          top: 270,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          opacity: cardEnter,
          scale: `${interpolate(cardEnter, [0, 1], [0.94, 1])}`,
        }}
      >
        <TopTag label={meta.label} accent={accent} />

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: COLORS.white,
          }}
        >
          {meta.title}
        </div>

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 500,
            lineHeight: 1.3,
            color: COLORS.muted,
          }}
        >
          {meta.sub}
        </div>

        {/* Visual Widget per Strategy */}
        <div
          style={{
            marginTop: 12,
            background: COLORS.uiBg,
            border: `2px solid ${accent}44`,
            borderRadius: 34,
            padding: 36,
            boxShadow: `0 24px 64px rgba(0,0,0,0.65), inset 0 0 40px ${accent}10`,
          }}
        >
          {activeIdx === 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
              {[
                { name: "Pares / Ímpares", val: "7 / 8", pct: 0.92, col: COLORS.green },
                { name: "Números Primos", val: "5 dezenas", pct: 0.84, col: COLORS.blue },
                { name: "Distribuição por Faixa", val: "Equilibrada", pct: 0.96, col: COLORS.green },
                { name: "Faixa de Soma", val: "194 (ideal)", pct: 0.89, col: COLORS.blue },
              ].map((bar, i) => {
                const w = interpolate(localFrame, [4 + i * 5, 28 + i * 5], [0, bar.pct * 100], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                });
                return (
                  <div key={bar.name} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_SANS, fontSize: 30, fontWeight: 700 }}>
                      <span style={{ color: COLORS.white }}>{bar.name}</span>
                      <span style={{ color: bar.col, fontFamily: FONT_MONO }}>{bar.val}</span>
                    </div>
                    <div style={{ height: 22, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                      <div style={{ width: `${w}%`, height: "100%", borderRadius: 99, background: bar.col, boxShadow: `0 0 20px ${bar.col}` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeIdx === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 700, color: COLORS.white }}>
                  Base do último concurso
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 700, color: COLORS.green, background: "rgba(109,222,0,0.15)", padding: "8px 18px", borderRadius: 99 }}>
                  9 repetidas
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
                {[
                  { n: "01", rep: true }, { n: "03", rep: false }, { n: "04", rep: true }, { n: "06", rep: true }, { n: "07", rep: false },
                  { n: "09", rep: true }, { n: "11", rep: true }, { n: "13", rep: false }, { n: "14", rep: true }, { n: "16", rep: false },
                  { n: "18", rep: true }, { n: "19", rep: false }, { n: "20", rep: true }, { n: "22", rep: true }, { n: "25", rep: false },
                ].map((cell, i) => {
                  const pop = spring({
                    frame: Math.max(0, localFrame - i * 2),
                    fps,
                    config: { damping: 16, stiffness: 160 },
                  });
                  const col = cell.rep ? COLORS.green : COLORS.blue;
                  return (
                    <div
                      key={cell.n}
                      style={{
                        height: 92,
                        borderRadius: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: FONT_MONO,
                        fontSize: 38,
                        fontWeight: 700,
                        color: cell.rep ? "#050505" : COLORS.white,
                        background: cell.rep ? COLORS.green : "rgba(0, 157, 255, 0.22)",
                        border: `2px solid ${col}`,
                        scale: `${interpolate(pop, [0, 1], [0.7, 1])}`,
                        opacity: pop,
                      }}
                    >
                      {cell.n}
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 28, fontFamily: FONT_SANS, fontSize: 26, color: COLORS.muted }}>
                <span>🟢 Reaproveitadas do último</span>
                <span>🔵 Novas do fechamento</span>
              </div>
            </div>
          )}

          {activeIdx === 2 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
              {[
                { title: "Quentes", count: "5 dezenas", color: "#FF6B4A", nums: ["04", "10", "14", "20", "24"] },
                { title: "Neutras", count: "4 dezenas", color: COLORS.green, nums: ["02", "11", "17", "22"] },
                { title: "Atrasadas", count: "4 dezenas", color: COLORS.warn, nums: ["05", "08", "15", "23"] },
                { title: "Frias", count: "2 dezenas", color: COLORS.blue, nums: ["07", "19"] },
              ].map((grp, idx) => {
                const enter = spring({
                  frame: Math.max(0, localFrame - idx * 6),
                  fps,
                  config: { damping: 16, stiffness: 140 },
                });
                return (
                  <div
                    key={grp.title}
                    style={{
                      background: COLORS.cardBg,
                      border: `2px solid ${grp.color}66`,
                      borderRadius: 24,
                      padding: 24,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      opacity: enter,
                      scale: `${interpolate(enter, [0, 1], [0.88, 1])}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: grp.color }}>{grp.title}</span>
                      <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: COLORS.muted }}>{grp.count}</span>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {grp.nums.map((n) => (
                        <div
                          key={n}
                          style={{
                            width: 58,
                            height: 58,
                            borderRadius: 14,
                            background: `${grp.color}24`,
                            border: `1.5px solid ${grp.color}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: FONT_MONO,
                            fontSize: 28,
                            fontWeight: 700,
                            color: COLORS.white,
                          }}
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeIdx === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 700, color: COLORS.white }}>
                  Histórico analisado
                </span>
                <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 700, color: COLORS.blue, background: "rgba(0,157,255,0.16)", padding: "8px 18px", borderRadius: 99 }}>
                  Últimos 100 concursos
                </span>
              </div>

              {/* Clean animated SVG pattern curve */}
              <svg width="860" height="260" viewBox="0 0 860 260" style={{ width: "100%", height: 260 }}>
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={COLORS.blue} />
                    <stop offset="100%" stopColor={COLORS.green} />
                  </linearGradient>
                </defs>
                {[50, 115, 180, 240].map((y) => (
                  <line key={y} x1="0" y1={y} x2="860" y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
                ))}
                <path
                  d="M 20 190 C 120 110, 180 210, 280 130 C 370 60, 460 175, 560 100 C 660 40, 740 130, 840 75"
                  fill="none"
                  stroke="url(#lineGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="1100"
                  strokeDashoffset={interpolate(localFrame, [0, 55], [1100, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.bezier(0.22, 1, 0.36, 1),
                  })}
                />
                {[
                  { x: 140, y: 155, label: "C-75" },
                  { x: 280, y: 130, label: "C-50" },
                  { x: 560, y: 100, label: "C-20" },
                  { x: 840, y: 75, label: "Atual" },
                ].map((pt, i) => {
                  const op = interpolate(localFrame, [15 + i * 12, 28 + i * 12], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <g key={pt.label} opacity={op}>
                      <circle cx={pt.x} cy={pt.y} r="14" fill={COLORS.bg} stroke={i % 2 === 0 ? COLORS.blue : COLORS.green} strokeWidth="5" />
                      <text x={pt.x} y={pt.y - 24} fill={COLORS.muted} fontSize="22" fontFamily={FONT_MONO} textAnchor="middle">
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_SANS, fontSize: 26, color: COLORS.muted }}>
                <span>Estruturas recorrentes mapeadas</span>
                <span style={{ color: COLORS.green, fontWeight: 700 }}>Distribuição coerente</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: COMPARAÇÃO LADO A LADO (34.87s -> 38.47s, 108 frames)
 * ============================================================================ */
export const Scene5Compare: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 18, stiffness: 130 } });
  const rightEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 130 } });

  const renderCard = (
    title: string,
    accent: string,
    score: string,
    nums: string[],
    metrics: string[],
    anim: number,
    fromX: number,
  ) => (
    <div
      style={{
        flex: 1,
        background: COLORS.uiBg,
        border: `2px solid ${accent}66`,
        borderRadius: 30,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        opacity: anim,
        translate: `${interpolate(anim, [0, 1], [fromX, 0])}px 0px`,
        boxShadow: `0 22px 54px rgba(0,0,0,0.6)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            alignSelf: "flex-start",
            fontFamily: FONT_MONO,
            fontSize: 24,
            fontWeight: 700,
            color: accent,
            background: `${accent}20`,
            border: `1px solid ${accent}88`,
            padding: "6px 14px",
            borderRadius: 99,
          }}
        >
          Aderência {score}
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.white, lineHeight: 1.15 }}>
          {title}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {nums.map((n) => (
          <div
            key={n}
            style={{
              height: 64,
              borderRadius: 16,
              background: `${accent}18`,
              border: `1.5px solid ${accent}77`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_MONO,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.white,
            }}
          >
            {n}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        {metrics.map((m) => (
          <div key={m} style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 600, color: COLORS.muted }}>
            • {m}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.25} greenOpacity={0.25} />

      <div
        style={{
          position: "absolute",
          top: 245,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        <TopTag label="Olhares diferentes" accent={COLORS.blue} />
        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.06,
            color: COLORS.white,
            letterSpacing: "-0.025em",
          }}
        >
          Mesmo universo,{" "}
          <span style={{ color: COLORS.green }}>critérios distintos</span>
        </div>

        <div style={{ display: "flex", gap: 24, marginTop: 12 }}>
          {renderCard(
            "Tendência Histórica",
            COLORS.blue,
            "94%",
            ["02", "04", "07", "10", "11", "14", "15", "17", "19", "20", "22", "24"],
            ["5 quentes + 4 neutras", "3 atrasadas + 3 frias"],
            leftEnter,
            -60,
          )}
          {renderCard(
            "Repetição Equilibrada",
            COLORS.green,
            "92%",
            ["01", "03", "04", "06", "09", "11", "13", "14", "18", "20", "22", "25"],
            ["9 do último concurso", "Soma dentro da faixa"],
            rightEnter,
            60,
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: LOTE ORGANIZADO + LÓGICA NO CONJUNTO (38.47s -> 46.57s, 243 frames)
 * ============================================================================ */
const BATCH_ROWS = [
  { id: "Jogo 01", strat: "Equilíbrio Estatístico", score: "96%", col: COLORS.green, nums: "02 05 07 10 12 14 17 19 21 24" },
  { id: "Jogo 02", strat: "Repetição Equilibrada", score: "93%", col: COLORS.blue, nums: "01 04 06 09 11 14 18 20 22 25" },
  { id: "Jogo 03", strat: "Tendência Histórica", score: "95%", col: COLORS.green, nums: "03 05 08 10 13 15 17 20 23 24" },
  { id: "Jogo 04", strat: "Similaridade Histórica", score: "91%", col: COLORS.blue, nums: "01 02 06 08 11 16 18 19 21 25" },
];

export const Scene6BatchLogic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barPct = interpolate(frame, [10, 95], [15, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.8, 0.2, 1),
  });

  const gamesDone = Math.round(interpolate(barPct, [15, 100], [3, 20]));

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.22} greenOpacity={0.30} />

      <div
        style={{
          position: "absolute",
          top: 165,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <TopTag label="Geração em Lote" accent={COLORS.green} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 66,
                fontWeight: 800,
                lineHeight: 1.05,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              <span style={{ color: COLORS.green }}>Lógica</span> no conjunto
            </div>
          </div>
          <Img
            src={staticFile("trevin-cutout.png")}
            style={{
              width: 185,
              height: "auto",
              translate: `0px ${Math.sin(frame / 14) * 6}px`,
              filter: "drop-shadow(0 16px 28px rgba(109,222,0,0.28))",
            }}
          />
        </div>

        {/* Progress box */}
        <div
          style={{
            background: COLORS.uiBg,
            border: `1.5px solid ${COLORS.green}55`,
            borderRadius: 26,
            padding: "24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_SANS, fontSize: 28, fontWeight: 700 }}>
            <span style={{ color: COLORS.white }}>Montando conjunto organizado</span>
            <span style={{ color: COLORS.green, fontFamily: FONT_MONO }}>{gamesDone} / 20 jogos</span>
          </div>
          <div style={{ height: 18, borderRadius: 99, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
            <div
              style={{
                width: `${barPct}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
                boxShadow: "0 0 22px rgba(109,222,0,0.5)",
              }}
            />
          </div>
        </div>

        {/* Organized games */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {BATCH_ROWS.map((row, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - (20 + idx * 14)),
              fps,
              config: { damping: 18, stiffness: 130 },
            });
            return (
              <div
                key={row.id}
                style={{
                  background: COLORS.cardBg,
                  border: `1.5px solid ${row.col}44`,
                  borderRadius: 24,
                  padding: "22px 26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  opacity: enter,
                  translate: `0px ${interpolate(enter, [0, 1], [35, 0])}px`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 700, color: COLORS.white }}>{row.id}</span>
                    <span style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700, color: row.col }}>{row.strat}</span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 24,
                      fontWeight: 700,
                      color: "#050505",
                      background: row.col,
                      padding: "5px 14px",
                      borderRadius: 99,
                    }}
                  >
                    {row.score}
                  </span>
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: 28, fontWeight: 600, color: COLORS.muted, letterSpacing: "0.06em" }}>
                  {row.nums}
                </div>
              </div>
            );
          })}
        </div>

        {/* Honest editorial note */}
        <div
          style={{
            textAlign: "center",
            fontFamily: FONT_SANS,
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(164, 181, 174, 0.78)",
            marginTop: 4,
          }}
        >
          Critérios estatísticos organizam o conjunto. O sorteio continua aleatório.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7: CTA FINAL COM TREVIN + LOGO (46.57s -> 51.17s, 138 frames)
 * Clean #050505 stage matching Instagram carousels
 * ============================================================================ */
export const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trevinIn = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const logoIn = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 18, stiffness: 110 } });
  const pillIn = spring({ frame: Math.max(0, frame - 26), fps, config: { damping: 16, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.28} greenOpacity={0.30} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 220,
          gap: 32,
        }}
      >
        {/* Trevin hero */}
        <div
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            opacity: trevinIn,
            scale: `${interpolate(trevinIn, [0, 1], [0.85, 1])}`,
            translate: `0px ${Math.sin(frame / 14) * 8}px`,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 440,
              height: 440,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(0,157,255,0.28) 0%, rgba(109,222,0,0.26) 50%, rgba(0,0,0,0) 75%)",
              filter: "blur(30px)",
            }}
          />
          <Img
            src={staticFile("trevin-cutout.png")}
            style={{
              width: 410,
              height: "auto",
              position: "relative",
              filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.75))",
            }}
          />
        </div>

        {/* Official Jogos Bem Feitos logo */}
        <Img
          src={staticFile("logo-brand.png")}
          style={{
            width: 360,
            height: "auto",
            mixBlendMode: "lighten",
            opacity: logoIn,
            scale: `${interpolate(logoIn, [0, 1], [0.88, 1])}`,
          }}
        />

        {/* CTA Pill */}
        <div
          style={{
            padding: "22px 48px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
            boxShadow: "0 14px 44px rgba(109, 222, 0, 0.35)",
            opacity: pillIn,
            scale: `${interpolate(pillIn, [0, 1], [0.85, 1])}`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 38,
              fontWeight: 800,
              color: "#050505",
              letterSpacing: "-0.01em",
            }}
          >
            Me segue pra mais dicas
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
