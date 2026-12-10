import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AuroraBg } from "./components/AuroraBg";
import { Camera3D, DeviceFrame } from "./components/Camera3D";
import { FocusSpotlight } from "./components/FocusSpotlight";
import { InteractiveCursor } from "./components/InteractiveCursor";
import { SubtitleBar } from "./components/SubtitleBar";
import { TextBlock } from "./components/TextBlock";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT, SERIF_FONT } from "./fonts";
import { VOICE_MANIFEST } from "./voiceManifest";

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60;

const TRANSITION_FRAMES = 26;

export const TOTAL_DURATION_FRAMES =
  VOICE_MANIFEST.opening.sceneDurationFrames +
  VOICE_MANIFEST.dealBrief.sceneDurationFrames +
  VOICE_MANIFEST.whatIf.sceneDurationFrames +
  VOICE_MANIFEST.messyCsv.sceneDurationFrames +
  VOICE_MANIFEST.qualityProof.sceneDurationFrames +
  VOICE_MANIFEST.prospectsSelfTest.sceneDurationFrames +
  VOICE_MANIFEST.finale.sceneDurationFrames -
  6 * TRANSITION_FRAMES;

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

const shotStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

interface StageShot {
  readonly startFrame: number;
  readonly src: string;
}

const BlurSwapStage: React.FC<{ readonly stages: readonly StageShot[] }> = ({ stages }) => {
  const frame = useCurrentFrame();

  let activeIdx = 0;
  for (let i = 0; i < stages.length; i++) {
    if (frame >= stages[i].startFrame) {
      activeIdx = i;
    }
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {stages.map((stage, idx) => {
        const isCurrent = idx === activeIdx;
        const isPrevious = idx === activeIdx - 1;
        const transitionStart = stages[activeIdx].startFrame;
        const dt = frame - transitionStart;

        if (!isCurrent && !(isPrevious && activeIdx > 0 && dt >= 0 && dt <= 10)) {
          return null;
        }

        if (isPrevious && activeIdx > 0) {
          const outT = interpolate(dt, [0, 9], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <Img
              key={stage.src + idx}
              src={staticFile(stage.src)}
              style={{
                ...shotStyle,
                position: "absolute",
                inset: 0,
                opacity: 1 - outT,
                filter: outT > 0.02 ? `blur(${(outT * 6).toFixed(2)}px)` : undefined,
              }}
            />
          );
        }

        const inT =
          activeIdx === 0
            ? 1
            : interpolate(dt, [0, 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT_EXPO,
              });
        const settleScale =
          activeIdx === 0
            ? 1
            : interpolate(dt, [0, 16], [1.022, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT_EXPO,
              });
        const blurPx = (1 - inT) * 5;

        return (
          <Img
            key={stage.src + idx}
            src={staticFile(stage.src)}
            style={{
              ...shotStyle,
              position: "absolute",
              inset: 0,
              opacity: inT,
              filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
              transform: `scale(${settleScale})`,
            }}
          />
        );
      })}
    </div>
  );
};

const WordBlurLine: React.FC<{
  readonly text: string;
  readonly startFrame: number;
  readonly stepFrames?: number;
  readonly style?: React.CSSProperties;
}> = ({ text, startFrame, stepFrames = 4, style }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px", ...style }}>
      {words.map((word, idx) => {
        const wStart = startFrame + idx * stepFrames;
        const p = interpolate(frame, [wStart, wStart + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_EXPO,
        });
        const blurPx = (1 - p) * 8;
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              opacity: p,
              filter: blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
              transform: `translate3d(0, ${interpolate(p, [0, 1], [14, 0])}px, 0)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST.opening;

  const phase1Out = interpolate(frame, [720, 755], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });
  const phase2In = interpolate(frame, [755, 790], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const phase2Scale = interpolate(frame, [755, 1480], [1.04, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <AuroraBg accentHue="emerald" />

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 120px",
          opacity: phase1Out,
          filter: phase1Out < 0.99 ? `blur(${((1 - phase1Out) * 6).toFixed(2)}px)` : undefined,
        }}
      >
        <WordBlurLine
          text="B2B sales is not a single-player funnel."
          startFrame={22}
          stepFrames={4}
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 66,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#f8fafc",
          }}
        />
        <div
          style={{
            marginTop: 22,
            fontFamily: SERIF_FONT,
            fontStyle: "italic",
            fontSize: 72,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [295, 325], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
            filter: `blur(${interpolate(frame, [295, 325], [8, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(2)}px)`,
          }}
        >
          Quiet veto holders decide the outcome.
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          opacity: phase2In,
          transform: `scale(${phase2Scale})`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 20px",
            borderRadius: 999,
            border: "1px solid rgba(52, 211, 153, 0.45)",
            backgroundColor: "rgba(52, 211, 153, 0.12)",
            color: "#34d399",
            fontFamily: MONO_FONT,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 22,
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#34d399" }} />
          Full Feature Walkthrough
        </div>
        <WordBlurLine
          text="Meet BAIS Studio"
          startFrame={768}
          stepFrames={5}
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            color: "#f8fafc",
          }}
        />
        <div
          style={{
            marginTop: 22,
            fontFamily: BODY_FONT,
            fontSize: 27,
            fontWeight: 500,
            color: "#94a3b8",
            maxWidth: 940,
            lineHeight: 1.48,
            opacity: interpolate(frame, [800, 835], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
          }}
        >
          Decision-maker mapping, buyer burnout protection, messy CSV cleaning, and 4 verification layers.
        </div>
      </AbsoluteFill>

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const DealBriefScene: React.FC = () => {
  const voice = VOICE_MANIFEST.dealBrief;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <AuroraBg accentHue="emerald" />

      <Camera3D
        keyframes={[
          { frame: 0, cx: 50, cy: 48, scale: 0.94, rotateX: 8, rotateY: -10, rotateZ: -1 },
          { frame: 155, cx: 57.34, cy: 33.23, scale: 1.92, rotateX: 2.5, rotateY: -3, offsetX: -40, offsetY: 15 },
          { frame: 690, cx: 57.34, cy: 33.23, scale: 2.00, rotateX: 2, rotateY: -1, offsetX: -40, offsetY: 15 },
          { frame: 755, cx: 57.34, cy: 18.93, scale: 1.84, rotateX: 3, rotateY: -4, offsetX: -40, offsetY: 20 },
          { frame: 1390, cx: 57.34, cy: 18.93, scale: 1.92, rotateX: 2, rotateY: -2, offsetX: -40, offsetY: 20 },
          { frame: 1465, cx: 57.34, cy: 74.0, scale: 1.80, rotateX: 2, rotateY: 4, offsetX: -80, offsetY: -10 },
          { frame: 2140, cx: 57.34, cy: 74.0, scale: 1.88, rotateX: 1.5, rotateY: 2, offsetX: -80, offsetY: -10 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 1: Deal Brief & Live Work Trace">
          <Img src={staticFile("shots/01_deal_brief.png")} style={shotStyle} />
          <FocusSpotlight
            targets={[
              {
                startFrame: 150,
                endFrame: 695,
                left: 33.6,
                top: 28.8,
                width: 47.4,
                height: 8.8,
                color: "#34d399",
                label: "Live Work Trace: 4 Stages in 251.3 ms",
              },
              {
                startFrame: 710,
                endFrame: 1405,
                left: 33.6,
                top: 8.0,
                width: 47.4,
                height: 21.5,
                color: "#34d399",
                label: "Enricher + A1: Jordan (CISO) & Dana (CFO) Missing",
              },
              {
                startFrame: 1425,
                endFrame: 2145,
                left: 33.6,
                top: 57.5,
                width: 47.4,
                height: 34.0,
                color: "#34d399",
                label: "A2: 96% Momentum | A3: Warm Exec Intro (+45.8pp)",
              },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Stage Trace"
        title="Four Connected Stages"
        body="Enricher, A1 Committee Map, A2 Intent Tracker, and A3 Next-Move Policy run live with exact millisecond timings."
        position="bottom-left"
        startFrame={155}
        endFrame={695}
        tone="emerald"
      />
      <TextBlock
        badge="Module A1 - Power Map"
        title="Spot Missing Veto Holders"
        body="Catches that Jordan in Security and Dana in Finance have zero engagement yet, even when your champion loves the product."
        position="bottom-left"
        startFrame={720}
        endFrame={1405}
        tone="emerald"
      />
      <TextBlock
        badge="Modules A2 & A3"
        title="Momentum & Next Move"
        body="Scores buyer momentum at 96% and prescribes asking Priya for a warm intro while holding price."
        position="top-left"
        startFrame={1430}
        endFrame={2140}
        tone="indigo"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const WhatIfScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST.whatIf;
  const isAfterClick = frame >= 480;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={480} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <AuroraBg accentHue={isAfterClick ? "amber" : "emerald"} />

      <Camera3D
        clickFrames={[480]}
        keyframes={[
          { frame: 0, cx: 51.0, cy: 46.5, scale: 1.48, rotateX: 4, rotateY: 3 },
          { frame: 480, cx: 51.0, cy: 46.5, scale: 1.54, rotateX: 3.5, rotateY: 2 },
          { frame: 630, cx: 57.34, cy: 66.21, scale: 2.02, rotateX: 2, rotateY: 4, offsetX: -120, offsetY: 10 },
          { frame: 1010, cx: 57.34, cy: 66.21, scale: 2.10, rotateX: 1.5, rotateY: 2.5, offsetX: -120, offsetY: 10 },
          { frame: 1070, cx: 57.34, cy: 82.0, scale: 1.82, rotateX: 2, rotateY: -3, offsetX: -110, offsetY: -10 },
          { frame: 1580, cx: 57.34, cy: 82.0, scale: 1.90, rotateX: 1.5, rotateY: -1.5, offsetX: -110, offsetY: -10 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Common-Sense What-If Simulation">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/01_deal_brief.png" },
              { startFrame: 480, src: "shots/02_whatif_spam.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 350,
                endFrame: 479,
                left: 44.8,
                top: 44.4,
                width: 11.0,
                height: 4.4,
                color: "#fbbf24",
                label: "Click What-If: 3 Unanswered Emails",
              },
              {
                startFrame: 625,
                endFrame: 1015,
                left: 33.6,
                top: 61.3,
                width: 47.4,
                height: 9.8,
                color: "#fbbf24",
                label: "Intent Plunges 96% -> 12% (-84 pts)",
              },
              {
                startFrame: 1030,
                endFrame: 1575,
                left: 33.6,
                top: 72.0,
                width: 47.4,
                height: 26.0,
                color: "#34d399",
                label: "Discount Blocked | 3-Day Cooldown",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={240}
            visibleUntil={545}
            waypoints={[
              { frame: 240, x: 104, y: 26 },
              { frame: 430, x: 50.26, y: 46.66, arc: -8 },
              { frame: 515, x: 50.26, y: 46.66 },
            ]}
            clicks={[{ frame: 480, color: "#fbbf24" }]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="What-If Burnout Test"
        title="Simulate Before Sending"
        body="Click any scenario to test common sense live: 3 unanswered emails in a row drops buyer intent from 96% to 12%."
        position="top-left"
        startFrame={35}
        endFrame={1015}
        tone="amber"
      />
      <TextBlock
        badge="Automatic Guardrail"
        title="Waste Discounts Blocked"
        body="BAIS verifies the drop matches common sense, refuses to panic-discount, and switches to a 3-day cooldown."
        position="top-left"
        startFrame={1025}
        endFrame={1570}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const MessyCsvScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST.messyCsv;
  const isCsvScored = frame >= 790;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={460} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={790} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <AuroraBg accentHue={isCsvScored ? "emerald" : "indigo"} />

      <Camera3D
        clickFrames={[460, 790]}
        keyframes={[
          { frame: 0, cx: 48, cy: 14, scale: 1.25, rotateX: 5, rotateY: -6 },
          { frame: 440, cx: 45.08, cy: 10.0, scale: 1.56, rotateX: 4, rotateY: -5 },
          { frame: 550, cx: 32.0, cy: 47.0, scale: 1.48, rotateX: 3, rotateY: -6, offsetX: -40 },
          { frame: 790, cx: 32.0, cy: 47.0, scale: 1.54, rotateX: 2.5, rotateY: -4, offsetX: -40 },
          { frame: 910, cx: 66.25, cy: 34.02, scale: 1.98, rotateX: 3, rotateY: 5, offsetX: -140 },
          { frame: 1770, cx: 66.25, cy: 34.02, scale: 2.08, rotateX: 2, rotateY: 3, offsetX: -140 },
          { frame: 1835, cx: 66.25, cy: 61.92, scale: 2.05, rotateX: 2, rotateY: -4, offsetX: -140 },
          { frame: 2240, cx: 66.25, cy: 61.92, scale: 2.12, rotateX: 1.5, rotateY: -2, offsetX: -140 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 2: Custom & Messy CSV X-Ray">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/02_whatif_spam.png" },
              { startFrame: 460, src: "shots/03a_csv_before.png" },
              { startFrame: 790, src: "shots/03_custom_csv_xray.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 320,
                endFrame: 459,
                left: 41.2,
                top: 1.3,
                width: 7.8,
                height: 3.7,
                color: "#818cf8",
                label: "Open Custom & CSV",
              },
              {
                startFrame: 630,
                endFrame: 789,
                left: 20.1,
                top: 56.6,
                width: 10.6,
                height: 4.8,
                color: "#818cf8",
                label: "Click Clean CSV & Run Pipeline",
              },
              {
                startFrame: 900,
                endFrame: 1790,
                left: 51.3,
                top: 18.4,
                width: 29.8,
                height: 31.2,
                color: "#34d399",
                label: "X-Ray: 10 Raw -> 7 Clean | 25% Missing",
              },
              {
                startFrame: 1810,
                endFrame: 2245,
                left: 51.3,
                top: 50.0,
                width: 29.8,
                height: 23.8,
                color: "#34d399",
                label: "Scored in 110.1 ms -> Action Verdict",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={240}
            visibleUntil={860}
            waypoints={[
              { frame: 240, x: -6, y: 18 },
              { frame: 410, x: 45.08, y: 3.15, arc: -4 },
              { frame: 490, x: 45.08, y: 3.15 },
              { frame: 730, x: 25.43, y: 59.06, arc: 8 },
              { frame: 820, x: 25.43, y: 59.06 },
            ]}
            clicks={[
              { frame: 460, color: "#818cf8" },
              { frame: 790, color: "#34d399" },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 1 - Messy CRM Input"
        title="Drop Any Raw CSV Dump"
        body="Handles messy column headers, duplicate lines, blank rows, bad dates, and extra CRM notes without crashing."
        position="bottom-right"
        startFrame={470}
        endFrame={860}
        tone="indigo"
      />
      <TextBlock
        badge="Data Complexity X-Ray"
        title="10 Raw Rows -> 7 Clean Rows"
        body="Shows exact counts: 1 duplicate dropped, 1 invalid date quarantined, 25% missing cells, 4 people and 6 events."
        position="bottom-left"
        startFrame={895}
        endFrame={1795}
        tone="emerald"
      />
      <TextBlock
        badge="110.1 ms Pipeline Verdict"
        title="Instant Actionable Brief"
        body="Flags 3 unanswered messages, pauses outreach for 3 days, and recommends a warm executive introduction."
        position="top-left"
        startFrame={1805}
        endFrame={2240}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const QualityProofScene: React.FC = () => {
  const voice = VOICE_MANIFEST.qualityProof;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={250} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <AuroraBg accentHue="emerald" />

      <Camera3D
        clickFrames={[250]}
        keyframes={[
          { frame: 0, cx: 51.98, cy: 12.0, scale: 1.48, rotateX: 4, rotateY: -5 },
          { frame: 360, cx: 50.0, cy: 30.0, scale: 1.56, rotateX: 3, rotateY: 0 },
          { frame: 720, cx: 50.0, cy: 56.0, scale: 1.58, rotateX: 2.5, rotateY: 0 },
          { frame: 1280, cx: 50.0, cy: 56.0, scale: 1.62, rotateX: 2, rotateY: 0 },
          { frame: 1360, cx: 50.0, cy: 74.0, scale: 1.72, rotateX: 2, rotateY: 2, offsetY: 20 },
          { frame: 2260, cx: 50.0, cy: 74.0, scale: 1.80, rotateX: 1.5, rotateY: -2, offsetY: 20 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 3: Quality, Verification & Empirical Proof">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/03_custom_csv_xray.png" },
              { startFrame: 250, src: "shots/04_quality_proof.png" },
              { startFrame: 1310, src: "shots/08_proof_benchmarks.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 130,
                endFrame: 249,
                left: 48.0,
                top: 1.3,
                width: 7.9,
                height: 3.7,
                color: "#34d399",
                label: "Open Quality & Proof",
              },
              {
                startFrame: 350,
                endFrame: 690,
                left: 19.0,
                top: 20.8,
                width: 62.0,
                height: 16.0,
                color: "#34d399",
                label: "Connected Modules: Enricher, A1, A2, A3, B1",
              },
              {
                startFrame: 700,
                endFrame: 1295,
                left: 19.0,
                top: 38.0,
                width: 62.0,
                height: 39.5,
                color: "#818cf8",
                label: "4 Independent Verification Layers",
              },
              {
                startFrame: 1340,
                endFrame: 2260,
                left: 19.2,
                top: 61.0,
                width: 61.6,
                height: 34.5,
                color: "#34d399",
                label: "517K Email Threads (3.8x) | 448 B2B Deals (4.0x)",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={100}
            visibleUntil={310}
            waypoints={[
              { frame: 100, x: -6, y: 15 },
              { frame: 210, x: 51.98, y: 3.15, arc: -4 },
              { frame: 280, x: 51.98, y: 3.15 },
            ]}
            clicks={[{ frame: 250, color: "#34d399" }]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Verification Layers"
        title="Four Ways BAIS Proves Accuracy"
        body="Time-split offline proof (zero future leakage), common-sense checks, live Brier grading, and shadow-mode logs."
        position="bottom-left"
        startFrame={355}
        endFrame={1295}
        tone="indigo"
      />
      <TextBlock
        badge="Empirical Datasets"
        title="Measured From Real Deals"
        body="Reply rates collapse 3.8x after repeated unanswered emails; win rates jump 4.0x when procurement and budget engage."
        position="top-left"
        startFrame={1335}
        endFrame={2260}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const ProspectsSelfTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST.prospectsSelfTest;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={110} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={760} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={1240} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={1265} durationInFrames={50}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.25} />
      </Sequence>

      <AuroraBg accentHue={frame >= 760 && frame < 1240 ? "indigo" : "emerald"} />

      <Camera3D
        clickFrames={[110, 760, 1240]}
        keyframes={[
          { frame: 0, cx: 58.77, cy: 12.0, scale: 1.48, rotateX: 4, rotateY: -4 },
          { frame: 180, cx: 50.0, cy: 39.0, scale: 1.62, rotateX: 3, rotateY: 0 },
          { frame: 660, cx: 50.0, cy: 39.0, scale: 1.70, rotateX: 2.5, rotateY: 0 },
          { frame: 740, cx: 64.55, cy: 12.0, scale: 1.48, rotateX: 4, rotateY: 4 },
          { frame: 980, cx: 63.0, cy: 28.0, scale: 1.80, rotateX: 3, rotateY: 4, offsetX: -70, offsetY: 15 },
          { frame: 1240, cx: 63.0, cy: 28.0, scale: 1.86, rotateX: 2.5, rotateY: 3, offsetX: -70, offsetY: 15 },
          { frame: 1320, cx: 57.34, cy: 14.5, scale: 1.92, rotateX: 2, rotateY: -4, offsetY: 35 },
          { frame: 1810, cx: 57.34, cy: 14.5, scale: 2.00, rotateX: 1.5, rotateY: -2, offsetY: 35 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tabs 4 & 5: Prospects & Self-Test Verification">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/08_proof_benchmarks.png" },
              { startFrame: 110, src: "shots/07_prospects_tab.png" },
              { startFrame: 760, src: "shots/05_selftest_grid.png" },
              { startFrame: 1240, src: "shots/06_selftest_passed.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 30,
                endFrame: 109,
                left: 55.0,
                top: 1.3,
                width: 7.5,
                height: 3.7,
                color: "#34d399",
                label: "Open Prospects",
              },
              {
                startFrame: 150,
                endFrame: 665,
                left: 20.2,
                top: 24.0,
                width: 59.6,
                height: 36.0,
                color: "#34d399",
                label: "168 Public SaaS Accounts | 1-Click Score",
              },
              {
                startFrame: 685,
                endFrame: 759,
                left: 61.6,
                top: 1.3,
                width: 5.9,
                height: 3.7,
                color: "#818cf8",
                label: "Open Self-Test",
              },
              {
                startFrame: 960,
                endFrame: 1239,
                left: 50.0,
                top: 18.4,
                width: 31.0,
                height: 19.5,
                color: "#818cf8",
                label: "Test 2: Click Run This Test",
              },
              {
                startFrame: 1275,
                endFrame: 1810,
                left: 33.5,
                top: 8.0,
                width: 47.7,
                height: 11.2,
                color: "#34d399",
                label: "PASS: BAIS Agrees With Common Sense",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={15}
            visibleUntil={1310}
            waypoints={[
              { frame: 15, x: -6, y: 12 },
              { frame: 85, x: 58.77, y: 3.15, arc: -4 },
              { frame: 145, x: 58.77, y: 3.15 },
              { frame: 690, x: 61.0, y: 12.0, arc: 4 },
              { frame: 735, x: 64.55, y: 3.15, arc: -3 },
              { frame: 810, x: 64.55, y: 3.15 },
              { frame: 1160, x: 54.36, y: 33.43, arc: 8 },
              { frame: 1280, x: 54.36, y: 33.43 },
            ]}
            clicks={[
              { frame: 110, color: "#34d399" },
              { frame: 760, color: "#818cf8" },
              { frame: 1240, color: "#34d399" },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Tab 4 - Prospects"
        title="Score Real Accounts in 1 Click"
        body="Public pricing, category, likely rivals, and verified portal links ready to test against BAIS immediately."
        position="bottom-left"
        startFrame={135}
        endFrame={675}
        tone="emerald"
      />
      <TextBlock
        badge="Tab 5 - Self-Test"
        title="Verify With Your Own Brain"
        body="Each test states what common sense expects first. Click Run this test on The spam trap."
        position="bottom-left"
        startFrame={780}
        endFrame={1245}
        tone="indigo"
      />
      <TextBlock
        badge="Live Self-Test Result"
        title="Common Sense Confirmed"
        body="Buyer intent drops to 1%, automated outreach pauses, and panic discounts stay blocked."
        position="bottom-right"
        startFrame={1265}
        endFrame={1810}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const PullAwayFinaleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST.finale;

  const pullProgress = interpolate(frame, [0, 340], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const titleIn = interpolate(frame, [450, 505], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const cardsDim = interpolate(frame, [450, 550], [1, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  const deckCards = [
    { src: "shots/02_whatif_spam.png", x: -930, z: -220, rotY: 22, y: 36 },
    { src: "shots/01_deal_brief.png", x: -320, z: 30, rotY: 7, y: -12 },
    { src: "shots/03_custom_csv_xray.png", x: 320, z: 30, rotY: -7, y: -12 },
    { src: "shots/06_selftest_passed.png", x: 930, z: -220, rotY: -22, y: 36 },
  ];

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <AuroraBg accentHue="emerald" />

      <Camera3D
        keyframes={[
          { frame: 0, cx: 56, cy: 48, scale: 1.48, rotateX: 2, rotateY: -5 },
          { frame: 380, cx: 50, cy: 50, scale: 0.78, rotateX: 11, rotateY: 0, offsetY: 35 },
          { frame: 910, cx: 50, cy: 50, scale: 0.72, rotateX: 15, rotateY: 0, offsetY: 95 },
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
          textAlign: "center",
          opacity: titleIn,
          filter: titleIn < 0.99 ? `blur(${((1 - titleIn) * 6).toFixed(2)}px)` : undefined,
          transform: `translate3d(0, ${interpolate(titleIn, [0, 1], [24, -28])}px, 0)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "36px 56px",
            borderRadius: 28,
            backgroundColor: "rgba(5, 7, 13, 0.86)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            boxShadow: "0 30px 90px rgba(0, 0, 0, 0.78)",
          }}
        >
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 78,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              color: "#f8fafc",
              lineHeight: 1.08,
            }}
          >
            BAIS Studio
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: SERIF_FONT,
              fontStyle: "italic",
              fontSize: 38,
              fontWeight: 400,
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
              fontSize: 17,
              color: "#94a3b8",
              fontFamily: MONO_FONT,
            }}
          >
            E:\bais-a1-a2-engine\bais.bat  [1] Launch BAIS Studio
          </div>
        </div>
      </AbsoluteFill>

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

export const BaisTutorialVideo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.opening.sceneDurationFrames}>
        <OpeningScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.dealBrief.sceneDurationFrames}>
        <DealBriefScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.whatIf.sceneDurationFrames}>
        <WhatIfScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.messyCsv.sceneDurationFrames}>
        <MessyCsvScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.qualityProof.sceneDurationFrames}>
        <QualityProofScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.prospectsSelfTest.sceneDurationFrames}>
        <ProspectsSelfTestScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST.finale.sceneDurationFrames}>
        <PullAwayFinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
