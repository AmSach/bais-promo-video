import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface CursorWaypoint {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly arc?: number;
}

export interface CursorClick {
  readonly frame: number;
  readonly color?: string;
}

export interface InteractiveCursorProps {
  readonly waypoints: readonly CursorWaypoint[];
  readonly clicks?: readonly CursorClick[];
  readonly visibleFrom?: number;
  readonly visibleUntil?: number;
}

const EASE_CURSOR = Easing.bezier(0.22, 1, 0.36, 1);

export const InteractiveCursor: React.FC<InteractiveCursorProps> = ({
  waypoints,
  clicks = [],
  visibleFrom = 0,
  visibleUntil = 9999,
}) => {
  const frame = useCurrentFrame();
  if (waypoints.length === 0) {
    return null;
  }

  let xPct = waypoints[0].x;
  let yPct = waypoints[0].y;

  if (frame >= waypoints[waypoints.length - 1].frame) {
    xPct = waypoints[waypoints.length - 1].x;
    yPct = waypoints[waypoints.length - 1].y;
  } else {
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      if (frame >= a.frame && frame <= b.frame) {
        const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CURSOR,
        });
        const arcLift = b.arc ?? 0;
        const bow = Math.sin(t * Math.PI) * arcLift;
        xPct = a.x + (b.x - a.x) * t;
        yPct = a.y + (b.y - a.y) * t + bow;
        break;
      }
    }
  }

  const enterOpacity = interpolate(frame, [visibleFrom, visibleFrom + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [visibleUntil - 10, visibleUntil], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enterOpacity, exitOpacity);
  if (opacity <= 0.01) {
    return null;
  }

  let pressScale = 1;
  for (const click of clicks) {
    const dt = frame - click.frame;
    if (dt >= -5 && dt <= 16) {
      const s = interpolate(dt, [-5, 0, 5, 16], [1, 0.76, 1.08, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      });
      pressScale = Math.min(pressScale, s);
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: `${xPct}%`,
        top: `${yPct}%`,
        pointerEvents: "none",
        zIndex: 40,
        opacity,
      }}
    >
      {clicks.map((click) => {
        const dt = frame - click.frame;
        if (dt < 0 || dt > 30) {
          return null;
        }
        const ringColor = click.color ?? "#34d399";
        const r1 = interpolate(dt, [0, 28], [8, 92], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const o1 = interpolate(dt, [0, 5, 28], [0.95, 0.8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const r2 = interpolate(dt, [3, 30], [6, 58], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        const o2 = interpolate(dt, [3, 8, 30], [0, 0.75, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <React.Fragment key={click.frame}>
            <div
              style={{
                position: "absolute",
                left: -r1 / 2,
                top: -r1 / 2,
                width: r1,
                height: r1,
                borderRadius: "50%",
                border: `2.5px solid ${ringColor}`,
                backgroundColor: `${ringColor}24`,
                opacity: o1,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -r2 / 2,
                top: -r2 / 2,
                width: r2,
                height: r2,
                borderRadius: "50%",
                border: "2px solid #ffffff",
                opacity: o2,
              }}
            />
          </React.Fragment>
        );
      })}

      {/* 52px high-contrast studio pointer */}
      <svg
        width="52"
        height="52"
        viewBox="0 0 28 28"
        style={{
          transform: `translate(-4px, -3px) scale(${pressScale})`,
          transformOrigin: "4px 3px",
          filter: "drop-shadow(0 8px 18px rgba(0, 0, 0, 0.78))",
        }}
      >
        <path
          d="M3 2L3 22.5L8.6 17.2L13.2 25.5L16.4 23.8L11.9 15.6L19.5 15.2L3 2Z"
          fill="#ffffff"
          stroke="#06080f"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
