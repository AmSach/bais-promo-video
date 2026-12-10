import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { MONO_FONT } from "../fonts";

export interface SpotlightTarget {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
  readonly color?: string;
  readonly label?: string;
}

export interface FocusSpotlightProps {
  readonly targets: readonly SpotlightTarget[];
}

export const FocusSpotlight: React.FC<FocusSpotlightProps> = ({ targets }) => {
  const frame = useCurrentFrame();

  const active = targets.find((t) => frame >= t.startFrame && frame <= t.endFrame);
  if (!active) {
    return null;
  }

  const fadeIn = interpolate(frame, [active.startFrame, active.startFrame + 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [active.endFrame - 14, active.endFrame], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const accent = active.color ?? "#34d399";
  const placeBelow = active.top < 11;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 25,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: `${active.left}%`,
          top: `${active.top}%`,
          width: `${active.width}%`,
          height: `${active.height}%`,
          borderRadius: 14,
          border: `2px solid ${accent}`,
          boxShadow: `0 0 0 2600px rgba(3, 5, 11, 0.62), 0 0 36px ${accent}55`,
        }}
      >
        {active.label ? (
          <div
            style={{
              position: "absolute",
              left: 12,
              ...(placeBelow ? { bottom: -32 } : { top: -32 }),
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: "rgba(6, 9, 16, 0.94)",
              border: `1px solid ${accent}`,
              color: accent,
              fontFamily: MONO_FONT,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.55)",
            }}
          >
            {active.label}
          </div>
        ) : null}
      </div>
    </div>
  );
};
