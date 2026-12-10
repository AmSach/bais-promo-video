import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, MONO_FONT } from "../fonts";

export interface CameraRigKeyframe {
  readonly frame: number;
  readonly cx: number;
  readonly cy: number;
  readonly scale: number;
  readonly rotateX: number;
  readonly rotateY: number;
  readonly rotateZ?: number;
  readonly offsetX?: number;
  readonly offsetY?: number;
}

export interface Camera3DProps {
  readonly keyframes: readonly CameraRigKeyframe[];
  readonly clickFrames?: readonly number[];
  readonly frameWidth?: number;
  readonly children: React.ReactNode;
}

const EASE_IN_OUT_CUBIC = Easing.bezier(0.65, 0, 0.35, 1);

const sampleWithEase = (
  frame: number,
  frames: number[],
  values: number[],
  perceptualScale = false,
): number => {
  if (frames.length === 1) {
    return values[0];
  }
  const easings = new Array(frames.length - 1).fill(EASE_IN_OUT_CUBIC);
  if (perceptualScale) {
    return interpolate(frame, frames, values, {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: easings,
      output: "perceptual-scale",
    });
  }
  return interpolate(frame, frames, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: easings,
  });
};

export const Camera3D: React.FC<Camera3DProps> = ({
  keyframes,
  clickFrames = [],
  frameWidth = 1480,
  children,
}) => {
  const frame = useCurrentFrame();
  const frameHeight = Math.round((frameWidth * 1080) / 1920);
  const frames = keyframes.map((item) => item.frame);

  const cx = sampleWithEase(frame, frames, keyframes.map((item) => item.cx));
  const cy = sampleWithEase(frame, frames, keyframes.map((item) => item.cy));
  const baseScale = sampleWithEase(frame, frames, keyframes.map((item) => item.scale), true);
  const rx = sampleWithEase(frame, frames, keyframes.map((item) => item.rotateX));
  const ry = sampleWithEase(frame, frames, keyframes.map((item) => item.rotateY));
  const rz = sampleWithEase(frame, frames, keyframes.map((item) => item.rotateZ ?? 0));
  const offX = sampleWithEase(frame, frames, keyframes.map((item) => item.offsetX ?? 0));
  const offY = sampleWithEase(frame, frames, keyframes.map((item) => item.offsetY ?? 0));

  // Match-cut click rebound: subtle 1.5% scale settle right after a click lands
  let clickRebound = 1;
  for (const cf of clickFrames) {
    const dt = frame - cf;
    if (dt >= -3 && dt <= 18) {
      const r = interpolate(dt, [-3, 0, 5, 18], [1, 0.986, 1.018, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      });
      clickRebound *= r;
    }
  }

  const finalScale = baseScale * clickRebound;
  const dx = ((cx - 50) / 100) * frameWidth;
  const dy = ((cy - 50) / 100) * frameHeight;
  const tx = -finalScale * dx + offX;
  const ty = -finalScale * dy + offY;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "2000px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${tx}px, ${ty}px, 0px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${finalScale})`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const DeviceFrame: React.FC<{
  readonly title: string;
  readonly children: React.ReactNode;
  readonly width?: number;
}> = ({ title, children, width = 1480 }) => {
  const height = Math.round((width * 1080) / 1920);
  return (
    <div
      style={{
        width,
        borderRadius: 22,
        overflow: "hidden",
        border: "1px solid rgba(255, 255, 255, 0.16)",
        backgroundColor: "#0a0c12",
        boxShadow:
          "0 45px 110px rgba(0, 0, 0, 0.78), 0 0 80px rgba(52, 211, 153, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
      }}
    >
      <div
        style={{
          height: 36,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(180deg, rgba(28, 32, 44, 0.96), rgba(16, 18, 26, 0.96))",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          fontFamily: BODY_FONT,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#fb7185" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#fbbf24" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#34d399" }} />
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#cbd5e1", letterSpacing: "0.02em" }}>
          {title}
        </div>
        <div style={{ fontSize: 11, color: "#34d399", fontWeight: 700, fontFamily: MONO_FONT }}>LIVE</div>
      </div>
      <div style={{ width, height, position: "relative", overflow: "hidden" }}>
        {children}
      </div>
    </div>
  );
};
