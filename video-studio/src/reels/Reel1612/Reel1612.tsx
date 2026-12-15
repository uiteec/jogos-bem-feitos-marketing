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
  Scene1ListaSolta1612,
  Scene2Dor1612,
  Scene3Grupos1612,
  Scene4EnvioCaixa1612,
  Scene5CTA1612,
} from "./Scenes";
import { REEL_16_12_LINES, SCENE_16_12_TIMINGS } from "./timings";

const TRANSITION_FRAMES = 10;

export const Reel1612: React.FC = () => {
  const t = SCENE_16_12_TIMINGS;
  const T = TRANSITION_FRAMES;

  // Ticks de interface nas viradas visuais
  const tickFrames = [
    t.s1Start + t.s1BaguncaFrame,
    t.s2Start + t.s2PerderFrame,
    t.s3Start + t.s3EstrategiaFrame,
    t.s3Start + t.s3ConcursoFrame,
    t.s3Start + t.s3BolaoFrame,
    t.s4Start + t.s4GrupoFrame,
    t.s4Start + t.s4CaixaFrame,
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Narração oficial ElevenLabs Marcus 1.08x + trilha ambiente discreta */}
      <Audio src={staticFile("reel-16-12-narration.mp3")} volume={1} />
      <Audio src={staticFile("reel-12-12-bed.mp3")} volume={0.28} loop />

      {tickFrames.map((from, idx) => (
        <Sequence key={idx} from={from} durationInFrames={12}>
          <Audio src={staticFile("ui-tick.mp3")} volume={0.32} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01-Lista-Solta"
          durationInFrames={t.s1End - t.s1Start + T}
        >
          <Scene1ListaSolta1612 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="02-Dor-Estudio"
          durationInFrames={t.s2End - t.s2Start + T}
        >
          <Scene2Dor1612 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="03-Grupos"
          durationInFrames={t.s3End - t.s3Start + T}
        >
          <Scene3Grupos1612 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="04-Grupo-para-Caixa"
          durationInFrames={t.s4End - t.s4Start + T}
        >
          <Scene4EnvioCaixa1612 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T })}
        />

        <TransitionSeries.Sequence
          name="05-CTA-Final"
          durationInFrames={t.s5End - t.s5Start}
        >
          <Scene5CTA1612 />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SafeZoneProgressBar />
      <SafeZoneCaptions lines={REEL_16_12_LINES} />
    </AbsoluteFill>
  );
};
