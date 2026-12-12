import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";

export type TrevinMood = "explaining" | "alert" | "happy";

interface AnimatedTrevinProps {
  /** Exact rendered width in pixels (height scales automatically with 386:561 aspect ratio) */
  width: number;
  /** Audio amplitude envelope [0..1] indexed by global composition frame */
  envelope: readonly number[];
  /** Absolute starting frame of the parent scene in the main composition (to align envelope) */
  sceneStartFrame: number;
  /** Eye & gesture mood */
  mood?: TrevinMood;
  /** Show glowing cyan/lime aura behind Trevin */
  showAura?: boolean;
  /** Show subtle ground contact shadow */
  showShadow?: boolean;
  /** Optional extra entrance scale multiplier (default 1) */
  entranceScale?: number;
  /** Optional extra vertical offset in px */
  entranceY?: number;
}

const IMG_W = 386;
const IMG_H = 561;

// Exact joint pivots measured on 386x561 pixel grid
const PIVOT_BODY = "50% 96%";     // Feet stay firmly planted on the desk
const PIVOT_ARM_L = "43.0% 62.0%"; // (166, 348) Left shoulder socket
const PIVOT_ARM_R = "77.2% 60.2%"; // (298, 338) Right shoulder socket
const PIVOT_HEAD = "60.1% 54.4%";  // (232, 305) Neck joint under visor

export const AnimatedTrevin: React.FC<AnimatedTrevinProps> = ({
  width,
  envelope,
  sceneStartFrame,
  mood = "explaining",
  showAura = true,
  showShadow = false,
  entranceScale = 1,
  entranceY = 0,
}) => {
  const localFrame = useCurrentFrame();
  const globalFrame = Math.max(0, sceneStartFrame + localFrame);

  // Sample real speech amplitude & a wider 9-frame energy average for natural arm/head gestures
  const sampleEnv = (idx: number) =>
    idx >= 0 && idx < envelope.length ? envelope[idx] : 0;

  const amp = sampleEnv(globalFrame);
  const prevAmp = sampleEnv(globalFrame - 1);
  const smoothAmp = amp * 0.65 + prevAmp * 0.35;

  let phraseSum = 0;
  for (let k = -4; k <= 4; k++) {
    phraseSum += sampleEnv(globalFrame + k);
  }
  const phraseEnergy = phraseSum / 9;

  // Natural blinking every ~88 frames (~2.9s), 6-frame blink
  const blinkCycle = (globalFrame + 17) % 88;
  const blinkScaleY =
    blinkCycle < 3
      ? interpolate(blinkCycle, [0, 2], [1, 0.08], { extrapolateRight: "clamp" })
      : blinkCycle < 6
        ? interpolate(blinkCycle, [3, 5], [0.08, 1], { extrapolateRight: "clamp" })
        : 1;

  // 1. TORSO + LEGS: feet planted, subtle alive breathing and weight shift
  const breath = Math.sin(globalFrame / 16);
  const bodyLeanDeg = Math.sin(globalFrame / 28) * 1.3 + Math.sin(globalFrame / 14) * phraseEnergy * 1.1;
  const bodyScaleY = 1 + breath * 0.01 + smoothAmp * 0.016;
  const bodyScaleX = 1 - breath * 0.005 - smoothAmp * 0.007;

  // 2. HEAD: independent conversational tilt, curious/happy lean, and syllable nod
  const moodHeadBias = mood === "alert" ? -4.5 : mood === "happy" ? 2.5 : 0;
  const headTiltDeg =
    moodHeadBias +
    Math.sin(globalFrame / 21) * (2.6 + phraseEnergy * 4.2) +
    Math.cos(globalFrame / 9.5) * smoothAmp * 2.2;
  const headNodY =
    Math.sin(globalFrame / 16) * 2.5 -
    smoothAmp * 6.5 +
    (mood === "happy" ? Math.sin(globalFrame / 7) * 2.5 : 0);

  // 3. LEFT ARM (positive deg lifts left arm outward/upward)
  const leftWave = 0.5 + 0.5 * Math.sin(globalFrame / 13.5 + 0.6);
  const leftMoodBoost = mood === "happy" ? 8 : mood === "alert" ? 6 : 0;
  const armLeftDeg =
    2 +
    leftMoodBoost +
    phraseEnergy * (10 + leftWave * 16) +
    smoothAmp * 5;

  // 4. RIGHT ARM (negative deg lifts right arm outward/upward, alternating phase with left arm)
  const rightWave = 0.5 + 0.5 * Math.sin(globalFrame / 11.5 + 2.7);
  const rightMoodBoost = mood === "happy" ? -12 : mood === "alert" ? -5 : 0;
  const armRightDeg =
    -2 +
    rightMoodBoost -
    phraseEnergy * (11 + rightWave * 17) -
    smoothAmp * 6;

  // 5. VISOR DIGITAL VOICE BARS (audio-reactive inside lower visor, NO human mouth!)
  const barColors = ["#00C8FF", "#1CE4FF", "#46EB9A", "#6DDE00", "#9EFF6E"];
  const barMultipliers = [0.58, 0.88, 1.0, 0.84, 0.54];
  const barHeights = barMultipliers.map((mult, i) => {
    const wave = 0.55 + 0.45 * Math.sin(globalFrame * 0.72 + i * 1.25);
    const activeH = 4 + smoothAmp * 20 * mult * wave;
    return Math.max(3.5, Math.min(24, activeH));
  });

  const height = Math.round((width * IMG_H) / IMG_W);
  const eyeLookX = Math.sin(globalFrame / 32) * 3.0;
  const eyeLookY = -smoothAmp * 1.8;

  const fullLayer: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    display: "block",
    pointerEvents: "none",
  };

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
      }}
    >
      {/* Audio-reactive cyan/lime backlight aura (centered radial fade, zero hard edge) */}
      {showAura && (
        <div
          style={{
            position: "absolute",
            width: width * 1.35,
            height: width * 1.35,
            borderRadius: "50%",
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,157,255,0.28) 0%, rgba(109,222,0,0.20) 36%, rgba(0,0,0,0) 68%)",
            opacity: 0.72 + smoothAmp * 0.28,
            scale: `${1 + smoothAmp * 0.05}`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Articulated 4-part rig anchored at feet */}
      <div
        style={{
          position: "relative",
          width,
          height,
          overflow: "visible",
          transformOrigin: PIVOT_BODY,
          translate: `0px ${entranceY}px`,
          rotate: `${bodyLeanDeg}deg`,
          scale: `${entranceScale * bodyScaleX} ${entranceScale * bodyScaleY}`,
          filter: "drop-shadow(0 22px 28px rgba(0, 0, 0, 0.72))",
        }}
      >
        {/* LAYER 1A: LEFT ARM (pivoting at left shoulder) */}
        <div
          style={{
            ...fullLayer,
            transformOrigin: PIVOT_ARM_L,
            rotate: `${armLeftDeg}deg`,
          }}
        >
          <Img src={staticFile("trevin-rig-arm-left.png")} style={fullLayer} />
        </div>

        {/* LAYER 1B: RIGHT ARM (pivoting at right shoulder) */}
        <div
          style={{
            ...fullLayer,
            transformOrigin: PIVOT_ARM_R,
            rotate: `${armRightDeg}deg`,
          }}
        >
          <Img src={staticFile("trevin-rig-arm-right.png")} style={fullLayer} />
        </div>

        {/* LAYER 2: TORSO + LEGS + CHEST CLOVER PULSE */}
        <div style={fullLayer}>
          <Img src={staticFile("trevin-rig-body.png")} style={fullLayer} />
          <svg
            viewBox={`0 0 ${IMG_W} ${IMG_H}`}
            style={{ ...fullLayer, overflow: "visible" }}
          >
            <defs>
              <radialGradient id="cloverPulseGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6DDE00" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#6DDE00" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle
              cx="256"
              cy="366"
              r={36 + smoothAmp * 14}
              fill="url(#cloverPulseGrad)"
              opacity={0.22 + smoothAmp * 0.35}
            />
          </svg>
        </div>

        {/* LAYER 3: HEAD + CLOVER CROWN + ANIMATED VISOR EYES & VOICE BARS (pivoting at neck) */}
        <div
          style={{
            ...fullLayer,
            transformOrigin: PIVOT_HEAD,
            rotate: `${headTiltDeg}deg`,
            translate: `0px ${headNodY}px`,
          }}
        >
          <Img src={staticFile("trevin-rig-head.png")} style={fullLayer} />

          <svg
            viewBox={`0 0 ${IMG_W} ${IMG_H}`}
            style={{ ...fullLayer, overflow: "visible" }}
          >
            {/* LEFT EYE (viewer's left: ALWAYS electric cyan-blue) */}
            <g
              transform={`translate(${190 + eyeLookX}, ${221 + eyeLookY}) rotate(-11) scale(1, ${blinkScaleY})`}
              style={{ filter: "drop-shadow(0 0 8px rgba(44, 230, 255, 0.85))" }}
            >
              {mood === "happy" ? (
                <path
                  d="M -18 5 Q 0 -18 18 5"
                  fill="none"
                  stroke="#2CE6FF"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
              ) : mood === "alert" ? (
                <rect
                  x="-14"
                  y="-22"
                  width="28"
                  height="44"
                  rx="14"
                  fill="#40ECFF"
                />
              ) : (
                <rect
                  x="-13"
                  y={-19 - smoothAmp * 2}
                  width="26"
                  height={38 + smoothAmp * 4}
                  rx="13"
                  fill="#3AE8FF"
                />
              )}
            </g>

            {/* RIGHT EYE (viewer's right: ALWAYS luminous lime-green/mint) */}
            <g
              transform={`translate(${274 + eyeLookX}, ${203 + eyeLookY}) rotate(-11) scale(1, ${blinkScaleY})`}
              style={{ filter: "drop-shadow(0 0 8px rgba(158, 255, 110, 0.85))" }}
            >
              {mood === "happy" ? (
                <path
                  d="M -15 4 Q 0 -16 15 4"
                  fill="none"
                  stroke="#9EFF6E"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ) : mood === "alert" ? (
                <rect
                  x="-11"
                  y="-17"
                  width="22"
                  height="34"
                  rx="11"
                  fill="#A8FF78"
                />
              ) : (
                <rect
                  x="-11.5"
                  y={-18 - smoothAmp * 2}
                  width="23"
                  height={36 + smoothAmp * 4}
                  rx="11.5"
                  fill="#9EFF6E"
                />
              )}
            </g>

            {/* AUDIO-REACTIVE DIGITAL VOICE VISUALIZER INSIDE LOWER VISOR */}
            <g
              transform="translate(239, 256) rotate(-11)"
              opacity={0.34 + smoothAmp * 0.66}
              style={{ filter: "drop-shadow(0 0 6px rgba(109, 222, 0, 0.7))" }}
            >
              {barHeights.map((bh, i) => {
                const bx = (i - 2) * 12;
                return (
                  <rect
                    key={i}
                    x={bx - 3.2}
                    y={-bh / 2}
                    width={6.4}
                    height={bh}
                    rx={3.2}
                    fill={barColors[i]}
                  />
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* Optional ground contact shadow (steady under planted feet) */}
      {showShadow && (
        <div
          style={{
            width: width * 0.66,
            height: 34,
            marginTop: -24,
            borderRadius: "50%",
            background: "rgba(0, 0, 0, 0.74)",
            filter: "blur(14px)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
