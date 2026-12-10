import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface CursorWaypoint {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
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

  const frames = waypoints.map((wp) => wp.frame);
  const xs = waypoints.map((wp) => wp.x);
  const ys = waypoints.map((wp) => wp.y);

  const xPct =
    waypoints.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.25, 1, 0.5, 1),
        });

  const yPct =
    waypoints.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.25, 1, 0.5, 1),
        });

  const enterOpacity = interpolate(frame, [visibleFrom, visibleFrom + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(frame, [visibleUntil - 12, visibleUntil], [1, 0], {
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
    if (dt >= -4 && dt <= 16) {
      const s = interpolate(dt, [-4, 0, 5, 14], [1, 0.78, 1.06, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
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
        if (dt < 0 || dt > 34) {
          return null;
        }
        const ringColor = click.color ?? "#34d399";
        const r1 = interpolate(dt, [0, 32], [6, 78], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const o1 = interpolate(dt, [0, 6, 32], [0.95, 0.8, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const r2 = interpolate(dt, [4, 34], [4, 52], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        });
        const o2 = interpolate(dt, [4, 10, 34], [0, 0.75, 0], {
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
                backgroundColor: `${ringColor}22`,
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
                border: `2px solid #ffffff`,
                opacity: o2,
              }}
            />
          </React.Fragment>
        );
      })}

      {/* High-contrast pointer arrow anchored cleanly at tip (0,0) */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 28 28"
        style={{
          transform: `translate(-3px, -2px) scale(${pressScale})`,
          transformOrigin: "3px 2px",
          filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.75))",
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
