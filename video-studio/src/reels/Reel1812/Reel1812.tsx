import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Series, staticFile } from "remotion";
import { SafeZoneCaptions } from "../../components/SafeZoneCaptions";
import { COLORS } from "../../theme";
import { REEL_18_12_CLIPS, REEL_18_12_LINES } from "./timings";

/** Três clipes gerados com IA (vídeo e fala próprios) em corte seco + legenda. */
export const Reel1812: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Series>
        {REEL_18_12_CLIPS.map((clip) => (
          <Series.Sequence
            key={clip.src}
            name={clip.src}
            durationInFrames={clip.trimEnd - clip.trimStart}
          >
            <Video
              src={staticFile(clip.src)}
              trimBefore={clip.trimStart}
              trimAfter={clip.trimEnd}
              objectFit="cover"
              style={{ width: "100%", height: "100%" }}
            />
          </Series.Sequence>
        ))}
      </Series>
      <SafeZoneCaptions lines={REEL_18_12_LINES} />
    </AbsoluteFill>
  );
};
