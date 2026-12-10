import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AuroraBg } from "./components/AuroraBg";
import { Camera3D, DeviceFrame } from "./components/Camera3D";
import { FocusSpotlight } from "./components/FocusSpotlight";
import { InteractiveCursor } from "./components/InteractiveCursor";
import { TextBlock } from "./components/TextBlock";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT, SERIF_FONT } from "./fonts";

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60;

const TRANSITION_FRAMES = 26;
const SCENE_DURATIONS = {
  opening: 360,
  briefAndWhatIf: 744,
  messyCsv: 744,
  qualityAndSelfTest: 744,
  finale: 420,
};

export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.opening +
  SCENE_DURATIONS.briefAndWhatIf +
  SCENE_DURATIONS.messyCsv +
  SCENE_DURATIONS.qualityAndSelfTest +
  SCENE_DURATIONS.finale -
  4 * TRANSITION_FRAMES;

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

  const phase1Out = interpolate(frame, [110, 128], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });
  const phase2In = interpolate(frame, [128, 156], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const phase2Scale = interpolate(frame, [128, 350], [1.04, 0.98], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    output: "perceptual-scale",
  });

  return (
    <AbsoluteFill>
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
          text="B2B sales is not a simple funnel."
          startFrame={10}
          stepFrames={4}
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 68,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#f8fafc",
          }}
        />
        <div
          style={{
            marginTop: 18,
            fontFamily: SERIF_FONT,
            fontStyle: "italic",
            fontSize: 74,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [52, 74], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
            filter: `blur(${interpolate(frame, [52, 74], [8, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(2)}px)`,
          }}
        >
          It is a multiplayer game.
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
          Interactive Walkthrough
        </div>
        <WordBlurLine
          text="Meet BAIS Studio"
          startFrame={136}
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
            maxWidth: 920,
            lineHeight: 1.48,
            opacity: interpolate(frame, [158, 184], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
          }}
        >
          Spot missing decision-makers, catch buyer burnout early, clean messy CSVs, and verify every recommendation.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const DealBriefAndWhatIfScene: React.FC = () => {
  const frame = useCurrentFrame();
  const isAfterClick = frame >= 390;

  return (
    <AbsoluteFill>
      <AuroraBg accentHue={isAfterClick ? "amber" : "emerald"} />
      <Camera3D
        clickFrames={[390]}
        keyframes={[
          { frame: 0, cx: 50, cy: 48, scale: 0.94, rotateX: 8, rotateY: -10, rotateZ: -1 },
          { frame: 65, cx: 57.34, cy: 23.0, scale: 1.76, rotateX: 3, rotateY: -4, offsetX: -50, offsetY: 20 },
          { frame: 215, cx: 57.34, cy: 23.0, scale: 1.84, rotateX: 2.5, rotateY: -2, offsetX: -50, offsetY: 20 },
          { frame: 310, cx: 51.0, cy: 46.5, scale: 1.44, rotateX: 4, rotateY: 3 },
          { frame: 390, cx: 51.0, cy: 46.5, scale: 1.48, rotateX: 3.5, rotateY: 2.5 },
          { frame: 470, cx: 57.34, cy: 72.0, scale: 1.78, rotateX: 2, rotateY: 4, offsetX: -110, offsetY: 15 },
          { frame: 720, cx: 57.34, cy: 72.0, scale: 1.86, rotateX: 1.5, rotateY: 2, offsetX: -110, offsetY: 15 },
        ]}
      >
        <DeviceFrame title={isAfterClick ? "BAIS Studio - What-If Simulation" : "BAIS Studio - Tab 1: Deal Brief"}>
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/01_deal_brief.png" },
              { startFrame: 390, src: "shots/02_whatif_spam.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 50,
                endFrame: 220,
                left: 33.4,
                top: 8.0,
                width: 47.8,
                height: 29.5,
                color: "#34d399",
                label: "A1 Power Map + Live Trace (251 ms)",
              },
              {
                startFrame: 315,
                endFrame: 389,
                left: 44.8,
                top: 44.4,
                width: 11.0,
                height: 4.4,
                color: "#fbbf24",
                label: "Click What-If Test",
              },
              {
                startFrame: 425,
                endFrame: 725,
                left: 33.5,
                top: 61.2,
                width: 47.6,
                height: 29.5,
                color: "#fbbf24",
                label: "Intent 96% -> 12% | Brake Triggered",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={205}
            visibleUntil={435}
            waypoints={[
              { frame: 205, x: 104, y: 24 },
              { frame: 350, x: 50.26, y: 46.66, arc: -8 },
              { frame: 410, x: 50.26, y: 46.66 },
            ]}
            clicks={[{ frame: 390, color: "#fbbf24" }]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Sub-Shot 1 - Deal Brief"
        title="Spot Missing Veto Holders"
        body="Reads the thread in 251 ms across Enrich -> A1 -> A2 -> A3, catching Jordan (CISO) and Dana (CFO) missing."
        position="bottom-left"
        startFrame={35}
        endFrame={225}
        tone="emerald"
      />
      <TextBlock
        badge="Sub-Shot 2 - Live What-If"
        title="Click 3 Unanswered Emails"
        body="Watch what happens when a rep keeps pushing: intent plunges 96% to 12% (-84 pts) and BAIS blocks discounting."
        position="top-left"
        startFrame={395}
        endFrame={730}
        tone="amber"
      />
    </AbsoluteFill>
  );
};

const MessyCsvScene: React.FC = () => {
  const frame = useCurrentFrame();
  const isCsvScored = frame >= 315;

  return (
    <AbsoluteFill>
      <AuroraBg accentHue={isCsvScored ? "emerald" : "indigo"} />
      <Camera3D
        clickFrames={[125, 315]}
        keyframes={[
          { frame: 0, cx: 50, cy: 20, scale: 1.15, rotateX: 5, rotateY: -6 },
          { frame: 75, cx: 45.08, cy: 12.0, scale: 1.56, rotateX: 4, rotateY: -5 },
          { frame: 210, cx: 32.0, cy: 47.0, scale: 1.46, rotateX: 3, rotateY: -6, offsetX: -40 },
          { frame: 315, cx: 32.0, cy: 47.0, scale: 1.50, rotateX: 3, rotateY: -5, offsetX: -40 },
          { frame: 405, cx: 66.25, cy: 34.02, scale: 1.98, rotateX: 3, rotateY: 5, offsetX: -150 },
          { frame: 535, cx: 66.25, cy: 34.02, scale: 2.06, rotateX: 2.5, rotateY: 3.5, offsetX: -150 },
          { frame: 615, cx: 66.25, cy: 61.92, scale: 2.04, rotateX: 2, rotateY: -4, offsetX: -150 },
          { frame: 725, cx: 66.25, cy: 61.92, scale: 2.12, rotateX: 1.5, rotateY: -2, offsetX: -150 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 2: Custom & Messy CSV X-Ray">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/01_deal_brief.png" },
              { startFrame: 125, src: "shots/03a_csv_before.png" },
              { startFrame: 315, src: "shots/03_custom_csv_xray.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 45,
                endFrame: 124,
                left: 41.2,
                top: 1.3,
                width: 7.8,
                height: 3.7,
                color: "#818cf8",
                label: "Open Custom & CSV",
              },
              {
                startFrame: 225,
                endFrame: 314,
                left: 20.1,
                top: 56.6,
                width: 10.6,
                height: 4.8,
                color: "#818cf8",
                label: "Click Clean CSV & Run",
              },
              {
                startFrame: 350,
                endFrame: 545,
                left: 51.3,
                top: 18.4,
                width: 29.8,
                height: 31.2,
                color: "#34d399",
                label: "Complexity X-Ray: 10 Raw -> 7 Clean",
              },
              {
                startFrame: 565,
                endFrame: 730,
                left: 51.3,
                top: 50.0,
                width: 29.8,
                height: 23.8,
                color: "#34d399",
                label: "Scored in 110.1 ms",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={8}
            visibleUntil={365}
            waypoints={[
              { frame: 8, x: -6, y: 18 },
              { frame: 90, x: 45.08, y: 3.15, arc: -4 },
              { frame: 140, x: 45.08, y: 3.15 },
              { frame: 270, x: 25.43, y: 59.06, arc: 8 },
              { frame: 335, x: 25.43, y: 59.06 },
            ]}
            clicks={[
              { frame: 125, color: "#818cf8" },
              { frame: 315, color: "#34d399" },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Step 1 - Messy CRM Input"
        title="Drop Any Raw CSV Export"
        body="Click Clean CSV & Run on raw CRM data with weird headers, duplicates, blank rows, and broken dates."
        position="bottom-right"
        startFrame={135}
        endFrame={325}
        tone="indigo"
      />
      <TextBlock
        badge="Sub-Shot 3 - Cleaning X-Ray"
        title="10 Raw Rows -> 7 Clean Rows"
        body="See exact data complexity: 1 dupe dropped, 1 bad date quarantined, 25% missing cells, 4 people & 6 events."
        position="bottom-left"
        startFrame={330}
        endFrame={550}
        tone="emerald"
      />
      <TextBlock
        badge="Sub-Shot 4 - Live Verdict"
        title="Instant Action in 110.1 ms"
        body="BAIS flags 3 unanswered messages, pauses outreach for 3 days, and prescribes a warm exec intro."
        position="top-left"
        startFrame={555}
        endFrame={735}
        tone="emerald"
      />
    </AbsoluteFill>
  );
};

const QualityAndSelfTestScene: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <AuroraBg accentHue={frame >= 355 && frame < 505 ? "indigo" : "emerald"} />
      <Camera3D
        clickFrames={[75, 355, 505]}
        keyframes={[
          { frame: 0, cx: 51.98, cy: 12.0, scale: 1.48, rotateX: 4, rotateY: -5 },
          { frame: 125, cx: 50.0, cy: 48.0, scale: 1.52, rotateX: 3, rotateY: 0, offsetY: -20 },
          { frame: 275, cx: 50.0, cy: 48.0, scale: 1.58, rotateX: 2.5, rotateY: 0, offsetY: -20 },
          { frame: 345, cx: 64.55, cy: 14.0, scale: 1.48, rotateX: 4, rotateY: 4 },
          { frame: 435, cx: 62.0, cy: 28.0, scale: 1.80, rotateX: 3, rotateY: 4, offsetX: -80, offsetY: 15 },
          { frame: 505, cx: 62.0, cy: 28.0, scale: 1.86, rotateX: 2.5, rotateY: 3, offsetX: -80, offsetY: 15 },
          { frame: 565, cx: 57.34, cy: 14.5, scale: 1.90, rotateX: 2, rotateY: -4, offsetY: 35 },
          { frame: 725, cx: 57.34, cy: 14.5, scale: 1.98, rotateX: 1.5, rotateY: -2, offsetY: 35 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Quality & Self-Test Verification">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/03_custom_csv_xray.png" },
              { startFrame: 75, src: "shots/04_quality_proof.png" },
              { startFrame: 355, src: "shots/05_selftest_grid.png" },
              { startFrame: 505, src: "shots/06_selftest_passed.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 20,
                endFrame: 74,
                left: 48.0,
                top: 1.3,
                width: 7.9,
                height: 3.7,
                color: "#34d399",
                label: "Open Quality & Proof",
              },
              {
                startFrame: 100,
                endFrame: 295,
                left: 19.0,
                top: 20.8,
                width: 62.0,
                height: 56.5,
                color: "#34d399",
                label: "Connected Modules + 4 Verification Layers",
              },
              {
                startFrame: 305,
                endFrame: 354,
                left: 61.6,
                top: 1.3,
                width: 5.9,
                height: 3.7,
                color: "#818cf8",
                label: "Open Self-Test",
              },
              {
                startFrame: 395,
                endFrame: 504,
                left: 50.0,
                top: 18.4,
                width: 31.0,
                height: 19.5,
                color: "#818cf8",
                label: "Test 2: Run The Spam Trap",
              },
              {
                startFrame: 530,
                endFrame: 730,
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
            visibleFrom={6}
            visibleUntil={545}
            waypoints={[
              { frame: 6, x: -6, y: 15 },
              { frame: 55, x: 51.98, y: 3.15, arc: -4 },
              { frame: 110, x: 51.98, y: 3.15 },
              { frame: 295, x: 58.0, y: 14.0, arc: 5 },
              { frame: 335, x: 64.55, y: 3.15, arc: -3 },
              { frame: 375, x: 64.55, y: 3.15 },
              { frame: 465, x: 54.36, y: 33.43, arc: 7 },
              { frame: 525, x: 54.36, y: 33.43 },
            ]}
            clicks={[
              { frame: 75, color: "#34d399" },
              { frame: 355, color: "#818cf8" },
              { frame: 505, color: "#34d399" },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Sub-Shot 5 - Quality Proof"
        title="4 Independent Check Layers"
        body="Live module health, time-split held-out tests, real Brier outcome grading, and shadow-mode audit logs."
        position="bottom-left"
        startFrame={85}
        endFrame={315}
        tone="emerald"
      />
      <TextBlock
        badge="Step 2 - Click Self-Test"
        title="Verify With Your Own Brain"
        body="Click Run this test on The spam trap: common sense says BAIS must pause outreach after 5 unanswered emails."
        position="bottom-left"
        startFrame={360}
        endFrame={508}
        tone="indigo"
      />
      <TextBlock
        badge="Sub-Shot 6 - Live Result"
        title="Common Sense Confirmed"
        body="BAIS agrees with common sense immediately: buyer intent drops to 1%, outreach pauses, and discounts stay blocked."
        position="bottom-right"
        startFrame={515}
        endFrame={735}
        tone="emerald"
      />
    </AbsoluteFill>
  );
};

const PullAwayFinaleScene: React.FC = () => {
  const frame = useCurrentFrame();

  const pullProgress = interpolate(frame, [0, 210], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const titleIn = interpolate(frame, [215, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const cardsDim = interpolate(frame, [215, 295], [1, 0.34], {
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
      <AuroraBg accentHue="emerald" />
      <Camera3D
        keyframes={[
          { frame: 0, cx: 56, cy: 48, scale: 1.48, rotateX: 2, rotateY: -5 },
          { frame: 220, cx: 50, cy: 50, scale: 0.78, rotateX: 11, rotateY: 0, offsetY: 35 },
          { frame: 410, cx: 50, cy: 50, scale: 0.72, rotateX: 15, rotateY: 0, offsetY: 95 },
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
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.briefAndWhatIf}>
        <DealBriefAndWhatIfScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.messyCsv}>
        <MessyCsvScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.qualityAndSelfTest}>
        <QualityAndSelfTestScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.finale}>
        <PullAwayFinaleScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
