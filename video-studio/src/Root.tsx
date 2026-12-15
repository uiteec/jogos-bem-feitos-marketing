import React from "react";
import { Composition } from "remotion";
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
    </>
  );
};
