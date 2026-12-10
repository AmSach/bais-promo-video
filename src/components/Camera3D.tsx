import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT, MONO_FONT } from "../fonts";

export interface CameraKeyframe {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly rotateX: number;
  readonly rotateY: number;
  readonly rotateZ?: number;
  readonly scale: number;
}

export interface Camera3DProps {
  readonly keyframes: readonly CameraKeyframe[];
  readonly children: React.ReactNode;
}

export const focusCameraAt = (
  frame: number,
  cxPct: number,
  cyPct: number,
  scale: number,
  rotateX: number,
  rotateY: number,
  rotateZ = 0,
  offsetX = 0,
  offsetY = 0,
  frameWidth = 1480,
): CameraKeyframe => {
  const frameHeight = Math.round((frameWidth * 1080) / 1920);
  const dx = ((cxPct - 50) / 100) * frameWidth;
  const dy = ((cyPct - 50) / 100) * frameHeight;
  return {
    frame,
    x: Math.round(-scale * dx + offsetX),
    y: Math.round(-scale * dy + offsetY),
    z: 0,
    rotateX,
    rotateY,
    rotateZ,
    scale,
  };
};

const sampleChannel = (
  frame: number,
  frames: number[],
  values: number[],
): number => {
  return interpolate(frame, frames, values, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

export const Camera3D: React.FC<Camera3DProps> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();
  const frames = keyframes.map((item) => item.frame);

  const tx = sampleChannel(frame, frames, keyframes.map((item) => item.x));
  const ty = sampleChannel(frame, frames, keyframes.map((item) => item.y));
  const tz = sampleChannel(frame, frames, keyframes.map((item) => item.z));
  const rx = sampleChannel(frame, frames, keyframes.map((item) => item.rotateX));
  const ry = sampleChannel(frame, frames, keyframes.map((item) => item.rotateY));
  const rz = sampleChannel(frame, frames, keyframes.map((item) => item.rotateZ ?? 0));
  const scale = sampleChannel(frame, frames, keyframes.map((item) => item.scale));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1900px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`,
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
