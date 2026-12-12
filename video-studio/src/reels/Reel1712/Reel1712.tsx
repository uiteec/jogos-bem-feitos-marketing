import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../../theme";
import { CaptionsOverlay1712 } from "./CaptionsOverlay";
import {
  Scene1Hook1712,
  Scene2HeatMap,
  Scene3RealResult,
  Scene4GeneratorScore,
  Scene5HonestStage,
  Scene6CTA1712,
} from "./Scenes";
import { SCENE_17_12_TIMINGS } from "./timings";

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

export const Reel1712: React.FC = () => {
  const t = SCENE_17_12_TIMINGS;
  const T = TRANSITION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Official ElevenLabs Marcus narration + subtle looped tech ambient bed */}
      <Audio src={staticFile("reel-17-12-narration.mp3")} volume={1} />
      <Audio src={staticFile("reel-12-12-bed.mp3")} volume={0.28} loop />

      {/* Subtle UI tick SFX on each of the 4 heat-map groups lighting up in Scene 2 */}
      {t.s2Groups.map((offset, idx) => (
        <Sequence key={idx} from={t.s2Start + offset} durationInFrames={12}>
          <Audio src={staticFile("ui-tick.mp3")} volume={0.35} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01-Hook-Estudio"
          durationInFrames={t.s1End - t.s1Start + T}
        >
          <Scene1Hook1712 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="02-Mapa-de-Calor"
          durationInFrames={t.s2End - t.s2Start + T}
        >
          <Scene2HeatMap />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="03-Resultado-Misturado"
          durationInFrames={t.s3End - t.s3Start + T}
        >
          <Scene3RealResult />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="04-Gerador-e-Score"
          durationInFrames={t.s4End - t.s4Start + T}
        >
          <Scene4GeneratorScore />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="05-Fala-Honesta"
          durationInFrames={t.s5End - t.s5Start + T}
        >
          <Scene5HonestStage />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="06-CTA-Final"
          durationInFrames={t.s6End - t.s6Start}
        >
          <Scene6CTA1712 />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopProgressBar />
      <CaptionsOverlay1712 />
    </AbsoluteFill>
  );
};
