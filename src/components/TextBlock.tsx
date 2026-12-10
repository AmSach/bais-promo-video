import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "../fonts";

export interface TextBlockProps {
  readonly badge: string;
  readonly title: string;
  readonly body: string;
  readonly position: "bottom-left" | "bottom-right" | "top-left" | "top-right";
  readonly startFrame?: number;
  readonly endFrame?: number;
  readonly tone?: "emerald" | "amber" | "indigo";
}

const TONE_MAP = {
  emerald: { dot: "#34d399", border: "rgba(52, 211, 153, 0.42)", badgeBg: "rgba(52, 211, 153, 0.14)" },
  amber: { dot: "#fbbf24", border: "rgba(251, 191, 36, 0.45)", badgeBg: "rgba(251, 191, 36, 0.14)" },
  indigo: { dot: "#818cf8", border: "rgba(129, 140, 248, 0.45)", badgeBg: "rgba(129, 140, 248, 0.16)" },
};

export const TextBlock: React.FC<TextBlockProps> = ({
  badge,
  title,
  body,
  position,
  startFrame = 15,
  endFrame = 600,
  tone = "emerald",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 20, stiffness: 130, mass: 0.9 },
  });

  const exitOpacity = interpolate(frame, [endFrame - 18, endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = Math.min(
    interpolate(frame, [startFrame, startFrame + 16], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    exitOpacity,
  );

  const offsetY = interpolate(enterProgress, [0, 1], [28, 0]);
  const palette = TONE_MAP[tone];

  const coords: React.CSSProperties = {
    position: "absolute",
    ...(position.includes("bottom") ? { bottom: 54 } : { top: 54 }),
    ...(position.includes("left") ? { left: 64 } : { right: 64 }),
  };

  return (
    <div
      style={{
        ...coords,
        width: 510,
        padding: "20px 24px",
        borderRadius: 18,
        backgroundColor: "rgba(7, 10, 17, 0.94)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: `1px solid ${palette.border}`,
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
        fontFamily: BODY_FONT,
        opacity,
        transform: `translate3d(0, ${offsetY}px, 0)`,
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "4px 11px",
          borderRadius: 999,
          backgroundColor: palette.badgeBg,
          marginBottom: 10,
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: palette.dot }} />
        <span
          style={{
            fontFamily: MONO_FONT,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            color: palette.dot,
          }}
        >
          {badge}
        </span>
      </div>
      <div
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 26,
          fontWeight: 700,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
          color: "#f8fafc",
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 16,
          lineHeight: 1.5,
          color: "#cbd5e1",
        }}
      >
        {body}
      </div>
    </div>
  );
};
