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
import { AnimatedTrevin } from "../../components/AnimatedTrevin";
import { REEL_17_12_ENVELOPE } from "./audioEnvelope";
import { SCENE_17_12_TIMINGS } from "./timings";

/* Palette for the 4 Tendência Histórica groups (brand-consistent, zero casino gold) */
export const GROUP_COLORS = {
  quente: "#FF5A36",    // Coral vibrante
  neutra: "#6DDE00",    // Verde-limão oficial
  atrasada: "#FF9F1C",  // Âmbar técnico
  fria: "#009DFF",      // Azul elétrico oficial
} as const;

export type GroupKey = keyof typeof GROUP_COLORS;

// Consistent classification across all 25 Lotofácil numbers (used in Scene 2, 3, and 4!)
export const LOTOFACIL_MAP: Record<number, GroupKey> = {
  1: "neutra",
  2: "quente",
  3: "atrasada",
  4: "quente",
  5: "fria",
  6: "neutra",
  7: "fria",
  8: "atrasada",
  9: "fria",
  10: "quente",
  11: "neutra",
  12: "fria",
  13: "neutra",
  14: "quente",
  15: "atrasada",
  16: "fria",
  17: "neutra",
  18: "atrasada",
  19: "fria",
  20: "quente",
  21: "atrasada",
  22: "neutra",
  23: "atrasada",
  24: "quente",
  25: "quente",
};

// Realistic mixed 15-number Lotofácil draw: 5 quentes, 4 neutras, 3 atrasadas, 3 frias
const REAL_DRAW_SET = new Set([1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 20, 21, 22, 24]);

// Generated balanced game in Scene 4: 4 quentes, 4 neutras, 4 atrasadas, 3 frias
const GENERATED_GAME = [1, 2, 3, 4, 6, 7, 8, 10, 11, 14, 15, 16, 17, 19, 23];

const AmbientGlow: React.FC<{
  blueOpacity?: number;
  greenOpacity?: number;
}> = ({ blueOpacity = 0.24, greenOpacity = 0.24 }) => (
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
 * SCENE 1: HOOK NO ESTÚDIO (Fala 1)
 * "Tem gente que só joga nas dezenas que mais saíram.
 *  Tem gente que só joga nas atrasadas.
 *  Os dois estão apostando tudo num palpite só."
 * ============================================================================ */
export const Scene1Hook1712: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const atrasadasFrame = SCENE_17_12_TIMINGS.s1AtrasadasFrame;
  const palpiteFrame = SCENE_17_12_TIMINGS.s1PalpiteFrame;

  const bgScale = interpolate(frame, [0, 278], [1.02, 1.1], {
    extrapolateRight: "clamp",
  });

  const trevinEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const trevinScale = interpolate(trevinEnter, [0, 1], [0.85, 1]);
  const trevinY = interpolate(trevinEnter, [0, 1], [110, 0]);

  const leftCardIn = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 130 } });
  const rightCardIn = spring({ frame: Math.max(0, frame - atrasadasFrame), fps, config: { damping: 16, stiffness: 130 } });
  const punchIn = spring({ frame: Math.max(0, frame - palpiteFrame), fps, config: { damping: 15, stiffness: 145 } });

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
          filter: "brightness(0.74) contrast(1.06)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.82) 0%, rgba(5,5,5,0.24) 38%, rgba(5,5,5,0.36) 68%, rgba(5,5,5,0.90) 100%)",
        }}
      />

      {/* Top safe area */}
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <TopTag label="Tendência Histórica" accent={COLORS.green} centered />

        {frame < palpiteFrame ? (
          <div style={{ display: "flex", gap: 22, width: "100%", marginTop: 8 }}>
            {/* Card 1: Só quentes */}
            <div
              style={{
                flex: 1,
                background: "rgba(18, 22, 20, 0.88)",
                border: `2px solid ${GROUP_COLORS.quente}`,
                borderRadius: 26,
                padding: "22px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: leftCardIn,
                scale: `${interpolate(leftCardIn, [0, 1], [0.88, 1])}`,
                boxShadow: `0 16px 40px rgba(255, 90, 54, 0.25)`,
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: GROUP_COLORS.quente }}>
                Só as quentes
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["02", "04", "10", "14", "20", "24"].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      background: "rgba(255, 90, 54, 0.22)",
                      border: `1.5px solid ${GROUP_COLORS.quente}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 26,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Só atrasadas */}
            <div
              style={{
                flex: 1,
                background: "rgba(18, 22, 20, 0.88)",
                border: `2px solid ${frame >= atrasadasFrame ? GROUP_COLORS.atrasada : "rgba(255,255,255,0.12)"}`,
                borderRadius: 26,
                padding: "22px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: frame >= atrasadasFrame ? rightCardIn : 0.28,
                scale: `${frame >= atrasadasFrame ? interpolate(rightCardIn, [0, 1], [0.88, 1]) : 0.96}`,
                boxShadow:
                  frame >= atrasadasFrame ? `0 16px 40px rgba(255, 159, 28, 0.25)` : "none",
              }}
            >
              <div style={{ fontFamily: FONT_SANS, fontSize: 32, fontWeight: 800, color: GROUP_COLORS.atrasada }}>
                Só atrasadas
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {["03", "08", "15", "18", "21", "23"].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      background: "rgba(255, 159, 28, 0.22)",
                      border: `1.5px solid ${GROUP_COLORS.atrasada}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 26,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: punchIn,
              scale: `${interpolate(punchIn, [0, 1], [0.84, 1])}`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 78,
                fontWeight: 800,
                lineHeight: 1.04,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: COLORS.white,
                textShadow: "0 12px 36px rgba(0,0,0,0.8)",
              }}
            >
              TUDO NUM
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 84,
                fontWeight: 800,
                lineHeight: 1.02,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: GROUP_COLORS.atrasada,
                textShadow: "0 0 38px rgba(255, 159, 28, 0.55)",
              }}
            >
              PALPITE SÓ
            </div>
          </div>
        )}
      </div>

      {/* Trevin grounded on reflective tabletop, animated and reactive to speech */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 660,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <AnimatedTrevin
          width={500}
          envelope={REEL_17_12_ENVELOPE}
          sceneStartFrame={SCENE_17_12_TIMINGS.s1Start}
          mood={frame >= palpiteFrame ? "alert" : "explaining"}
          showAura
          showShadow
          entranceScale={trevinScale}
          entranceY={trevinY}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 2: MAPA DE CALOR DA LOTOFÁCIL (Fala 2)
 * 25 dezenas acendendo grupo por grupo no momento exato em que o Trevin cita
 * ============================================================================ */
export const Scene2HeatMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const [fQuentes, fNeutras, fAtrasadas, fFrias] = SCENE_17_12_TIMINGS.s2Groups;

  const groupStartFrame: Record<GroupKey, number> = {
    quente: fQuentes,
    neutra: fNeutras,
    atrasada: fAtrasadas,
    fria: fFrias,
  };

  const activeLegend: GroupKey | null =
    frame >= fFrias
      ? "fria"
      : frame >= fAtrasadas
        ? "atrasada"
        : frame >= fNeutras
          ? "neutra"
          : frame >= fQuentes
            ? "quente"
            : null;

  const legendItems: { key: GroupKey; name: string; sub: string }[] = [
    { key: "quente", name: "Quentes", sub: "Saíram bastante" },
    { key: "neutra", name: "Neutras", sub: "Na média" },
    { key: "atrasada", name: "Atrasadas", sub: "Sem sair faz tempo" },
    { key: "fria", name: "Frias", sub: "Quase não saíram" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.22} greenOpacity={0.22} />

      <div
        style={{
          position: "absolute",
          top: 155,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Lotofácil • 25 Dezenas" accent={COLORS.blue} />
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
              Mapa de <span style={{ color: COLORS.green }}>4 grupos</span>
            </div>
          </div>
          <AnimatedTrevin
            width={165}
            envelope={REEL_17_12_ENVELOPE}
            sceneStartFrame={SCENE_17_12_TIMINGS.s2Start}
            mood="explaining"
            showAura={false}
          />
        </div>

        {/* 5x5 Lotofácil Grid */}
        <div
          style={{
            background: COLORS.uiBg,
            border: "2px solid rgba(255,255,255,0.12)",
            borderRadius: 34,
            padding: 30,
            boxShadow: "0 26px 70px rgba(0,0,0,0.7)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 16,
            }}
          >
            {Array.from({ length: 25 }, (_, i) => i + 1).map((num) => {
              const grp = LOTOFACIL_MAP[num];
              const gStart = groupStartFrame[grp];
              const isLit = frame >= gStart;
              const pop = isLit
                ? spring({
                    frame: Math.max(0, frame - gStart),
                    fps,
                    config: { damping: 14, stiffness: 170 },
                  })
                : 0;
              const col = GROUP_COLORS[grp];
              const isCurrentGroup = activeLegend === grp;

              return (
                <div
                  key={num}
                  style={{
                    height: 112,
                    borderRadius: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 42,
                    fontWeight: 700,
                    background: isLit
                      ? `${col}${isCurrentGroup ? "36" : "24"}`
                      : "rgba(255,255,255,0.05)",
                    border: isLit
                      ? `2.5px solid ${col}`
                      : "1.5px solid rgba(255,255,255,0.10)",
                    color: isLit ? COLORS.white : "rgba(255,255,255,0.38)",
                    boxShadow:
                      isLit && isCurrentGroup ? `0 0 24px ${col}66` : "none",
                    scale: `${isLit ? interpolate(pop, [0, 0.5, 1], [0.85, 1.08, 1]) : 1}`,
                  }}
                >
                  {String(num).padStart(2, "0")}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4 Group Legend Pills */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {legendItems.map((item) => {
            const gStart = groupStartFrame[item.key];
            const isLit = frame >= gStart;
            const col = GROUP_COLORS[item.key];
            const isCurr = activeLegend === item.key;
            return (
              <div
                key={item.key}
                style={{
                  background: isLit ? `${col}18` : "rgba(18, 32, 27, 0.55)",
                  border: `2px solid ${isLit ? col : "rgba(255,255,255,0.10)"}`,
                  borderRadius: 22,
                  padding: "16px 22px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: isLit ? 1 : 0.42,
                  boxShadow: isCurr ? `0 0 24px ${col}44` : "none",
                }}
              >
                <div
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: col,
                    boxShadow: isLit ? `0 0 14px ${col}` : "none",
                    flexShrink: 0,
                  }}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: isLit ? COLORS.white : COLORS.muted }}>
                    {item.name}
                  </span>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 22, fontWeight: 500, color: COLORS.muted }}>
                    {item.sub}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: RESULTADO DE CONCURSO SOBRE O MAPA DE CALOR (Fala 3)
 * Mostra as 15 sorteadas mantendo exatamente as cores dos grupos ("Vem misturado")
 * ============================================================================ */
export const Scene3RealResult: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const misturadoFrame = SCENE_17_12_TIMINGS.s3MisturadoFrame;
  const dimProgress = interpolate(frame, [16, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const badgeIn = spring({
    frame: Math.max(0, frame - misturadoFrame),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const counts = [
    { label: "5 quentes", col: GROUP_COLORS.quente },
    { label: "4 neutras", col: GROUP_COLORS.neutra },
    { label: "3 atrasadas", col: GROUP_COLORS.atrasada },
    { label: "3 frias", col: GROUP_COLORS.fria },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.22} greenOpacity={0.24} />

      <div
        style={{
          position: "absolute",
          top: 155,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <TopTag label="Exemplo de sorteio • 15 de 25" accent={COLORS.green} />
        </div>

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
          Como sai um{" "}
          <span style={{ color: COLORS.green }}>resultado</span>
        </div>

        {/* Same 5x5 grid with 15 drawn highlighted and 10 dimmed */}
        <div
          style={{
            background: COLORS.uiBg,
            border: "2px solid rgba(109, 222, 0, 0.28)",
            borderRadius: 34,
            padding: 30,
            boxShadow: "0 26px 70px rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {Array.from({ length: 25 }, (_, i) => i + 1).map((num) => {
              const grp = LOTOFACIL_MAP[num];
              const col = GROUP_COLORS[grp];
              const isDrawn = REAL_DRAW_SET.has(num);

              const opacity = isDrawn ? 1 : interpolate(dimProgress, [0, 1], [0.8, 0.16]);
              const scale = isDrawn ? interpolate(dimProgress, [0, 1], [1, 1.04]) : interpolate(dimProgress, [0, 1], [1, 0.92]);

              return (
                <div
                  key={num}
                  style={{
                    height: 112,
                    borderRadius: 22,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 42,
                    fontWeight: 700,
                    background: isDrawn ? `${col}36` : "rgba(255,255,255,0.04)",
                    border: isDrawn ? `3px solid ${col}` : "1.5px solid rgba(255,255,255,0.12)",
                    color: COLORS.white,
                    opacity,
                    scale: `${scale}`,
                    boxShadow: isDrawn ? `0 0 20px ${col}44` : "none",
                  }}
                >
                  {String(num).padStart(2, "0")}
                </div>
              );
            })}
          </div>
        </div>

        {/* Breakdown bar */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
          {counts.map((c) => (
            <div
              key={c.label}
              style={{
                background: `${c.col}20`,
                border: `2px solid ${c.col}`,
                borderRadius: 999,
                padding: "12px 24px",
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.white,
              }}
            >
              {c.label}
            </div>
          ))}
        </div>

        {/* "VEM MISTURADO" punch on exact audio cue */}
        {frame >= misturadoFrame && (
          <div
            style={{
              alignSelf: "center",
              marginTop: 6,
              padding: "18px 46px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
              boxShadow: "0 14px 44px rgba(109, 222, 0, 0.42)",
              opacity: badgeIn,
              scale: `${interpolate(badgeIn, [0, 1], [0.8, 1])}`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 44,
                fontWeight: 800,
                color: "#050505",
                letterSpacing: "0.02em",
              }}
            >
              VEM MISTURADO
            </span>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: JOGO MONTADO + SCORE DE ADERÊNCIA 0 A 100 (Fala 4)
 * ============================================================================ */
export const Scene4GeneratorScore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scoreFrame = SCENE_17_12_TIMINGS.s4ScoreFrame;
  const showScore = frame >= scoreFrame;

  const scoreAnim = interpolate(frame, [scoreFrame, scoreFrame + 42], [0, 94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const scoreDisplay = Math.round(scoreAnim);

  const scoreBoxIn = spring({
    frame: Math.max(0, frame - scoreFrame),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scoreAnim / 100);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.24} greenOpacity={0.30} />

      <div
        style={{
          position: "absolute",
          top: 155,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Header with Trevin */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Gerador • Tendência Histórica" accent={COLORS.green} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.06,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              Jogo na <span style={{ color: COLORS.green }}>proporção certa</span>
            </div>
          </div>
          <AnimatedTrevin
            width={165}
            envelope={REEL_17_12_ENVELOPE}
            sceneStartFrame={SCENE_17_12_TIMINGS.s4Start}
            mood={showScore ? "happy" : "explaining"}
            showAura={false}
          />
        </div>

        {/* Generated 15-number game card */}
        <div
          style={{
            background: COLORS.uiBg,
            border: `2px solid ${COLORS.green}55`,
            borderRadius: 32,
            padding: 30,
            display: "flex",
            flexDirection: "column",
            gap: 22,
            boxShadow: "0 24px 64px rgba(0,0,0,0.65)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONT_SANS, fontSize: 30, fontWeight: 800, color: COLORS.white }}>
              Jogo Gerado #01
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 24, fontWeight: 700, color: COLORS.green }}>
              15 dezenas • 4 grupos
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
            {GENERATED_GAME.map((num, idx) => {
              const grp = LOTOFACIL_MAP[num];
              const col = GROUP_COLORS[grp];
              const pop = spring({
                frame: Math.max(0, frame - idx * 3),
                fps,
                config: { damping: 16, stiffness: 160 },
              });
              return (
                <div
                  key={num}
                  style={{
                    height: 92,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 38,
                    fontWeight: 700,
                    background: `${col}2c`,
                    border: `2.5px solid ${col}`,
                    color: COLORS.white,
                    opacity: pop,
                    scale: `${interpolate(pop, [0, 1], [0.7, 1])}`,
                  }}
                >
                  {String(num).padStart(2, "0")}
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONT_SANS, fontSize: 24, fontWeight: 700 }}>
            <span style={{ color: GROUP_COLORS.quente }}>● 4 quentes</span>
            <span style={{ color: GROUP_COLORS.neutra }}>● 4 neutras</span>
            <span style={{ color: GROUP_COLORS.atrasada }}>● 4 atrasadas</span>
            <span style={{ color: GROUP_COLORS.fria }}>● 3 frias</span>
          </div>
        </div>

        {/* Score de Aderência 0 a 100 Card */}
        <div
          style={{
            background: COLORS.cardBg,
            border: `2px solid ${showScore ? COLORS.green : "rgba(255,255,255,0.10)"}`,
            borderRadius: 32,
            padding: "26px 32px",
            display: "flex",
            alignItems: "center",
            gap: 32,
            opacity: showScore ? scoreBoxIn : 0.25,
            scale: `${showScore ? interpolate(scoreBoxIn, [0, 1], [0.92, 1]) : 0.96}`,
            boxShadow: showScore ? "0 20px 54px rgba(109, 222, 0, 0.20)" : "none",
          }}
        >
          {/* SVG Circular Score Gauge */}
          <div style={{ position: "relative", width: 200, height: 200, flexShrink: 0 }}>
            <svg width="200" height="200" viewBox="0 0 200 200" style={{ transform: "rotate(-90deg)" }}>
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="16"
              />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={COLORS.green}
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontFamily: FONT_MONO, fontSize: 54, fontWeight: 700, color: COLORS.green, lineHeight: 1 }}>
                {scoreDisplay}
              </span>
              <span style={{ fontFamily: FONT_MONO, fontSize: 22, color: COLORS.muted }}>
                de 100
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                alignSelf: "flex-start",
                fontFamily: FONT_SANS,
                fontSize: 24,
                fontWeight: 800,
                color: "#050505",
                background: COLORS.green,
                padding: "6px 18px",
                borderRadius: 99,
              }}
            >
              Score de aderência
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 34, fontWeight: 800, color: COLORS.white, lineHeight: 1.15 }}>
              Quanto o jogo seguiu a estratégia
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 24, fontWeight: 500, color: COLORS.muted }}>
              Proporção equilibrada entre os 4 grupos
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: FALA HONESTA NO PALCO PRETO (Fala 5)
 * "Sorteio é sorteio... A diferença é que você para de jogar no impulso e passa a jogar com critério."
 * ============================================================================ */
export const Scene5HonestStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const criterioFrame = SCENE_17_12_TIMINGS.s5CriterioFrame;
  const trevinIn = spring({ frame, fps, config: { damping: 18, stiffness: 100 } });
  const flipIn = spring({
    frame: Math.max(0, frame - criterioFrame),
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.26} greenOpacity={0.28} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 72px 230px",
          gap: 34,
        }}
      >
        <TopTag label="Transparência" accent={COLORS.blue} centered />

        {frame < criterioFrame ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: trevinIn,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 76,
                fontWeight: 800,
                lineHeight: 1.05,
                textAlign: "center",
                color: COLORS.white,
                letterSpacing: "-0.03em",
              }}
            >
              Sorteio é <span style={{ color: COLORS.blue }}>sorteio</span>
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 500,
                textAlign: "center",
                color: COLORS.muted,
              }}
            >
              Nenhuma dezena tem mais chance que outra.
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              opacity: flipIn,
              scale: `${interpolate(flipIn, [0, 1], [0.88, 1])}`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 52,
                fontWeight: 700,
                color: "rgba(164, 181, 174, 0.55)",
                textDecoration: "line-through",
                textDecorationColor: GROUP_COLORS.quente,
                textDecorationThickness: 4,
              }}
            >
              Jogar no impulso
            </div>
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 80,
                fontWeight: 800,
                lineHeight: 1.04,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: COLORS.green,
                textShadow: "0 0 38px rgba(109, 222, 0, 0.45)",
              }}
            >
              Jogar com critério
            </div>
          </div>
        )}

        <AnimatedTrevin
          width={445}
          envelope={REEL_17_12_ENVELOPE}
          sceneStartFrame={SCENE_17_12_TIMINGS.s5Start}
          mood={frame >= criterioFrame ? "happy" : "explaining"}
          showAura
          entranceScale={interpolate(trevinIn, [0, 1], [0.88, 1])}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6: CTA FINAL (Fala 6)
 * "Testa a Tendência Histórica. Link na bio."
 * ============================================================================ */
export const Scene6CTA1712: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trevinIn = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const logoIn = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 110 } });
  const pillIn = spring({ frame: Math.max(0, frame - 18), fps, config: { damping: 16, stiffness: 120 } });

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
          gap: 30,
        }}
      >
        <div style={{ opacity: trevinIn }}>
          <AnimatedTrevin
            width={410}
            envelope={REEL_17_12_ENVELOPE}
            sceneStartFrame={SCENE_17_12_TIMINGS.s6Start}
            mood="happy"
            showAura
            entranceScale={interpolate(trevinIn, [0, 1], [0.85, 1])}
          />
        </div>

        <Img
          src={staticFile("logo-brand.png")}
          style={{
            width: 350,
            height: "auto",
            mixBlendMode: "lighten",
            opacity: logoIn,
            scale: `${interpolate(logoIn, [0, 1], [0.88, 1])}`,
          }}
        />

        <div
          style={{
            padding: "22px 46px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
            boxShadow: "0 14px 44px rgba(109, 222, 0, 0.38)",
            opacity: pillIn,
            scale: `${interpolate(pillIn, [0, 1], [0.85, 1])}`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 800,
              color: "#050505",
              letterSpacing: "-0.01em",
            }}
          >
            Testa a Tendência Histórica • Link na bio
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
