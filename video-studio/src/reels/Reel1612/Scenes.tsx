import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimatedTrevin } from "../../components/AnimatedTrevin";
import { COLORS, FONT_MONO, FONT_SANS, REELS_SAFE_ZONE } from "../../theme";
import { REEL_16_12_ENVELOPE } from "./audioEnvelope";
import { SCENE_16_12_TIMINGS } from "./timings";

/* ----------------------------------------------------------------------------
 * Dados de exemplo
 * ------------------------------------------------------------------------- */

type Modalidade = "Lotofácil" | "Mega-Sena" | "Quina";

const MOD_SPEC: Record<Modalidade, { pick: number; max: number }> = {
  "Lotofácil": { pick: 15, max: 25 },
  "Mega-Sena": { pick: 6, max: 60 },
  Quina: { pick: 5, max: 80 },
};

const drawNums = (seed: string, pick: number, max: number): number[] => {
  const pool = Array.from({ length: max }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random(`${seed}-${i}`) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, pick).sort((a, b) => a - b);
};

// 80 jogos salvos, sem nenhuma separação: modalidades misturadas, ordem de cadastro
const LOOSE_GAMES = Array.from({ length: 80 }, (_, i) => {
  const r = random(`mod-${i}`);
  const mod: Modalidade = r < 0.55 ? "Lotofácil" : r < 0.82 ? "Mega-Sena" : "Quina";
  const spec = MOD_SPEC[mod];
  return {
    id: 80 - i,
    mod,
    nums: drawNums(`loose-${i}`, spec.pick, spec.max),
  };
});

const GROUPS = [
  {
    key: "estrategia",
    kind: "Estratégia",
    name: "Repetição Equilibrada",
    meta: "Lotofácil • 12 jogos",
    count: 12,
    accent: COLORS.green,
    nums: drawNums("g-rep", 15, 25),
  },
  {
    key: "concurso",
    kind: "Concurso",
    name: "Mega da Virada",
    meta: "Mega-Sena • 8 jogos",
    count: 8,
    accent: COLORS.blue,
    nums: drawNums("g-virada", 6, 60),
  },
  {
    key: "bolao",
    kind: "Bolão",
    name: "Bolão da firma",
    meta: "Lotofácil • 20 jogos",
    count: 20,
    accent: COLORS.warn,
    nums: drawNums("g-bolao", 15, 25),
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

/* ----------------------------------------------------------------------------
 * Peças visuais compartilhadas
 * ------------------------------------------------------------------------- */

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

const NumChips: React.FC<{
  nums: readonly number[];
  max: number;
  size: number;
  color: string;
  dim?: boolean;
}> = ({ nums, max, size, color, dim = false }) => {
  const shown = nums.slice(0, max);
  const rest = nums.length - shown.length;
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {shown.map((n) => (
        <div
          key={n}
          style={{
            width: size,
            height: size,
            borderRadius: size * 0.3,
            background: dim ? "rgba(255,255,255,0.06)" : `${color}26`,
            border: `1.5px solid ${dim ? "rgba(255,255,255,0.18)" : color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_MONO,
            fontSize: size * 0.46,
            fontWeight: 700,
            color: dim ? "rgba(255,255,255,0.7)" : COLORS.white,
          }}
        >
          {pad(n)}
        </div>
      ))}
      {rest > 0 ? (
        <span
          style={{
            fontFamily: FONT_MONO,
            fontSize: size * 0.44,
            fontWeight: 700,
            color: COLORS.muted,
          }}
        >
          +{rest}
        </span>
      ) : null}
    </div>
  );
};

/* ============================================================================
 * CENA 1: LISTA SOLTA (Fala 1)
 * "80 jogos salvos não é organização. É bagunça com nome bonito."
 * Lista longa rolando, modalidades misturadas, nenhum grupo.
 * ============================================================================ */
export const Scene1ListaSolta1612: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const baguncaFrame = SCENE_16_12_TIMINGS.s1BaguncaFrame;
  const isBagunca = frame >= baguncaFrame;

  const headIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const punchIn = spring({
    frame: Math.max(0, frame - baguncaFrame),
    fps,
    config: { damping: 13, stiffness: 160 },
  });

  const counter = Math.round(
    interpolate(frame, [2, 30], [0, 80], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );

  const ROW_H = 92;
  const ROW_GAP = 10;
  // Rolagem que acelera: o polegar não acha o fim da lista
  const scroll = interpolate(frame, [0, 150], [0, 30 * (ROW_H + ROW_GAP)], {
    extrapolateRight: "extend",
    easing: Easing.bezier(0.45, 0, 0.8, 0.6),
  });

  // Tremidinha curta no momento do "bagunça"
  const shake = isBagunca
    ? Math.sin((frame - baguncaFrame) * 1.9) *
      interpolate(frame - baguncaFrame, [0, 14], [9, 0], {
        extrapolateRight: "clamp",
      })
    : 0;

  const PANEL_TOP = 560;
  const PANEL_BOTTOM = REELS_SAFE_ZONE.bands.centerMaxBottom;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.2} greenOpacity={isBagunca ? 0.08 : 0.18} />

      {/* BAND 1: tag + contador / punch + mini Trevin */}
      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          height: PANEL_TOP - REELS_SAFE_ZONE.bands.headlineTop - 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: headIn,
          }}
        >
          <TopTag
            label="Meus Jogos • sem grupos"
            accent={isBagunca ? COLORS.warn : COLORS.blue}
          />
          {!isBagunca ? (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                color: COLORS.white,
              }}
            >
              <span style={{ fontFamily: FONT_MONO, color: COLORS.blue }}>
                {counter}
              </span>{" "}
              jogos salvos
            </div>
          ) : (
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                color: COLORS.warn,
                textShadow: "0 0 34px rgba(255, 159, 28, 0.45)",
                opacity: punchIn,
                scale: `${interpolate(punchIn, [0, 1], [0.86, 1])}`,
                transformOrigin: "left center",
              }}
            >
              Bagunça com
              <br />
              nome bonito
            </div>
          )}
        </div>
        <AnimatedTrevin
          width={128}
          envelope={REEL_16_12_ENVELOPE}
          sceneStartFrame={SCENE_16_12_TIMINGS.s1Start}
          mood={isBagunca ? "alert" : "explaining"}
          showAura={false}
        />
      </div>

      {/* BAND 2: lista solta rolando dentro de um painel */}
      <div
        style={{
          position: "absolute",
          top: PANEL_TOP,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          height: PANEL_BOTTOM - PANEL_TOP,
          borderRadius: 30,
          background: COLORS.uiBg,
          border: `2px solid ${isBagunca ? `${COLORS.warn}88` : "rgba(0, 157, 255, 0.28)"}`,
          boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
          overflow: "hidden",
          translate: `${shake}px 0px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            top: 18,
            display: "flex",
            flexDirection: "column",
            gap: ROW_GAP,
            translate: `0px ${-scroll}px`,
          }}
        >
          {LOOSE_GAMES.map((g) => {
            const color =
              g.mod === "Lotofácil"
                ? COLORS.green
                : g.mod === "Mega-Sena"
                  ? COLORS.blue
                  : COLORS.warn;
            return (
              <div
                key={g.id}
                style={{
                  height: ROW_H,
                  borderRadius: 18,
                  background: "rgba(5, 8, 7, 0.6)",
                  border: "1.5px solid rgba(255,255,255,0.08)",
                  padding: "0 18px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    width: 112,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: COLORS.white,
                    }}
                  >
                    Jogo {pad(g.id)}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: 17,
                      fontWeight: 600,
                      color: COLORS.muted,
                    }}
                  >
                    {g.mod}
                  </span>
                </div>
                <NumChips nums={g.nums} max={8} size={46} color={color} dim />
              </div>
            );
          })}
        </div>

        {/* Fades de topo e base, como uma tela rolando */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(13,23,19,0.95) 0%, rgba(13,23,19,0) 12%, rgba(13,23,19,0) 82%, rgba(13,23,19,0.98) 100%)",
            pointerEvents: "none",
          }}
        />
        {/* Barra de rolagem fininha */}
        <div
          style={{
            position: "absolute",
            right: 6,
            top: 20 + interpolate(scroll, [0, 80 * (ROW_H + ROW_GAP)], [0, 520], {
              extrapolateRight: "clamp",
            }),
            width: 6,
            height: 60,
            borderRadius: 99,
            background: "rgba(255,255,255,0.35)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * CENA 2: A DOR REAL (Fala 2) • Trevin no Estúdio
 * "Ter muitos jogos não é o problema. Perder tempo procurando o que vai jogar
 *  na hora de apostar, é."
 * ============================================================================ */
const SEARCH_TEXT = "qual era o jogo do bolão?";

export const Scene2Dor1612: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const perderFrame = SCENE_16_12_TIMINGS.s2PerderFrame;
  const isPerder = frame >= perderFrame;

  const bgScale = interpolate(frame, [0, 180], [1.02, 1.1], {
    extrapolateRight: "clamp",
  });

  const trevinEnter = spring({ frame, fps, config: { damping: 18, stiffness: 95 } });
  const titleIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const perderIn = spring({
    frame: Math.max(0, frame - perderFrame),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const typed = Math.floor(
    interpolate(frame, [perderFrame + 4, perderFrame + 40], [0, SEARCH_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const caretOn = Math.floor(frame / 8) % 2 === 0;

  // Relógio que corre mais rápido que a vida real, pra sensação de tempo perdido
  const secs = Math.floor(
    interpolate(frame, [perderFrame, perderFrame + 90], [0, 47], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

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
            "linear-gradient(180deg, rgba(5,5,5,0.86) 0%, rgba(5,5,5,0.3) 40%, rgba(5,5,5,0.38) 68%, rgba(5,5,5,0.92) 100%)",
        }}
      />

      {/* BAND 1: frase da cena */}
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
        {!isPerder ? (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.06,
              textAlign: "center",
              letterSpacing: "-0.025em",
              color: COLORS.white,
              textShadow: "0 10px 30px rgba(0,0,0,0.85)",
              opacity: titleIn,
              scale: `${interpolate(titleIn, [0, 1], [0.92, 1])}`,
            }}
          >
            Ter muitos jogos{" "}
            <span style={{ color: COLORS.green }}>não é o problema</span>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity: perderIn,
              scale: `${interpolate(perderIn, [0, 1], [0.88, 1])}`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.06,
                textAlign: "center",
                letterSpacing: "-0.025em",
                color: COLORS.white,
                textShadow: "0 10px 30px rgba(0,0,0,0.85)",
              }}
            >
              Perder tempo{" "}
              <span style={{ color: COLORS.warn }}>procurando</span> é
            </div>

            {/* Busca que não acha nada */}
            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 22px",
                borderRadius: 22,
                background: "rgba(13, 23, 19, 0.9)",
                border: `2px solid ${COLORS.warn}66`,
                boxShadow: "0 14px 36px rgba(0,0,0,0.6)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    border: `3px solid ${COLORS.muted}`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 19,
                    top: 20,
                    width: 11,
                    height: 3,
                    borderRadius: 2,
                    background: COLORS.muted,
                    rotate: "45deg",
                  }}
                />
              </div>
              <span
                style={{
                  flex: 1,
                  fontFamily: FONT_SANS,
                  fontSize: 28,
                  fontWeight: 600,
                  color: COLORS.white,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                {SEARCH_TEXT.slice(0, typed)}
                <span style={{ opacity: caretOn ? 1 : 0, color: COLORS.blue }}>|</span>
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 26,
                  fontWeight: 700,
                  color: COLORS.warn,
                  flexShrink: 0,
                }}
              >
                00:{pad(secs)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* BAND 2: Trevin no Estúdio */}
      <div
        style={{
          position: "absolute",
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          top: 640,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <AnimatedTrevin
          width={420}
          envelope={REEL_16_12_ENVELOPE}
          sceneStartFrame={SCENE_16_12_TIMINGS.s2Start}
          mood={isPerder ? "alert" : "explaining"}
          showAura
          showShadow
          entranceScale={interpolate(trevinEnter, [0, 1], [0.86, 1])}
          entranceY={interpolate(trevinEnter, [0, 1], [80, 0])}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * CENA 3: MEUS JOGOS EM GRUPOS (Fala 3)
 * "Eu separo seus jogos em grupos do seu jeito: por estratégia, por concurso
 *  ou pelo bolão da firma."
 * ============================================================================ */
const GroupCard: React.FC<{
  group: (typeof GROUPS)[number];
  revealFrame: number;
}> = ({ group, revealFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shown = frame >= revealFrame;
  const pop = spring({
    frame: Math.max(0, frame - revealFrame),
    fps,
    config: { damping: 15, stiffness: 150 },
  });
  const count = Math.round(
    interpolate(frame, [revealFrame, revealFrame + 18], [0, group.count], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  if (!shown) {
    return (
      <div
        style={{
          height: 196,
          borderRadius: 26,
          border: "2px dashed rgba(255,255,255,0.16)",
          background: "rgba(255,255,255,0.02)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_SANS,
          fontSize: 24,
          fontWeight: 600,
          color: "rgba(255,255,255,0.3)",
        }}
      >
        + novo grupo
      </div>
    );
  }

  return (
    <div
      style={{
        height: 196,
        borderRadius: 26,
        background: COLORS.cardBg,
        border: `2px solid ${group.accent}`,
        boxShadow: `0 16px 44px ${group.accent}2e`,
        padding: "18px 22px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: pop,
        scale: `${interpolate(pop, [0, 0.6, 1], [0.9, 1.03, 1])}`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span
            style={{
              alignSelf: "flex-start",
              fontFamily: FONT_SANS,
              fontSize: 19,
              fontWeight: 800,
              color: "#050505",
              background: group.accent,
              padding: "3px 14px",
              borderRadius: 99,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {group.kind}
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 800,
              color: COLORS.white,
              letterSpacing: "-0.02em",
            }}
          >
            {group.name}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: 44,
              fontWeight: 700,
              color: group.accent,
              lineHeight: 1,
            }}
          >
            {count}
          </span>
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 18,
              fontWeight: 600,
              color: COLORS.muted,
            }}
          >
            jogos
          </span>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <NumChips nums={group.nums} max={7} size={44} color={group.accent} />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.muted,
          }}
        >
          {group.meta.split(" • ")[0]}
        </span>
      </div>
    </div>
  );
};

export const Scene3Grupos1612: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = SCENE_16_12_TIMINGS;
  const reveal = [t.s3EstrategiaFrame, t.s3ConcursoFrame, t.s3BolaoFrame];
  const allIn = frame >= t.s3BolaoFrame;

  const headIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.24} greenOpacity={0.26} />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
            opacity: headIn,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Meus Jogos • Grupos" accent={COLORS.green} />
            <div
              style={{
                fontFamily: FONT_SANS,
                fontSize: 50,
                fontWeight: 800,
                lineHeight: 1.06,
                color: COLORS.white,
                letterSpacing: "-0.025em",
              }}
            >
              Grupos do <span style={{ color: COLORS.green }}>seu jeito</span>
            </div>
          </div>
          <AnimatedTrevin
            width={124}
            envelope={REEL_16_12_ENVELOPE}
            sceneStartFrame={t.s3Start}
            mood={allIn ? "happy" : "explaining"}
            showAura={false}
          />
        </div>

        {GROUPS.map((g, idx) => (
          <GroupCard key={g.key} group={g} revealFrame={reveal[idx]} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * CENA 4: ESCOLHE O GRUPO E LEVA PRA CAIXA (Fala 4)
 * "Na hora de apostar, você escolhe o grupo e leva tudo pronto pro site da
 *  Caixa em segundos."
 * ============================================================================ */
export const Scene4EnvioCaixa1612: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = SCENE_16_12_TIMINGS;
  const grupoFrame = t.s4GrupoFrame;
  const caixaFrame = t.s4CaixaFrame;
  const selected = frame >= grupoFrame;
  const showCaixa = frame >= caixaFrame;

  const headIn = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const selIn = spring({
    frame: Math.max(0, frame - grupoFrame),
    fps,
    config: { damping: 13, stiffness: 170 },
  });
  const caixaIn = spring({
    frame: Math.max(0, frame - caixaFrame),
    fps,
    config: { damping: 15, stiffness: 145 },
  });
  const fillPct = interpolate(frame, [caixaFrame + 4, caixaFrame + 34], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const done = fillPct >= 99;
  const BOLAO_COUNT = GROUPS[2].count;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      <AmbientGlow blueOpacity={0.26} greenOpacity={0.26} />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.bands.headlineTop,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
            opacity: headIn,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <TopTag label="Na hora de apostar" accent={COLORS.blue} />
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
              {showCaixa ? (
                <>
                  Pronto em <span style={{ color: COLORS.green }}>segundos</span>
                </>
              ) : (
                <>
                  Escolhe o <span style={{ color: COLORS.green }}>grupo</span>
                </>
              )}
            </div>
          </div>
          <AnimatedTrevin
            width={124}
            envelope={REEL_16_12_ENVELOPE}
            sceneStartFrame={t.s4Start}
            mood={showCaixa ? "happy" : "explaining"}
            showAura={false}
          />
        </div>

        {/* Lista compacta de grupos, com o "Bolão da firma" sendo escolhido */}
        <div
          style={{
            background: COLORS.uiBg,
            border: "2px solid rgba(255,255,255,0.10)",
            borderRadius: 26,
            padding: 18,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            boxShadow: "0 20px 52px rgba(0,0,0,0.6)",
          }}
        >
          {GROUPS.map((g) => {
            const isPick = g.key === "bolao";
            const on = isPick && selected;
            return (
              <div
                key={g.key}
                style={{
                  height: 108,
                  borderRadius: 20,
                  padding: "0 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: on ? `${g.accent}22` : "rgba(5, 8, 7, 0.55)",
                  border: `2px solid ${on ? g.accent : "rgba(255,255,255,0.08)"}`,
                  boxShadow: on ? `0 0 28px ${g.accent}44` : "none",
                  opacity: selected && !isPick ? 0.45 : 1,
                  scale: `${on ? interpolate(selIn, [0, 0.5, 1], [1, 1.04, 1.02]) : 1}`,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    border: `2.5px solid ${on ? g.accent : "rgba(255,255,255,0.3)"}`,
                    background: on ? g.accent : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: FONT_SANS,
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#050505",
                    flexShrink: 0,
                  }}
                >
                  {on ? "✓" : ""}
                </div>
                <span
                  style={{
                    flex: 1,
                    fontFamily: FONT_SANS,
                    fontSize: 32,
                    fontWeight: 800,
                    color: COLORS.white,
                  }}
                >
                  {g.name}
                </span>
                <span
                  style={{
                    fontFamily: FONT_SANS,
                    fontSize: 20,
                    fontWeight: 600,
                    color: COLORS.muted,
                  }}
                >
                  {g.meta}
                </span>
              </div>
            );
          })}
        </div>

        {/* Envio do grupo para o site da Caixa pela extensão */}
        <div
          style={{
            background: COLORS.cardBg,
            border: `2px solid ${showCaixa ? COLORS.blue : "rgba(255,255,255,0.10)"}`,
            borderRadius: 26,
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: showCaixa ? caixaIn : 0.3,
            scale: `${showCaixa ? interpolate(caixaIn, [0, 1], [0.94, 1]) : 0.97}`,
            boxShadow: showCaixa ? "0 18px 46px rgba(0, 157, 255, 0.24)" : "none",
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
                Site da Caixa
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.green,
              }}
            >
              {Math.round((fillPct / 100) * BOLAO_COUNT)}/{BOLAO_COUNT}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 18px",
              borderRadius: 16,
              background: "rgba(0, 157, 255, 0.12)",
              border: `1.5px solid ${COLORS.blue}55`,
            }}
          >
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.white,
              }}
            >
              Bolão da firma → Lotofácil
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 21,
                fontWeight: 700,
                color: done ? COLORS.green : COLORS.blue,
              }}
            >
              {done ? "Pronto ✓" : "Preenchendo..."}
            </span>
          </div>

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
                width: `${fillPct}%`,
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
            Preenchimento assistido • você confere e confirma na Caixa
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * CENA 5: CTA FINAL NO PALCO PRETO (Fala 5)
 * "Cria sua conta grátis e organiza seus jogos. Link na bio."
 * ============================================================================ */
export const Scene5CTA1612: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trevinIn = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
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
      <AmbientGlow blueOpacity={0.28} greenOpacity={0.3} />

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
            envelope={REEL_16_12_ENVELOPE}
            sceneStartFrame={SCENE_16_12_TIMINGS.s5Start}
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
            Grupos de jogos a partir do plano Basic
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
