import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../theme";
import { CaptionsOverlay } from "./CaptionsOverlay";
import {
  Scene1Hook,
  Scene2ProblemRandom,
  Scene3TurnAndList,
  Scene4StrategiesSpotlight,
  Scene5Compare,
  Scene6BatchLogic,
  Scene7CTA,
} from "./Scenes";
import { SCENE_TIMINGS } from "./timings";

const TRANSITION_FRAMES = 10;

const TopProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 96,
        left: 72,
        right: 72,
        height: 6,
        borderRadius: 99,
        background: "rgba(255, 255, 255, 0.12)",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          borderRadius: 99,
          background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
        }}
      />
    </div>
  );
};

export const Reel1212: React.FC = () => {
  const t = SCENE_TIMINGS;
  const T = TRANSITION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Synced PT-BR Trevin Narration + Subtle Minimalist Tech Bed */}
      <Audio src={staticFile("reel-12-12-narration.mp3")} volume={1} />
      <Audio src={staticFile("reel-12-12-bed.mp3")} volume={0.30} loop />

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01-Hook-Trevin"
          durationInFrames={t.s1End - t.s1Start + T}
        >
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="02-Problema-Aleatorio"
          durationInFrames={t.s2End - t.s2Start + T}
        >
          <Scene2ProblemRandom />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="03-Virada-5-Estrategias"
          durationInFrames={t.s3End - t.s3Start + T}
        >
          <Scene3TurnAndList />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="04-Spotlight-4-Estrategias"
          durationInFrames={t.s4End - t.s4Start + T}
        >
          <Scene4StrategiesSpotlight />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="05-Comparacao-Lado-a-Lado"
          durationInFrames={t.s5End - t.s5Start + T}
        >
          <Scene5Compare />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="06-Lote-Organizado"
          durationInFrames={t.s6End - t.s6Start + T}
        >
          <Scene6BatchLogic />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="07-CTA-Final"
          durationInFrames={t.s7End - t.s7Start}
        >
          <Scene7CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopProgressBar />
      <CaptionsOverlay />
    </AbsoluteFill>
  );
};
