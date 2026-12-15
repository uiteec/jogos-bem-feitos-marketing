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
import { AnimatedTrevin } from "../../components/AnimatedTrevin";
import { COLORS, FONT_MONO, FONT_SANS, REELS_SAFE_ZONE } from "../../theme";
import { REEL_14_12_ENVELOPE } from "./audioEnvelope";
import { SCENE_14_12_TIMINGS } from "./timings";

// Realistic 15-number Lotofácil previous draw (continuous with Reel1712 visual universe)
export const PREV_DRAW_NUMS = [
  1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 20, 21, 22, 24,
] as const;
const PREV_DRAW_SET = new Set<number>(PREV_DRAW_NUMS);

// 9 numbers reused from previous draw (right in the middle of the 7 to 11 range)
export const REPEATED_NUMS = [2, 4, 8, 10, 14, 17, 19, 21, 24] as const;
const REPEATED_SET = new Set<number>(REPEATED_NUMS);

// 6 new numbers completing the 15-number game (3 numbers per row across all 5 bands!)
export const NEW_NUMS = [3, 7, 11, 13, 16, 25] as const;
const NEW_SET = new Set<number>(NEW_NUMS);

// Final sorted 15-number generated game: 9 repeated + 6 new | sum = 194 (band 170..220) | 7 even / 8 odd
export const GENERATED_GAME = [
  2, 3, 4, 7, 8, 10, 11, 13, 14, 16, 17, 19, 21, 24, 25,
] as const;

const ROW_COVERAGE = [
  { band: "01-05", nums: "02 · 03 · 04", count: 3 },
  { band: "06-10", nums: "07 · 08 · 10", count: 3 },
  { band: "11-15", nums: "11 · 13 · 14", count: 3 },
  { band: "16-20", nums: "16 · 17 · 19", count: 3 },
  { band: "21-25", nums: "21 · 24 · 25", count: 3 },
] as const;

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

const TopTag: React.FC<{
  label: string;
  accent?: string;
  centered?: boolean;
}> = ({ label, accent = COLORS.green, centered = false }) => (
  <div
    style={{
      alignSelf: centered ? "center" : "flex-start",
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 22px",
      borderRadius: 999,
      background: "rgba(13, 23, 19, 0.9)",
      border: `1.5px solid ${accent}55`,
      boxShadow: `0 0 24px ${accent}22`,
    }}
  >
    <div
      style={{
        width: 10,
        height: 10,
        borderRadius: "50%",
        background: accent,
        boxShadow: `0 0 12px ${accent}`,
      }}
    />
    <span
      style={{
        fontFamily: FONT_SANS,
        fontSize: 23,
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
 * "Por que repetir dezenas do concurso anterior não é chute."
 * Strictly inside REELS_SAFE_ZONE (X: 140..940, Y: 250..1220)
 * ============================================================================ */
export const Scene1Hook1412: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const naoChuteFrame = SCENE_14_12_TIMINGS.s1NaoChuteFrame;

  const bgScale = interpolate(frame, [0, 110], [1.02, 1.09], {
    extrapolateRight: "clamp",
  });

  const trevinEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const trevinScale = interpolate(trevinEnter, [0, 1], [0.86, 1]);
  const trevinY = interpolate(trevinEnter, [0, 1], [80, 0]);

  const titleIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const punchIn = spring({
    frame: Math.max(0, frame - naoChuteFrame),
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  const previewNums = ["02", "04", "08", "14", "19", "24"];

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
          filter: "brightness(0.72) contrast(1.06)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.84) 0%, rgba(5,5,5,0.28) 38%, rgba(5,5,5,0.38) 68%, rgba(5,5,5,0.92) 100%)",
        }}
      />

      {/* BAND 1 (Y: 250..530): Tag + Headline strictly inside X: 140..940 */}
      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <TopTag label="Repetição Equilibrada" accent={COLORS.green} centered />

        {frame < naoChuteFrame ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity: titleIn,
              scale: `${interpolate(titleIn, [0, 1], [0.92, 1])}`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 56,
                fontWeight: 800,
                lineHeight: 1.06,
                textAlign: "center",
                letterSpacing: "-0.025em",
                color: COLORS.white,
                textShadow: "0 10px 30px rgba(0,0,0,0.85)",
              }}
            >
              Repetir dezenas do{" "}
              <span style={{ color: COLORS.blue }}>último concurso</span>?
            </div>

            {/* Subtle animated strip of reused numbers */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                borderRadius: 20,
                background: "rgba(13, 23, 19, 0.84)",
                border: `1.5px solid ${COLORS.borderCyan}`,
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
              }}
            >
              {previewNums.map((n, idx) => {
                const pop = spring({
                  frame: Math.max(0, frame - 8 - idx * 5),
                  fps,
                  config: { damping: 15, stiffness: 165 },
                });
                const isGreen = idx % 2 === 1;
                const col = isGreen ? COLORS.green : COLORS.blue;
                return (
                  <div
                    key={n}
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      background: `${col}26`,
                      border: `2px solid ${col}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 26,
                      fontWeight: 700,
                      color: COLORS.white,
                      opacity: pop,
                      scale: `${interpolate(pop, [0, 1], [0.72, 1])}`,
                    }}
                  >
                    {n}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: punchIn,
              scale: `${interpolate(punchIn, [0, 1], [0.84, 1])}`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.02,
                textAlign: "center",
                letterSpacing: "-0.03em",
                color: COLORS.green,
                textShadow: "0 0 38px rgba(109, 222, 0, 0.55)",
              }}
            >
              NÃO É CHUTE
            </div>
            <div
              style={{
                padding: "10px 26px",
                borderRadius: 999,
                background: "rgba(13, 23, 19, 0.9)",
                border: `2px solid ${COLORS.green}88`,
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              É lógica de fechamento real
            </div>
          </div>
        )}
      </div>

      {/* BAND 2 (Y: 615..1260): Articulated Trevin grounded on desk, cleanly above Band 3 captions */}
      <div
        style={{
          position: "absolute",
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          top: 615,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <AnimatedTrevin
          width={440}
          envelope={REEL_14_12_ENVELOPE}
          sceneStartFrame={SCENE_14_12_TIMINGS.s1Start}
          mood={frame >= naoChuteFrame ? "alert" : "explaining"}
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
 * SCENE 2: TÉCNICA DE FECHAMENTO REAL (Fala 2)
 * "A Repetição Equilibrada reproduz uma técnica de fechamento real."
 * Shows Lotofácil 5x5 grid highlighting 15 from last draw -> 9 reused (7 to 11 band) + 6 new
 * ============================================================================ */
export const Scene2Fechamento1412: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fechamentoFrame = SCENE_14_12_TIMINGS.s2FechamentoFrame;
  const reuseStart = 20;

  const badgeIn = spring({
    frame: Math.max(0, frame - fechamentoFrame),
    fps,
    config: { damping: 15, stiffness: 150 },
  });

  // Animated count of reused numbers lighting up from 0 -> 9
  const litReusedCount = REPEATED_NUMS.reduce((acc, _, idx) => {
    return acc + (frame >= reuseStart + idx * 4 ? 1 : 0);
  }, 0);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.22} greenOpacity={0.24} />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {/* BAND 1: Header + mini Trevin */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Lotofácil • 25 Dezenas" accent={COLORS.blue} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.06,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              Técnica de{" "}
              <span style={{ color: COLORS.green }}>fechamento real</span>
            </div>
          </div>
          <AnimatedTrevin
            width={124}
            envelope={REEL_14_12_ENVELOPE}
            sceneStartFrame={SCENE_14_12_TIMINGS.s2Start}
            mood={frame >= fechamentoFrame ? "happy" : "explaining"}
            showAura={false}
          />
        </div>

        {/* BAND 2: 5x5 Lotofácil Grid showing previous draw -> reused (green) + new (cyan) */}
        <div
          style={{
            background: COLORS.uiBg,
            border: "2px solid rgba(109, 222, 0, 0.28)",
            borderRadius: 28,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
          }}
        >
          {/* Legend header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONT_SANS,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ color: COLORS.green }}>
                ● Reaproveitadas ({litReusedCount})
              </span>
              <span style={{ color: COLORS.blue }}>
                ● {frame >= fechamentoFrame ? "Novas (6)" : "Último concurso"}
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                color: COLORS.muted,
              }}
            >
              7 a 11 repetidas
            </span>
          </div>

          {/* 5x5 Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 10,
            }}
          >
            {Array.from({ length: 25 }, (_, i) => i + 1).map((num) => {
              const isPrev = PREV_DRAW_SET.has(num);
              const repIdx = REPEATED_NUMS.indexOf(
                num as (typeof REPEATED_NUMS)[number],
              );
              const isRepeated = repIdx !== -1;
              const isNew = NEW_SET.has(num);

              const repStartFrame = reuseStart + Math.max(0, repIdx) * 4;
              const isRepLit = isRepeated && frame >= repStartFrame;
              const isNewLit = isNew && frame >= fechamentoFrame;

              const pop = isRepLit
                ? spring({
                    frame: Math.max(0, frame - repStartFrame),
                    fps,
                    config: { damping: 14, stiffness: 180 },
                  })
                : isNewLit
                  ? spring({
                      frame: Math.max(0, frame - fechamentoFrame),
                      fps,
                      config: { damping: 15, stiffness: 160 },
                    })
                  : 0;

              let bg = "rgba(255,255,255,0.04)";
              let border = "1.5px solid rgba(255,255,255,0.10)";
              let textColor: string = "rgba(255,255,255,0.34)";
              let shadow = "none";

              if (isRepLit) {
                bg = "rgba(109, 222, 0, 0.28)";
                border = `2.5px solid ${COLORS.green}`;
                textColor = COLORS.white;
                shadow = "0 0 18px rgba(109, 222, 0, 0.45)";
              } else if (isNewLit) {
                bg = "rgba(0, 157, 255, 0.24)";
                border = `2.5px solid ${COLORS.blue}`;
                textColor = COLORS.white;
                shadow = "0 0 16px rgba(0, 157, 255, 0.35)";
              } else if (isPrev) {
                const dimAfterSplit = frame >= fechamentoFrame;
                bg = dimAfterSplit
                  ? "rgba(0, 157, 255, 0.08)"
                  : "rgba(0, 157, 255, 0.22)";
                border = dimAfterSplit
                  ? "1.5px solid rgba(0, 157, 255, 0.28)"
                  : `2px solid ${COLORS.blue}`;
                textColor = dimAfterSplit
                  ? "rgba(255,255,255,0.42)"
                  : COLORS.white;
              }

              return (
                <div
                  key={num}
                  style={{
                    height: 94,
                    borderRadius: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 36,
                    fontWeight: 700,
                    background: bg,
                    border,
                    color: textColor,
                    boxShadow: shadow,
                    scale: `${isRepLit || isNewLit ? interpolate(pop, [0, 0.5, 1], [0.85, 1.07, 1]) : 1}`,
                  }}
                >
                  {String(num).padStart(2, "0")}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary Strip (fits cleanly above Y: 1220) */}
        <div style={{ display: "flex", gap: 14 }}>
          <div
            style={{
              flex: 1.25,
              background: "rgba(109, 222, 0, 0.14)",
              border: `2px solid ${COLORS.green}`,
              borderRadius: 22,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 10px 30px rgba(109, 222, 0, 0.16)",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 28,
                  fontWeight: 800,
                  color: COLORS.white,
                }}
              >
                9 repetidas
              </span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 21,
                  fontWeight: 600,
                  color: COLORS.green,
                }}
              >
                Faixa ideal: 7 a 11 do anterior
              </span>
            </div>
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.green,
              }}
            >
              60%
            </div>
          </div>

          <div
            style={{
              flex: 0.75,
              background:
                frame >= fechamentoFrame
                  ? "rgba(0, 157, 255, 0.16)"
                  : "rgba(18, 32, 27, 0.65)",
              border: `2px solid ${frame >= fechamentoFrame ? COLORS.blue : "rgba(255,255,255,0.12)"}`,
              borderRadius: 22,
              padding: "16px 20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 2,
              opacity: frame >= fechamentoFrame ? badgeIn : 0.45,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.white,
              }}
            >
              + 6 novas
            </span>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 500,
                color: COLORS.muted,
              }}
            >
              Fecham as 15
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3: COBERTURA DE DEZENAS E SOMA ESTATÍSTICA (Fala 3)
 * "Eu reaproveito parte das dezenas do último concurso, com cobertura e soma
 *  dentro de faixas testadas estatisticamente."
 * ============================================================================ */
export const Scene3CoberturaSoma1412: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coberturaFrame = SCENE_14_12_TIMINGS.s3CoberturaFrame;
  const somaFrame = SCENE_14_12_TIMINGS.s3SomaFrame;

  const showCobertura = frame >= coberturaFrame;
  const showSoma = frame >= somaFrame;

  const cobCardIn = spring({
    frame: Math.max(0, frame - coberturaFrame),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const somaCardIn = spring({
    frame: Math.max(0, frame - somaFrame),
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const sumAnim = interpolate(frame, [somaFrame, somaFrame + 36], [120, 194], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const sumDisplay = Math.round(sumAnim);

  // Range 120..270 (span = 150). Tested band 170..220 => 33.3%..66.7%. Value 194 => 49.3%
  const markerPct = interpolate(sumAnim, [120, 270], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.22} greenOpacity={0.28} />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* BAND 1: Header + mini Trevin */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Gerador • Repetição Equilibrada" accent={COLORS.green} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 46,
                fontWeight: 800,
                lineHeight: 1.06,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              Cobertura e <span style={{ color: COLORS.green }}>soma testada</span>
            </div>
          </div>
          <AnimatedTrevin
            width={122}
            envelope={REEL_14_12_ENVELOPE}
            sceneStartFrame={SCENE_14_12_TIMINGS.s3Start}
            mood={showSoma ? "happy" : "explaining"}
            showAura={false}
          />
        </div>

        {/* CARD 1: Generated 15-number Game (9 reused green + 6 new blue) */}
        <div
          style={{
            background: COLORS.uiBg,
            border: `2px solid ${COLORS.green}55`,
            borderRadius: 26,
            padding: "18px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            boxShadow: "0 18px 46px rgba(0,0,0,0.65)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 25,
                fontWeight: 800,
                color: COLORS.white,
              }}
            >
              Jogo Gerado #01
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.green,
              }}
            >
              9 repetidas • 6 novas
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 8,
            }}
          >
            {GENERATED_GAME.map((num, idx) => {
              const isRep = REPEATED_SET.has(num);
              const col = isRep ? COLORS.green : COLORS.blue;
              const pop = spring({
                frame: Math.max(0, frame - idx * 2),
                fps,
                config: { damping: 16, stiffness: 170 },
              });
              return (
                <div
                  key={num}
                  style={{
                    height: 62,
                    borderRadius: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_MONO,
                    fontSize: 30,
                    fontWeight: 700,
                    background: `${col}2a`,
                    border: `2px solid ${col}`,
                    color: COLORS.white,
                    opacity: pop,
                    scale: `${interpolate(pop, [0, 1], [0.75, 1])}`,
                  }}
                >
                  {String(num).padStart(2, "0")}
                </div>
              );
            })}
          </div>
        </div>

        {/* CARD 2: Cobertura de Dezenas (lights up on "cobertura") */}
        <div
          style={{
            background: COLORS.cardBg,
            border: `2px solid ${showCobertura ? COLORS.blue : "rgba(255,255,255,0.10)"}`,
            borderRadius: 26,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: showCobertura ? cobCardIn : 0.3,
            scale: `${showCobertura ? interpolate(cobCardIn, [0, 1], [0.94, 1]) : 0.97}`,
            boxShadow: showCobertura
              ? "0 14px 40px rgba(0, 157, 255, 0.20)"
              : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#050505",
                  background: COLORS.blue,
                  padding: "4px 14px",
                  borderRadius: 99,
                }}
              >
                Cobertura
              </span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                5 faixas equilibradas
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.muted,
              }}
            >
              7P • 8I
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 10,
            }}
          >
            {ROW_COVERAGE.map((row, idx) => {
              const barGrow = interpolate(
                frame,
                [coberturaFrame + idx * 3, coberturaFrame + 16 + idx * 3],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                },
              );
              return (
                <div
                  key={row.band}
                  style={{
                    background: "rgba(5, 8, 7, 0.55)",
                    border: "1.5px solid rgba(0, 157, 255, 0.28)",
                    borderRadius: 14,
                    padding: "10px 8px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.muted,
                    }}
                  >
                    {row.band}
                  </span>
                  <div
                    style={{
                      width: "100%",
                      height: 10,
                      borderRadius: 99,
                      background: "rgba(255,255,255,0.10)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${barGrow * 100}%`,
                        height: "100%",
                        borderRadius: 99,
                        background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    {row.count} dez
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CARD 3: Soma dentro de Faixa Testada (lights up on "soma") */}
        <div
          style={{
            background: COLORS.cardBg,
            border: `2px solid ${showSoma ? COLORS.green : "rgba(255,255,255,0.10)"}`,
            borderRadius: 26,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: showSoma ? somaCardIn : 0.3,
            scale: `${showSoma ? interpolate(somaCardIn, [0, 1], [0.94, 1]) : 0.97}`,
            boxShadow: showSoma
              ? "0 16px 44px rgba(109, 222, 0, 0.22)"
              : "none",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#050505",
                  background: COLORS.green,
                  padding: "4px 14px",
                  borderRadius: 99,
                }}
              >
                Soma
              </span>
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Faixa testada: 170 a 220
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 38,
                fontWeight: 700,
                color: COLORS.green,
                lineHeight: 1,
                textShadow: "0 0 20px rgba(109, 222, 0, 0.45)",
              }}
            >
              {sumDisplay}
            </span>
          </div>

          {/* Horizontal statistical range bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                position: "relative",
                height: 22,
                borderRadius: 99,
                background: "rgba(255,255,255,0.08)",
                overflow: "visible",
              }}
            >
              {/* Tested green zone: 170..220 inside 120..270 => left 33.3%, width 33.4% */}
              <div
                style={{
                  position: "absolute",
                  left: "33.3%",
                  width: "33.4%",
                  top: 0,
                  bottom: 0,
                  borderRadius: 99,
                  background: "rgba(109, 222, 0, 0.32)",
                  border: `2px solid ${COLORS.green}`,
                }}
              />
              {/* Animated marker */}
              <div
                style={{
                  position: "absolute",
                  left: `${markerPct}%`,
                  top: "50%",
                  width: 30,
                  height: 30,
                  marginLeft: -15,
                  marginTop: -15,
                  borderRadius: "50%",
                  background: COLORS.green,
                  border: "4px solid #050505",
                  boxShadow: "0 0 20px rgba(109, 222, 0, 0.9)",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_MONO,
                fontSize: 19,
                fontWeight: 700,
                color: COLORS.muted,
              }}
            >
              <span>120</span>
              <span style={{ color: COLORS.green }}>170</span>
              <span style={{ color: COLORS.white }}>ideal</span>
              <span style={{ color: COLORS.green }}>220</span>
              <span>270</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4: VIRADA DE CONVERSÃO — LOTE EM SEGUNDOS + PREENCHIMENTO NA CAIXA (Fala 4)
 * "Montar 10 ou 20 jogos assim na mão dá trabalho e sempre escapa erro.
 *  Aqui eu gero o lote pronto em segundos e ainda te ajudo a preencher direto na Caixa."
 * Strictly inside REELS_SAFE_ZONE (X: 140..940, Y: 250..1220)
 * ============================================================================ */
const SAMPLE_BATCH_ROWS = [
  { id: "Jogo #01", meta: "9 rep • Soma 194", score: "96%" },
  { id: "Jogo #02", meta: "8 rep • Soma 198", score: "94%" },
  { id: "Jogo #03", meta: "10 rep • Soma 189", score: "93%" },
] as const;

export const Scene4BatchCaixa1412: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const solucaoFrame = SCENE_14_12_TIMINGS.s4SolucaoFrame;
  const caixaFrame = SCENE_14_12_TIMINGS.s4CaixaFrame;
  const isSolucao = frame >= solucaoFrame;
  const showCaixa = frame >= caixaFrame;

  const painIn = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 120 },
  });

  const solIn = spring({
    frame: Math.max(0, frame - solucaoFrame),
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  const caixaIn = spring({
    frame: Math.max(0, frame - caixaFrame),
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  const batchCount = Math.round(
    interpolate(frame, [solucaoFrame, solucaoFrame + 28], [1, 20], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );

  const caixaFillPct = interpolate(frame, [caixaFrame, caixaFrame + 32], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const painItems = [
    "35+ min conferindo dezena por dezena",
    "Risco de repetir jogo ou digitar errado",
    "Digitar volante por volante na Caixa",
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow
        blueOpacity={isSolucao ? 0.24 : 0.16}
        greenOpacity={isSolucao ? 0.30 : 0.12}
      />

      {!isSolucao ? (
        <div
          style={{
            position: "absolute",
            top: REELS_SAFE_ZONE.bands.headlineTop,
            left: REELS_SAFE_ZONE.left,
            right: REELS_SAFE_ZONE.right,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            opacity: painIn,
          }}
        >
          <TopTag label="Sem trabalho braçal" accent={COLORS.warn} centered />

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.06,
              textAlign: "center",
              letterSpacing: "-0.025em",
              color: COLORS.white,
            }}
          >
            Montar 20 jogos{" "}
            <span style={{ color: COLORS.warn }}>na mão?</span>
          </div>

          {/* Manual pain card */}
          <div
            style={{
              width: "100%",
              background: "rgba(24, 18, 16, 0.9)",
              border: `2px solid ${COLORS.warn}66`,
              borderRadius: 26,
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              boxShadow: "0 18px 46px rgba(0, 0, 0, 0.65)",
            }}
          >
            {painItems.map((item, idx) => {
              const rowIn = spring({
                frame: Math.max(0, frame - 8 - idx * 14),
                fps,
                config: { damping: 16, stiffness: 150 },
              });
              return (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    opacity: rowIn,
                    translate: `0px ${interpolate(rowIn, [0, 1], [14, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 10,
                      background: COLORS.dangerSoft,
                      border: `1.5px solid ${COLORS.danger}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: COLORS.danger,
                      flexShrink: 0,
                    }}
                  >
                    X
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 27,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    {item}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 6 }}>
            <AnimatedTrevin
              width={325}
              envelope={REEL_14_12_ENVELOPE}
              sceneStartFrame={SCENE_14_12_TIMINGS.s4Start}
              mood="alert"
              showAura
              entranceScale={interpolate(painIn, [0, 1], [0.88, 1])}
            />
          </div>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: REELS_SAFE_ZONE.bands.headlineTop,
            left: REELS_SAFE_ZONE.left,
            right: REELS_SAFE_ZONE.right,
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: solIn,
          }}
        >
          {/* Header + mini Trevin */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <TopTag label="Trevin • Lote + Caixa" accent={COLORS.green} />
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 48,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  color: COLORS.white,
                  letterSpacing: "-0.025em",
                }}
              >
                Lote pronto em{" "}
                <span style={{ color: COLORS.green }}>segundos</span>
              </div>
            </div>
            <AnimatedTrevin
              width={122}
              envelope={REEL_14_12_ENVELOPE}
              sceneStartFrame={SCENE_14_12_TIMINGS.s4Start}
              mood="happy"
              showAura={false}
            />
          </div>

          {/* Card 1: Lote de 20 jogos equilibrados */}
          <div
            style={{
              background: COLORS.uiBg,
              border: `2px solid ${COLORS.green}66`,
              borderRadius: 26,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              boxShadow: "0 20px 52px rgba(109, 222, 0, 0.16)",
              scale: `${interpolate(solIn, [0, 1], [0.94, 1])}`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 25,
                  fontWeight: 800,
                  color: COLORS.white,
                }}
              >
                Lote Repetição Equilibrada
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 21,
                  fontWeight: 700,
                  color: "#050505",
                  background: COLORS.green,
                  padding: "4px 14px",
                  borderRadius: 99,
                }}
              >
                {batchCount} jogos • 1,4s
              </span>
            </div>

            {SAMPLE_BATCH_ROWS.map((row, idx) => {
              const rowPop = spring({
                frame: Math.max(0, frame - solucaoFrame - 4 - idx * 5),
                fps,
                config: { damping: 15, stiffness: 165 },
              });
              return (
                <div
                  key={row.id}
                  style={{
                    background: "rgba(5, 8, 7, 0.55)",
                    border: "1.5px solid rgba(109, 222, 0, 0.25)",
                    borderRadius: 16,
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    opacity: rowPop,
                    translate: `0px ${interpolate(rowPop, [0, 1], [10, 0])}px`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: 22,
                        fontWeight: 700,
                        color: COLORS.white,
                      }}
                    >
                      {row.id}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_SANS,
                        fontSize: 21,
                        fontWeight: 600,
                        color: COLORS.muted,
                      }}
                    >
                      {row.meta}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: COLORS.green,
                    }}
                  >
                    {row.score}
                  </span>
                </div>
              );
            })}

            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 20,
                fontWeight: 600,
                color: COLORS.muted,
                textAlign: "center",
                paddingTop: 2,
              }}
            >
              + 17 jogos equilibrados e sem duplicidade
            </div>
          </div>

          {/* Card 2: Extensão Chrome na Caixa (lights up on "preencher") */}
          <div
            style={{
              background: COLORS.cardBg,
              border: `2px solid ${showCaixa ? COLORS.blue : "rgba(255,255,255,0.10)"}`,
              borderRadius: 26,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: showCaixa ? caixaIn : 0.32,
              scale: `${showCaixa ? interpolate(caixaIn, [0, 1], [0.94, 1]) : 0.97}`,
              boxShadow: showCaixa
                ? "0 18px 46px rgba(0, 157, 255, 0.24)"
                : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#050505",
                    background: COLORS.blue,
                    padding: "4px 14px",
                    borderRadius: 99,
                  }}
                >
                  Extensão Chrome
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 24,
                    fontWeight: 800,
                    color: COLORS.white,
                  }}
                >
                  Direto na Caixa
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.green,
                }}
              >
                {Math.round((caixaFillPct / 100) * 20)}/20
              </span>
            </div>

            {/* Clean split visualization: 76% Loterias CAIXA + 24% Painel Trevin */}
            <div
              style={{
                display: "flex",
                gap: 8,
                height: 54,
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  flex: 0.76,
                  background: "rgba(0, 157, 255, 0.16)",
                  border: `1.5px solid ${COLORS.blue}66`,
                  borderRadius: 12,
                  padding: "0 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 21,
                    fontWeight: 700,
                    color: COLORS.white,
                  }}
                >
                  Portal Loterias CAIXA
                </span>
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 19,
                    fontWeight: 700,
                    color: COLORS.blue,
                  }}
                >
                  {caixaFillPct >= 99 ? "Pronto ✓" : "Preenchendo..."}
                </span>
              </div>
              <div
                style={{
                  flex: 0.24,
                  background: "rgba(109, 222, 0, 0.18)",
                  border: `1.5px solid ${COLORS.green}`,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_SANS,
                  fontSize: 19,
                  fontWeight: 800,
                  color: COLORS.green,
                }}
              >
                Trevin
              </div>
            </div>

            {/* Progress bar */}
            <div
              style={{
                height: 12,
                borderRadius: 99,
                background: "rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${caixaFillPct}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
                }}
              />
            </div>

            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 21,
                fontWeight: 600,
                color: COLORS.muted,
              }}
            >
              Preenchimento assistido • você só confere e confirma
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5: CTA FINAL NO PALCO PRETO (Fala 5)
 * "Cria sua conta grátis e testa agora. Link na bio."
 * Strictly inside REELS_SAFE_ZONE (X: 140..940, Y: 250..1220)
 * ============================================================================ */
export const Scene5CTA1412: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trevinIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const logoIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 115 },
  });
  const pillIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 15, stiffness: 125 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.28} greenOpacity={0.30} />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop + 32,
          bottom: REELS_SAFE_ZONE.height - REELS_SAFE_ZONE.bands.centerMaxBottom - 20,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <div style={{ opacity: trevinIn }}>
          <AnimatedTrevin
            width={330}
            envelope={REEL_14_12_ENVELOPE}
            sceneStartFrame={SCENE_14_12_TIMINGS.s5Start}
            mood="happy"
            showAura
            entranceScale={interpolate(trevinIn, [0, 1], [0.85, 1])}
          />
        </div>

        <Img
          src={staticFile("logo-brand.png")}
          style={{
            width: 300,
            height: "auto",
            mixBlendMode: "lighten",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            opacity: logoIn,
            scale: `${interpolate(logoIn, [0, 1], [0.88, 1])}`,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: pillIn,
            scale: `${interpolate(pillIn, [0, 1], [0.85, 1])}`,
          }}
        >
          <div
            style={{
              padding: "20px 44px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
              boxShadow: "0 14px 44px rgba(109, 222, 0, 0.42)",
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 34,
                fontWeight: 800,
                color: "#050505",
                letterSpacing: "-0.01em",
                whiteSpace: "nowrap",
              }}
            >
              Cria sua conta grátis • Link na bio
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 23,
              fontWeight: 600,
              color: COLORS.muted,
            }}
          >
            10 gerações/dia grátis • Testa a Repetição Equilibrada
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
