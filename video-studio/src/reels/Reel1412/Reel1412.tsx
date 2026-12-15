import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import {
  SafeZoneCaptions,
  SafeZoneProgressBar,
} from "../../components/SafeZoneCaptions";
import { COLORS } from "../../theme";
import {
  Scene1Hook1412,
  Scene2Fechamento1412,
  Scene3CoberturaSoma1412,
  Scene4BatchCaixa1412,
  Scene5CTA1412,
} from "./Scenes";
import { REEL_14_12_LINES, SCENE_14_12_TIMINGS } from "./timings";

const TRANSITION_FRAMES = 10;

export const Reel1412: React.FC = () => {
  const t = SCENE_14_12_TIMINGS;
  const T = TRANSITION_FRAMES;

  // Subtle UI ticks synced with visual reveals in Scene 2 and Scene 3
  const tickFrames = [
    t.s2Start + 20,
    t.s2Start + 36,
    t.s2Start + 52,
    t.s2Start + t.s2FechamentoFrame,
    t.s3Start + t.s3CoberturaFrame,
    t.s3Start + t.s3SomaFrame,
    t.s4Start + t.s4SolucaoFrame,
    t.s4Start + t.s4CaixaFrame,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Official ElevenLabs Marcus 1.08x narration + subtle looped tech ambient bed */}
      <Audio src={staticFile("reel-14-12-narration.mp3")} volume={1} />
      <Audio src={staticFile("reel-12-12-bed.mp3")} volume={0.28} loop />

      {tickFrames.map((from, idx) => (
        <Sequence key={idx} from={from} durationInFrames={12}>
          <Audio src={staticFile("ui-tick.mp3")} volume={0.32} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01-Hook-Estudio"
          durationInFrames={t.s1End - t.s1Start + T}
        >
          <Scene1Hook1412 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="02-Fechamento-Real"
          durationInFrames={t.s2End - t.s2Start + T}
        >
          <Scene2Fechamento1412 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="03-Cobertura-e-Soma"
          durationInFrames={t.s3End - t.s3Start + T}
        >
          <Scene3CoberturaSoma1412 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="04-Lote-e-Caixa"
          durationInFrames={t.s4End - t.s4Start + T}
        >
          <Scene4BatchCaixa1412 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="05-CTA-Final"
          durationInFrames={t.s5End - t.s5Start}
        >
          <Scene5CTA1412 />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SafeZoneProgressBar />
      <SafeZoneCaptions lines={REEL_14_12_LINES} />
    </AbsoluteFill>
  );
};
