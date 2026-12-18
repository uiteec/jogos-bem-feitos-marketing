import React from "react";
import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SafeZoneProgressBar } from "../../components/SafeZoneCaptions";
import { COLORS, FONT_SANS, REELS_SAFE_ZONE } from "../../theme";
import { DialogueCaptions } from "./DialogueCaptions";
import {
  PROF_TREVIN_CLIPS,
  PROF_TREVIN_END_CARD_DURATION,
  PROF_TREVIN_END_CARD_FROM,
  type TimelineClip,
} from "./timings";

const ClipLayer: React.FC<{ clip: TimelineClip }> = ({ clip }) => {
  const frame = useCurrentFrame();

  let scale = 1.0;
  if (clip.punchZoom) {
    const { fromFrame, toFrame, scale: targetScale } = clip.punchZoom;
    scale = interpolate(frame, [fromFrame, toFrame], [1.0, targetScale], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: COLORS.bg }}>
      <Video
        src={staticFile(clip.file)}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          scale: `${scale}`,
        }}
      />
    </AbsoluteFill>
  );
};

const OpeningTag: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const fadeOut = interpolate(frame, [3.2 * fps, 4.0 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = enter * fadeOut;
  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: REELS_SAFE_ZONE.bands.headlineTop + 6,
        left: REELS_SAFE_ZONE.left,
        right: REELS_SAFE_ZONE.right,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity,
        scale: `${interpolate(enter, [0, 1], [0.9, 1])}`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 22px",
          borderRadius: 999,
          background: "rgba(5, 8, 7, 0.78)",
          border: `1.5px solid ${COLORS.green}66`,
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.55)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div
          style={{
            width: 9,
            height: 9,
            borderRadius: "50%",
            background: COLORS.blue,
            boxShadow: `0 0 10px ${COLORS.blue}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_SANS,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: COLORS.white,
          }}
        >
          Professor × <span style={{ color: COLORS.green }}>Trevin</span>
        </span>
      </div>
    </div>
  );
};

const BackgroundBed: React.FC = () => {
  const frame = useCurrentFrame();
  const volume = interpolate(
    frame,
    [PROF_TREVIN_END_CARD_FROM - 6, PROF_TREVIN_END_CARD_FROM + 12],
    [0.10, 0.26],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return <Audio src={staticFile("reel-12-12-bed.mp3")} volume={volume} loop />;
};

const BrandEndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoIn = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const ctaIn = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        opacity: fadeIn,
        overflow: "hidden",
      }}
    >
      {/* Subtle brand dual glow */}
      <div
        style={{
          position: "absolute",
          left: -180,
          top: 300,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 157, 255, 0.28) 0%, rgba(0, 157, 255, 0) 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -180,
          top: 440,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109, 222, 0, 0.30) 0%, rgba(109, 222, 0, 0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: REELS_SAFE_ZONE.top,
          bottom: REELS_SAFE_ZONE.bottom,
          left: REELS_SAFE_ZONE.left,
          right: REELS_SAFE_ZONE.right,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <Img
          src={staticFile("logo-brand.png")}
          style={{
            width: 390,
            height: "auto",
            mixBlendMode: "lighten",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            maskImage:
              "radial-gradient(ellipse 68% 68% at 50% 50%, black 56%, transparent 96%)",
            opacity: logoIn,
            scale: `${interpolate(logoIn, [0, 1], [0.85, 1])}`,
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: ctaIn,
            scale: `${interpolate(ctaIn, [0, 1], [0.88, 1])}`,
          }}
        >
          <div
            style={{
              padding: "22px 46px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green})`,
              boxShadow: "0 16px 46px rgba(109, 222, 0, 0.42)",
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
              Conheça o Trevin • Link na bio
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.muted,
            }}
          >
            jogosbemfeitos.com.br • Conta grátis
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelProfTrevin: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <BackgroundBed />

      {/* 7 normalized, tightly cut clips */}
      {PROF_TREVIN_CLIPS.map((clip) => (
        <Sequence
          key={clip.id}
          name={clip.id}
          from={clip.fromFrame}
          durationInFrames={clip.durationInFrames}
        >
          <ClipLayer clip={clip} />
        </Sequence>
      ))}

      {/* Subtle top/bottom contrast vignette so captions & progress bar always pop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,5,5,0.42) 0%, rgba(5,5,5,0) 18%, rgba(5,5,5,0) 64%, rgba(5,5,5,0.58) 100%)",
          pointerEvents: "none",
        }}
      />

      <OpeningTag />
      <DialogueCaptions />

      {/* Smooth Brand End-Card + subtle UI tick */}
      <Sequence
        name="BrandEndCard"
        from={PROF_TREVIN_END_CARD_FROM}
        durationInFrames={PROF_TREVIN_END_CARD_DURATION}
      >
        <Audio src={staticFile("ui-tick.mp3")} volume={0.35} />
        <BrandEndCard />
      </Sequence>

      <SafeZoneProgressBar />
    </AbsoluteFill>
  );
};
