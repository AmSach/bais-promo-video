import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AuroraBg } from "./components/AuroraBg";
import { Camera3D, DeviceFrame } from "./components/Camera3D";
import { TextBlock } from "./components/TextBlock";

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60;

const TRANSITION_FRAMES = 24;
const SCENE_DURATIONS = {
  opening: 420,
  brief: 624,
  spam: 624,
  csv: 624,
  quality: 588,
  finale: 480,
};

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.opening +
  SCENE_DURATIONS.brief +
  SCENE_DURATIONS.spam +
  SCENE_DURATIONS.csv +
  SCENE_DURATIONS.quality +
  SCENE_DURATIONS.finale -
  5 * TRANSITION_FRAMES;

const shotStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Spring = spring({ frame: frame - 12, fps, config: { damping: 22, stiffness: 110 } });
  const line2Spring = spring({ frame: frame - 70, fps, config: { damping: 22, stiffness: 110 } });
  const brandSpring = spring({ frame: frame - 160, fps, config: { damping: 18, stiffness: 95 } });

  const zoomOutScale = interpolate(frame, [160, 400], [1.06, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phase1Opacity = interpolate(frame, [120, 155], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phase2Opacity = interpolate(frame, [155, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <AuroraBg accentHue="emerald" />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
          textAlign: "center",
          padding: "0 120px",
          opacity: phase1Opacity,
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#f8fafc",
            transform: `translate3d(0, ${interpolate(line1Spring, [0, 1], [38, 0])}px, 0)`,
            opacity: interpolate(frame, [12, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          B2B sales is not a simple funnel.
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 56,
            fontWeight: 650,
            letterSpacing: "-0.025em",
            background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transform: `translate3d(0, ${interpolate(line2Spring, [0, 1], [34, 0])}px, 0)`,
            opacity: interpolate(frame, [70, 96], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          It is a multiplayer game.
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
          textAlign: "center",
          opacity: phase2Opacity,
          transform: `scale(${zoomOutScale})`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            border: "1px solid rgba(52, 211, 153, 0.45)",
            backgroundColor: "rgba(52, 211, 153, 0.12)",
            color: "#34d399",
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 24,
            transform: `translate3d(0, ${interpolate(brandSpring, [0, 1], [30, 0])}px, 0)`,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#34d399" }} />
          Interactive Tutorial
        </div>
        <div
          style={{
            fontSize: 96,
            fontWeight: 850,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "#f8fafc",
            transform: `translate3d(0, ${interpolate(brandSpring, [0, 1], [34, 0])}px, 0)`,
          }}
        >
          Meet BAIS Studio
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 30,
            fontWeight: 500,
            color: "#94a3b8",
            maxWidth: 940,
            lineHeight: 1.4,
          }}
        >
          See who holds veto power, catch buyer burnout early, clean messy CSVs, and verify every recommendation.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const DealBriefScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <AuroraBg accentHue="emerald" />
      <Camera3D
        keyframes={[
          { frame: 0, x: 180, y: 80, z: -320, rotateX: 12, rotateY: -22, rotateZ: -2, scale: 0.88 },
          { frame: 130, x: -70, y: 120, z: 120, rotateX: 4, rotateY: -5, rotateZ: 0, scale: 1.18 },
          { frame: 360, x: -110, y: 20, z: 160, rotateX: 2, rotateY: 4, rotateZ: 0, scale: 1.24 },
          { frame: 600, x: 0, y: -30, z: -60, rotateX: 6, rotateY: 12, rotateZ: 1, scale: 1.0 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 1: Deal Brief">
          <Img src={staticFile("shots/01_deal_brief.png")} style={shotStyle} />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 1 - Deal Brief"
        title="Plain-English Verdict in 1 Second"
        body="Reads the deal thread and immediately spots missing veto holders (Jordan CISO and Dana CFO) plus 96% intent."
        position="bottom-left"
        startFrame={24}
        endFrame={300}
        tone="emerald"
      />
      <TextBlock
        badge="Live Work Trace & Action"
        title="See Every Stage & Exact Next Move"
        body="Live timings show Enrich -> A1 -> A2 -> A3 running in 251 ms, prescribing a warm exec intro while holding price."
        position="top-right"
        startFrame={305}
        endFrame={595}
        tone="indigo"
      />
    </AbsoluteFill>
  );
};

const SpamWhatIfScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <AuroraBg accentHue="amber" />
      <Camera3D
        keyframes={[
          { frame: 0, x: -160, y: 50, z: -260, rotateX: 10, rotateY: 18, rotateZ: 1.5, scale: 0.9 },
          { frame: 150, x: -90, y: 70, z: 140, rotateX: 3, rotateY: 5, rotateZ: 0, scale: 1.22 },
          { frame: 390, x: -120, y: -40, z: 180, rotateX: -2, rotateY: -6, rotateZ: 0, scale: 1.25 },
          { frame: 600, x: 40, y: 0, z: -90, rotateX: 5, rotateY: -14, rotateZ: -1, scale: 0.98 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - What-If Simulation">
          <Img src={staticFile("shots/02_whatif_spam.png")} style={shotStyle} />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 2 - Common-Sense What-If"
        title="Simulate 3 Unanswered Emails"
        body="Click one button to test what happens when a rep spams the buyer: intent drops 96% to 12% (-84 pts) instantly."
        position="bottom-right"
        startFrame={24}
        endFrame={310}
        tone="amber"
      />
      <TextBlock
        badge="Automatic Guardrail"
        title="Spam & Waste Discounts Blocked"
        body="BAIS flags Matches common sense, pauses automated follow-ups, and switches to a 3-day cooldown + warm intro."
        position="bottom-left"
        startFrame={315}
        endFrame={595}
        tone="emerald"
      />
    </AbsoluteFill>
  );
};

const MessyCsvScene: React.FC = () => {
  return (
    <AbsoluteFill>
      <AuroraBg accentHue="indigo" />
      <Camera3D
        keyframes={[
          { frame: 0, x: 140, y: 30, z: -240, rotateX: 8, rotateY: -18, rotateZ: -1, scale: 0.9 },
          { frame: 150, x: 180, y: 40, z: 110, rotateX: 3, rotateY: -8, rotateZ: 0, scale: 1.18 },
          { frame: 380, x: -220, y: 10, z: 210, rotateX: 2, rotateY: 6, rotateZ: 0, scale: 1.26 },
          { frame: 600, x: -40, y: -20, z: -80, rotateX: 7, rotateY: 14, rotateZ: 1, scale: 0.98 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 2: Custom & Messy CSV X-Ray">
          <Img src={staticFile("shots/03_custom_csv_xray.png")} style={shotStyle} />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 3 - Messy CSV Ingestion"
        title="Drop Any Real-World CRM Dump"
        body="Handles messy column names, duplicate lines, blank rows, bad dates, and extra notes without crashing."
        position="top-right"
        startFrame={24}
        endFrame={305}
        tone="indigo"
      />
      <TextBlock
        badge="Data Complexity X-Ray"
        title="10 Raw Rows -> 7 Clean -> Verdict"
        body="Shows exact counts (1 dupe dropped, 1 bad date quarantined, 25% missing cells) and scores the deal in 110 ms."
        position="bottom-left"
        startFrame={310}
        endFrame={595}
        tone="emerald"
      />
    </AbsoluteFill>
  );
};

const QualityAndSelfTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const secondSplitOpacity = interpolate(frame, [280, 320], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const firstSplitOpacity = 1 - secondSplitOpacity;

  return (
    <AbsoluteFill>
      <AuroraBg accentHue="emerald" />
      <Camera3D
        keyframes={[
          { frame: 0, x: -120, y: 40, z: -220, rotateX: 9, rotateY: 16, rotateZ: 1, scale: 0.92 },
          { frame: 260, x: 0, y: -10, z: 120, rotateX: 3, rotateY: 0, rotateZ: 0, scale: 1.14 },
          { frame: 330, x: 40, y: 40, z: 40, rotateX: 5, rotateY: -8, rotateZ: 0, scale: 1.06 },
          { frame: 560, x: 90, y: 10, z: -120, rotateX: 10, rotateY: -15, rotateZ: -1, scale: 0.95 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Quality Scoreboard & Self-Tests">
          <Img src={staticFile("shots/04_quality_proof.png")} style={{ ...shotStyle, position: "absolute", inset: 0, opacity: firstSplitOpacity }} />
          <Img src={staticFile("shots/05_selftest_grid.png")} style={{ ...shotStyle, position: "absolute", inset: 0, opacity: secondSplitOpacity }} />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 4 - How We Prove Correctness"
        title="4 Independent Verification Layers"
        body="Live module health, real outcome Brier grading, shadow-mode runs over Sellbird DB, and time-split offline proof."
        position="bottom-left"
        startFrame={20}
        endFrame={295}
        tone="emerald"
      />
      <TextBlock
        badge="Step 5 - Verify With Your Own Brain"
        title="Common-Sense Self-Test Suite"
        body="Four 1-click tests state what common sense expects first, then prove BAIS agrees on hot calls, spam traps, and blockers."
        position="bottom-right"
        startFrame={300}
        endFrame={565}
        tone="indigo"
      />
    </AbsoluteFill>
  );
};

const PullAwayFinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pullProgress = interpolate(frame, [0, 240], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({ frame: frame - 260, fps, config: { damping: 20, stiffness: 95 } });
  const titleOpacity = interpolate(frame, [250, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardsDim = interpolate(frame, [260, 340], [1, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const deckCards = [
    { src: "shots/02_whatif_spam.png", x: -930, z: -220, rotY: 22, y: 36 },
    { src: "shots/01_deal_brief.png", x: -320, z: 30, rotY: 7, y: -12 },
    { src: "shots/03_custom_csv_xray.png", x: 320, z: 30, rotY: -7, y: -12 },
    { src: "shots/04_quality_proof.png", x: 930, z: -220, rotY: -22, y: 36 },
  ];

  return (
    <AbsoluteFill>
      <AuroraBg accentHue="emerald" />
      <Camera3D
        keyframes={[
          { frame: 0, x: 240, y: -20, z: 420, rotateX: 2, rotateY: -6, rotateZ: 0, scale: 1.55 },
          { frame: 260, x: 0, y: 40, z: -220, rotateX: 11, rotateY: 0, rotateZ: 0, scale: 0.78 },
          { frame: 460, x: 0, y: 110, z: -380, rotateX: 15, rotateY: 0, rotateZ: 0, scale: 0.72 },
        ]}
      >
        <div
          style={{
            position: "relative",
            width: 1920,
            height: 760,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            opacity: cardsDim,
          }}
        >
          {deckCards.map((card, index) => (
            <div
              key={card.src}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                transform: `translate3d(${card.x * pullProgress}px, ${card.y + Math.sin((frame + index * 30) * 0.02) * 8}px, ${card.z * pullProgress}px) rotateY(${card.rotY * pullProgress}deg)`,
              }}
            >
              <DeviceFrame title="BAIS Studio" width={540}>
                <Img src={staticFile(card.src)} style={shotStyle} />
              </DeviceFrame>
            </div>
          ))}
        </div>
      </Camera3D>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Inter, Segoe UI, system-ui, sans-serif",
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translate3d(0, ${interpolate(titleSpring, [0, 1], [35, -35])}px, 0)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "36px 54px",
            borderRadius: 28,
            backgroundColor: "rgba(5, 7, 13, 0.78)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 30px 90px rgba(0, 0, 0, 0.75)",
          }}
        >
          <div
            style={{
              fontSize: 78,
              fontWeight: 850,
              letterSpacing: "-0.035em",
              color: "#f8fafc",
              lineHeight: 1.08,
            }}
          >
            BAIS Studio
          </div>
          <div
            style={{
              marginTop: 16,
              fontSize: 30,
              fontWeight: 600,
              background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Read the committee. Protect the buyer. Win the deal.
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 18,
              color: "#94a3b8",
              fontFamily: "JetBrains Mono, Consolas, monospace",
            }}
          >
            E:\bais-a1-a2-engine\bais.bat  [1] Launch BAIS Studio
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BaisTutorialVideo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.opening}>
        <OpeningScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.brief}>
        <DealBriefScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.spam}>
        <SpamWhatIfScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.csv}>
        <MessyCsvScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.quality}>
        <QualityAndSelfTestScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.finale}>
        <PullAwayFinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
