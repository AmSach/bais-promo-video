import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AuroraBg } from "./components/AuroraBg";
import { Camera3D, DeviceFrame, focusCameraAt } from "./components/Camera3D";
import { FocusSpotlight } from "./components/FocusSpotlight";
import { InteractiveCursor } from "./components/InteractiveCursor";
import { TextBlock } from "./components/TextBlock";
import { BODY_FONT, DISPLAY_FONT, MONO_FONT } from "./fonts";

export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 60;

const TRANSITION_FRAMES = 24;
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

const shotStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  display: "block",
};

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Spring = spring({ frame: frame - 10, fps, config: { damping: 22, stiffness: 115 } });
  const line2Spring = spring({ frame: frame - 55, fps, config: { damping: 22, stiffness: 115 } });
  const brandSpring = spring({ frame: frame - 135, fps, config: { damping: 18, stiffness: 100 } });

  const zoomOutScale = interpolate(frame, [135, 345], [1.05, 0.96], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phase1Opacity = interpolate(frame, [105, 135], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phase2Opacity = interpolate(frame, [135, 165], [0, 1], {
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
          fontFamily: DISPLAY_FONT,
          textAlign: "center",
          padding: "0 120px",
          opacity: phase1Opacity,
        }}
      >
        <div
          style={{
            fontSize: 70,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: "#f8fafc",
            transform: `translate3d(0, ${interpolate(line1Spring, [0, 1], [34, 0])}px, 0)`,
            opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          B2B sales is not a simple funnel.
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 58,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            transform: `translate3d(0, ${interpolate(line2Spring, [0, 1], [30, 0])}px, 0)`,
            opacity: interpolate(frame, [55, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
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
            fontFamily: MONO_FONT,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 24,
            transform: `translate3d(0, ${interpolate(brandSpring, [0, 1], [28, 0])}px, 0)`,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: "#34d399" }} />
          Interactive Walkthrough
        </div>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.04,
            color: "#f8fafc",
            transform: `translate3d(0, ${interpolate(brandSpring, [0, 1], [32, 0])}px, 0)`,
          }}
        >
          Meet BAIS Studio
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: BODY_FONT,
            fontSize: 28,
            fontWeight: 500,
            color: "#94a3b8",
            maxWidth: 940,
            lineHeight: 1.45,
          }}
        >
          Spot missing decision-makers, catch buyer burnout early, clean messy CSVs, and click to test common sense live.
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
        keyframes={[
          { frame: 0, x: 90, y: 40, z: -180, rotateX: 9, rotateY: -12, rotateZ: -1, scale: 0.92 },
          focusCameraAt(65, 57.34, 23.0, 1.78, 3, -4, 0, -50, 20),
          focusCameraAt(210, 57.34, 23.0, 1.78, 3, -3, 0, -50, 20),
          focusCameraAt(310, 51.0, 46.5, 1.44, 4, 3, 0, 0, 0),
          focusCameraAt(390, 51.0, 46.5, 1.44, 4, 3, 0, 0, 0),
          focusCameraAt(465, 57.34, 72.0, 1.82, 2, 4, 0, -110, 15),
          focusCameraAt(710, 57.34, 72.0, 1.82, 2, 3, 0, -110, 15),
        ]}
      >
        <DeviceFrame title={isAfterClick ? "BAIS Studio - What-If Simulation" : "BAIS Studio - Tab 1: Deal Brief"}>
          <Img
            src={staticFile(isAfterClick ? "shots/02_whatif_spam.png" : "shots/01_deal_brief.png")}
            style={shotStyle}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 50,
                endFrame: 215,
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
            visibleFrom={220}
            visibleUntil={435}
            waypoints={[
              { frame: 220, x: 68, y: 20 },
              { frame: 350, x: 50.26, y: 46.66 },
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
        endFrame={220}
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
  const isCustomTab = frame >= 125;
  const isCsvScored = frame >= 315;
  const shotPath = !isCustomTab
    ? "shots/01_deal_brief.png"
    : !isCsvScored
      ? "shots/03a_csv_before.png"
      : "shots/03_custom_csv_xray.png";

  return (
    <AbsoluteFill>
      <AuroraBg accentHue={isCsvScored ? "emerald" : "indigo"} />
      <Camera3D
        keyframes={[
          { frame: 0, x: 0, y: 80, z: -120, rotateX: 5, rotateY: -6, rotateZ: 0, scale: 1.15 },
          focusCameraAt(75, 45.08, 12.0, 1.56, 4, -5, 0, 0, 0),
          focusCameraAt(210, 32.0, 47.0, 1.46, 3, -6, 0, -40, 0),
          focusCameraAt(315, 32.0, 47.0, 1.46, 3, -6, 0, -40, 0),
          focusCameraAt(405, 66.25, 34.02, 2.02, 3, 5, 0, -150, 0),
          focusCameraAt(535, 66.25, 34.02, 2.02, 3, 4, 0, -150, 0),
          focusCameraAt(615, 66.25, 61.92, 2.08, 2, -4, 0, -150, 0),
          focusCameraAt(725, 66.25, 61.92, 2.08, 2, -3, 0, -150, 0),
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 2: Custom & Messy CSV X-Ray">
          <Img src={staticFile(shotPath)} style={shotStyle} />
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
            visibleFrom={15}
            visibleUntil={365}
            waypoints={[
              { frame: 15, x: 39.02, y: 12.0 },
              { frame: 90, x: 45.08, y: 3.15 },
              { frame: 140, x: 45.08, y: 3.15 },
              { frame: 270, x: 25.43, y: 59.06 },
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
  const tabState =
    frame < 75
      ? "shots/03_custom_csv_xray.png"
      : frame < 355
        ? "shots/04_quality_proof.png"
        : frame < 505
          ? "shots/05_selftest_grid.png"
          : "shots/06_selftest_passed.png";

  return (
    <AbsoluteFill>
      <AuroraBg accentHue={frame >= 355 && frame < 505 ? "indigo" : "emerald"} />
      <Camera3D
        keyframes={[
          focusCameraAt(0, 51.98, 12.0, 1.48, 4, -5, 0, 0, 0),
          focusCameraAt(125, 50.0, 48.0, 1.54, 3, 0, 0, 0, -20),
          focusCameraAt(275, 50.0, 48.0, 1.54, 3, 0, 0, 0, -20),
          focusCameraAt(345, 64.55, 14.0, 1.48, 4, 4, 0, 0, 0),
          focusCameraAt(435, 62.0, 28.0, 1.82, 3, 4, 0, -80, 15),
          focusCameraAt(505, 62.0, 28.0, 1.82, 3, 4, 0, -80, 15),
          focusCameraAt(565, 57.34, 14.5, 1.92, 2, -4, 0, 0, 35),
          focusCameraAt(725, 57.34, 14.5, 1.92, 2, -3, 0, 0, 35),
        ]}
      >
        <DeviceFrame title="BAIS Studio - Quality & Self-Test Verification">
          <Img src={staticFile(tabState)} style={shotStyle} />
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
            visibleFrom={10}
            visibleUntil={545}
            waypoints={[
              { frame: 10, x: 45.08, y: 12.0 },
              { frame: 55, x: 51.98, y: 3.15 },
              { frame: 110, x: 51.98, y: 3.15 },
              { frame: 295, x: 58.0, y: 14.0 },
              { frame: 335, x: 64.55, y: 3.15 },
              { frame: 375, x: 64.55, y: 3.15 },
              { frame: 465, x: 54.36, y: 33.43 },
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
  const { fps } = useVideoConfig();

  const pullProgress = interpolate(frame, [0, 210], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleSpring = spring({ frame: frame - 220, fps, config: { damping: 20, stiffness: 95 } });
  const titleOpacity = interpolate(frame, [210, 255], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardsDim = interpolate(frame, [220, 300], [1, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
          { frame: 0, x: 200, y: -20, z: 380, rotateX: 2, rotateY: -5, rotateZ: 0, scale: 1.48 },
          { frame: 220, x: 0, y: 35, z: -220, rotateX: 11, rotateY: 0, rotateZ: 0, scale: 0.78 },
          { frame: 410, x: 0, y: 105, z: -380, rotateX: 15, rotateY: 0, rotateZ: 0, scale: 0.72 },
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
          opacity: titleOpacity,
          transform: `translate3d(0, ${interpolate(titleSpring, [0, 1], [35, -30])}px, 0)`,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "36px 56px",
            borderRadius: 28,
            backgroundColor: "rgba(5, 7, 13, 0.84)",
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
              marginTop: 16,
              fontFamily: BODY_FONT,
              fontSize: 28,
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
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.briefAndWhatIf}>
        <DealBriefAndWhatIfScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.messyCsv}>
        <MessyCsvScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
      />
      <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.qualityAndSelfTest}>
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
