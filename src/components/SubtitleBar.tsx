import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT } from "../fonts";
import type { CaptionCue } from "../voiceManifest";

export interface SubtitleBarProps {
  readonly cues: readonly CaptionCue[];
}

const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const SubtitleBar: React.FC<SubtitleBarProps> = ({ cues }) => {
  const frame = useCurrentFrame();
  const active = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) {
    return null;
  }

  const inT = interpolate(frame, [active.startFrame, active.startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });
  const outT = interpolate(frame, [active.endFrame - 8, active.endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(inT, outT);
  if (opacity <= 0.01) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 26,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 60,
        opacity,
        transform: `translate3d(0, ${interpolate(inT, [0, 1], [8, 0])}px, 0)`,
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          padding: "11px 24px",
          borderRadius: 14,
          backgroundColor: "rgba(4, 6, 12, 0.88)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.72)",
          fontFamily: BODY_FONT,
          fontSize: 22,
          fontWeight: 500,
          lineHeight: 1.38,
          color: "#f8fafc",
          textAlign: "center",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
