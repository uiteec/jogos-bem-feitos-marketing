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
    </>
  );
};
