import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export interface AuroraBgProps {
  readonly accentHue?: "emerald" | "amber" | "indigo";
}

export const AuroraBg: React.FC<AuroraBgProps> = ({ accentHue = "emerald" }) => {
  const frame = useCurrentFrame();

  const driftX1 = Math.sin(frame * 0.014) * 140;
  const driftY1 = Math.cos(frame * 0.011) * 90;
  const driftX2 = Math.cos(frame * 0.012) * 170;
  const driftY2 = Math.sin(frame * 0.015) * 110;
  const sweepProgress = interpolate((frame % 420), [0, 420], [-35, 135], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const secondaryColor =
    accentHue === "amber"
      ? "rgba(251, 191, 36, 0.24)"
      : accentHue === "indigo"
        ? "rgba(56, 189, 248, 0.26)"
        : "rgba(52, 211, 153, 0.28)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#04060c",
        overflow: "hidden",
      }}
    >
      {/* Primary Gemini-style aurora orb (top-left to center drift) */}
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          left: -260 + driftX1,
          top: -340 + driftY1,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondaryColor} 0%, rgba(16, 185, 129, 0.06) 45%, transparent 72%)`,
          filter: "blur(70px)",
        }}
      />

      {/* Secondary indigo aurora orb (bottom-right drift) */}
      <div
        style={{
          position: "absolute",
          width: 1320,
          height: 1320,
          right: -280 + driftX2,
          bottom: -420 + driftY2,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.30) 0%, rgba(79, 70, 229, 0.08) 48%, transparent 72%)",
          filter: "blur(80px)",
        }}
      />

      {/* Cyan core bloom behind 3D subject */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 700,
          left: 510 + Math.sin(frame * 0.01) * 70,
          top: 190 + Math.cos(frame * 0.009) * 50,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* Subtle perspective floor horizon grid */}
      <div
        style={{
          position: "absolute",
          left: "-20%",
          right: "-20%",
          bottom: -240,
          height: 620,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          transform: "perspective(900px) rotateX(68deg)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.65), transparent 88%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.65), transparent 88%)",
        }}
      />

      {/* Diagonal specular light sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(115deg, transparent ${sweepProgress - 18}%, rgba(255,255,255,0.04) ${sweepProgress}%, transparent ${sweepProgress + 18}%)`,
        }}
      />
    </AbsoluteFill>
  );
};
