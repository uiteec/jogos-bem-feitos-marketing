import { Audio } from "@remotion/media";
import React from "react";
import {
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <Audio
      name="Trilha de fundo"
      src={staticFile("reel-12-12-bed.mp3")}
      volume={interpolate(
        frame,
        [0, 12, durationInFrames - 66, durationInFrames - 46, durationInFrames - 18, durationInFrames],
        [0, 0.08, 0.08, 0.22, 0.22, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )}
    />
  );
};

export const ReelProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        bottom: 438,
        left: 180,
        right: 180,
        height: 5,
        borderRadius: 99,
        backgroundColor: "rgba(255, 255, 255, 0.16)",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: `${interpolate(frame, [0, durationInFrames - 1], [0, 100], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}%`,
          height: "100%",
          borderRadius: 99,
          background: "linear-gradient(90deg, #009DFF, #6DDE00)",
        }}
      />
    </div>
  );
};
