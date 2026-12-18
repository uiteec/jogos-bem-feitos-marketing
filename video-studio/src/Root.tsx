import React from "react";
import { Composition, Folder } from "remotion";
import { Reel1212 } from "./reels/Reel1212/Reel1212";
import {
  REEL_12_12_DURATION_FRAMES,
  REEL_12_12_FPS,
} from "./reels/Reel1212/timings";
import { Reel1712 } from "./reels/Reel1712/Reel1712";
import {
  REEL_17_12_DURATION_FRAMES,
  REEL_17_12_FPS,
} from "./reels/Reel1712/timings";
import { Reel1412 } from "./reels/Reel1412/Reel1412";
import {
  REEL_14_12_DURATION_FRAMES,
  REEL_14_12_FPS,
} from "./reels/Reel1412/timings";
import { ReelProfTrevin } from "./reels/ReelProfTrevin/ReelProfTrevin";
import {
  PROF_TREVIN_DURATION_FRAMES,
  PROF_TREVIN_FPS,
} from "./reels/ReelProfTrevin/timings";
import { Reel1612 } from "./reels/Reel1612/Reel1612";
import {
  REEL_16_12_DURATION_FRAMES,
  REEL_16_12_FPS,
} from "./reels/Reel1612/timings";
import { Reel1812 } from "./reels/Reel1812/Reel1812";
import {
  REEL_18_12_DURATION_FRAMES,
  REEL_18_12_FPS,
} from "./reels/Reel1812/timings";
import { Reel2112 } from "./reels/Reel2112/Reel2112";
import { MegaDaViradaSource } from "./reels/Reel2112/MegaDaViradaSource";
import { MegaViradaEndCard } from "./reels/Reel2112/EndCard";
import { StudioBackdrop } from "./reels/Reel2112/StudioBackdrop";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel1212"
        component={Reel1212}
        durationInFrames={REEL_12_12_DURATION_FRAMES}
        fps={REEL_12_12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel1712"
        component={Reel1712}
        durationInFrames={REEL_17_12_DURATION_FRAMES}
        fps={REEL_17_12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel1412"
        component={Reel1412}
        durationInFrames={REEL_14_12_DURATION_FRAMES}
        fps={REEL_14_12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="ReelProfTrevin"
        component={ReelProfTrevin}
        durationInFrames={PROF_TREVIN_DURATION_FRAMES}
        fps={PROF_TREVIN_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel1612"
        component={Reel1612}
        durationInFrames={REEL_16_12_DURATION_FRAMES}
        fps={REEL_16_12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel1812"
        component={Reel1812}
        durationInFrames={REEL_18_12_DURATION_FRAMES}
        fps={REEL_18_12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel2112"
        component={Reel2112}
        durationInFrames={692}
        fps={25}
        width={1080}
        height={1920}
      />
      <Folder name="Reel2112-Cenas">
        <Composition
          id="Reel2112-Cenario"
          component={StudioBackdrop}
          durationInFrames={692}
          fps={25}
          width={1080}
          height={1920}
          defaultProps={{
            primaryGlow: "#009DFF",
            secondaryGlow: "#6DDE00",
            studioImageOpacity: 0.34,
          }}
        />
        <Composition
          id="Reel2112-Fonte"
          component={MegaDaViradaSource}
          durationInFrames={747}
          fps={25}
          width={1080}
          height={1920}
          defaultProps={{
            zoom: 1,
            originY: 26,
            offsetY: 105,
          }}
        />
        <Composition
          id="Reel2112-EndCard"
          component={MegaViradaEndCard}
          durationInFrames={65}
          fps={25}
          width={1080}
          height={1920}
          defaultProps={{
            headline: "Quem vai entrar no seu bolão?",
            ctaText: "Organize grátis • Link na bio",
            footerText: "jogosbemfeitos.com.br",
            style: { backgroundColor: "#050505" },
          }}
        />
      </Folder>
    </>
  );
};
