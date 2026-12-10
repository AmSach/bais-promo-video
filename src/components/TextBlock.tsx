import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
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

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const EASE_IN_CUBIC = Easing.bezier(0.32, 0, 0.67, 0);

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

  // Long-tailed expo.out entrance (22 frames), crisp 45% shorter exit (12 frames)
  const enterT = interpolate(frame, [startFrame, startFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const exitT = interpolate(frame, [endFrame - 12, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_IN_CUBIC,
  });

  const opacity = Math.min(
    interpolate(enterT, [0, 0.65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    1 - exitT,
  );
  if (opacity <= 0.01) {
    return null;
  }

  const blurPx = (1 - enterT) * 6 + exitT * 6;
  const scale = interpolate(enterT, [0, 1], [0.96, 1]) - exitT * 0.03;
  const translateY = interpolate(enterT, [0, 1], [18, 0]) - exitT * 10;
  const palette = TONE_MAP[tone];

  const coords: React.CSSProperties = {
    position: "absolute",
    ...(position.includes("bottom") ? { bottom: 138 } : { top: 44 }),
    ...(position.includes("left") ? { left: 56 } : { right: 56 }),
  };

  return (
    <div
      style={{
        ...coords,
        width: 500,
        padding: "20px 24px",
        borderRadius: 18,
        backgroundColor: "rgba(7, 10, 17, 0.94)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: `1px solid ${palette.border}`,
        boxShadow: "0 24px 60px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.14)",
        fontFamily: BODY_FONT,
        opacity,
        filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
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
