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
import { VOICE_MANIFEST_FAST } from "./voiceManifestFast";

export const FAST_TRANSITION_FRAMES = 18;

export const TOTAL_FAST_DURATION_FRAMES =
  VOICE_MANIFEST_FAST.opening.sceneDurationFrames +
  VOICE_MANIFEST_FAST.committeeAndMove.sceneDurationFrames +
  VOICE_MANIFEST_FAST.guardrailsAndCeiling.sceneDurationFrames +
  VOICE_MANIFEST_FAST.fatigueAndCsv.sceneDurationFrames +
  VOICE_MANIFEST_FAST.objectiveProof.sceneDurationFrames +
  VOICE_MANIFEST_FAST.finale.sceneDurationFrames -
  5 * FAST_TRANSITION_FRAMES;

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
            : interpolate(dt, [0, 14], [1.022, 1], {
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
}> = ({ text, startFrame, stepFrames = 3, style }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px", ...style }}>
      {words.map((word, idx) => {
        const wStart = startFrame + idx * stepFrames;
        const p = interpolate(frame, [wStart, wStart + 14], [0, 1], {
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

const OpeningFastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST_FAST.opening;

  const phase1Out = interpolate(frame, [365, 392], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.67, 0),
  });
  const phase2In = interpolate(frame, [388, 418], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const phase2Scale = interpolate(frame, [388, 795], [1.04, 0.985], {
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
          text="Deals rarely fail from one person."
          startFrame={12}
          stepFrames={3}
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
            marginTop: 22,
            fontFamily: SERIF_FONT,
            fontStyle: "italic",
            fontSize: 74,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            background: "linear-gradient(90deg, #34d399, #22d3ee, #818cf8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: interpolate(frame, [165, 192], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
            filter: `blur(${interpolate(frame, [165, 192], [8, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }).toFixed(2)}px)`,
          }}
        >
          Quiet veto holders kill them.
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
          Full A1-A6 Suite
        </div>
        <WordBlurLine
          text="Meet BAIS Studio"
          startFrame={398}
          stepFrames={4}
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
            maxWidth: 960,
            lineHeight: 1.48,
            opacity: interpolate(frame, [430, 462], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT_EXPO,
            }),
          }}
        >
          Committee mapping, burnout guardrails, switching fear guarantees, budget windows, and 5 verification layers.
        </div>
      </AbsoluteFill>

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const CommitteeAndMoveFastScene: React.FC = () => {
  const voice = VOICE_MANIFEST_FAST.committeeAndMove;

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
          { frame: 75, cx: 57.3, cy: 34.5, scale: 1.92, rotateX: 2.5, rotateY: -3, offsetX: -35, offsetY: 10 },
          { frame: 350, cx: 57.3, cy: 34.5, scale: 2.02, rotateX: 2, rotateY: -1.5, offsetX: -35, offsetY: 10 },
          { frame: 420, cx: 57.3, cy: 18.5, scale: 1.88, rotateX: 3, rotateY: -4, offsetX: -40, offsetY: 18 },
          { frame: 810, cx: 57.3, cy: 18.5, scale: 1.96, rotateX: 2, rotateY: -2, offsetX: -40, offsetY: 18 },
          { frame: 880, cx: 57.3, cy: 73.5, scale: 1.86, rotateX: 2, rotateY: 4, offsetX: -75, offsetY: -12 },
          { frame: 1295, cx: 57.3, cy: 73.5, scale: 1.94, rotateX: 1.5, rotateY: 2.5, offsetX: -75, offsetY: -12 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Tab 1: Live A1-A6 Trace & Power Map">
          <Img src={staticFile("shots/01_deal_brief_a1_a6.png")} style={shotStyle} />
          <FocusSpotlight
            targets={[
              {
                startFrame: 65,
                endFrame: 355,
                left: 33.8,
                top: 29.0,
                width: 47.2,
                height: 11.6,
                color: "#34d399",
                label: "Live A1-A6 Trace: 7 Stages in 125.3 ms",
              },
              {
                startFrame: 375,
                endFrame: 815,
                left: 33.8,
                top: 8.6,
                width: 47.2,
                height: 19.2,
                color: "#34d399",
                label: "A1 + A2: 96% Intent | Jordan (CISO) & Dana (CFO) Missing",
              },
              {
                startFrame: 840,
                endFrame: 1290,
                left: 33.8,
                top: 60.8,
                width: 47.2,
                height: 34.5,
                color: "#818cf8",
                label: "A3 Policy: Warm Exec Intro via Priya (+45.8 pts)",
              },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Connected Trace"
        title="Seven Stages Live"
        body="Enricher and A1 through A6 pass signals downstream in 125.3 ms with exact timings."
        position="bottom-left"
        startFrame={70}
        endFrame={355}
        tone="emerald"
      />
      <TextBlock
        badge="Modules A1 & A2"
        title="Catch Quiet Blockers"
        body="Notion momentum hits 96%, yet CISO Jordan and CFO Dana have not engaged once."
        position="bottom-left"
        startFrame={380}
        endFrame={815}
        tone="emerald"
      />
      <TextBlock
        badge="Module A3"
        title="Pick Highest-Lift Move"
        body="Prescribes asking Priya for a warm executive intro (+45.8 pts) while holding full price."
        position="top-left"
        startFrame={845}
        endFrame={1288}
        tone="indigo"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const GuardrailsAndCeilingFastScene: React.FC = () => {
  const voice = VOICE_MANIFEST_FAST.guardrailsAndCeiling;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <AuroraBg accentHue="indigo" />

      <Camera3D
        keyframes={[
          { frame: 0, cx: 55, cy: 46, scale: 1.12, rotateX: 5, rotateY: 7 },
          { frame: 70, cx: 45.2, cy: 31.5, scale: 2.12, rotateX: 2, rotateY: 4, offsetX: -20, offsetY: 12 },
          { frame: 395, cx: 45.2, cy: 31.5, scale: 2.22, rotateX: 1.5, rotateY: 2, offsetX: -20, offsetY: 12 },
          { frame: 460, cx: 69.5, cy: 31.5, scale: 2.10, rotateX: 2, rotateY: -4, offsetX: 30, offsetY: 12 },
          { frame: 855, cx: 69.5, cy: 31.5, scale: 2.20, rotateX: 1.5, rotateY: -2, offsetX: 30, offsetY: 12 },
          { frame: 915, cx: 45.2, cy: 67.5, scale: 2.12, rotateX: -2, rotateY: 4, offsetX: -20, offsetY: -12 },
          { frame: 1290, cx: 45.2, cy: 67.5, scale: 2.22, rotateX: -1.5, rotateY: 2, offsetX: -20, offsetY: -12 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Modules A4, A5 & A6 Guardrails">
          <Img src={staticFile("shots/01b_a4_a6_cards.png")} style={shotStyle} />
          <FocusSpotlight
            targets={[
              {
                startFrame: 60,
                endFrame: 400,
                left: 33.6,
                top: 14.2,
                width: 23.4,
                height: 35.8,
                color: "#34d399",
                label: "A4: 100% Battery | 4 Safe Touches Left",
              },
              {
                startFrame: 420,
                endFrame: 860,
                left: 57.8,
                top: 14.2,
                width: 23.4,
                height: 35.8,
                color: "#818cf8",
                label: "A5: 34% Switching Fear | 60-Day SLA (-24%)",
              },
              {
                startFrame: 875,
                endFrame: 1288,
                left: 33.6,
                top: 51.3,
                width: 23.4,
                height: 32.5,
                color: "#34d399",
                label: "A6: $61k Anchor | Peak Oct-Dec Budget Flush",
              },
            ]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Module A4 - Burnout"
        title="Protect Inbox Attention"
        body="Models buyer battery charge, unseen rival pitch pressure, and safe 7d/14d touch caps."
        position="bottom-right"
        startFrame={65}
        endFrame={400}
        tone="emerald"
      />
      <TextBlock
        badge="Module A5 - Switching"
        title="Quantify & Shrink Fear"
        body="Breaks status-quo fear into five clear drivers and picks the 60-day opt-out guarantee (-24%)."
        position="bottom-left"
        startFrame={425}
        endFrame={860}
        tone="indigo"
      />
      <TextBlock
        badge="Module A6 - Budget"
        title="Time & Price The Deal"
        body="Estimates a $61,000 anchor inside the buyer ceiling and flags Q4 year-end budget months."
        position="bottom-right"
        startFrame={880}
        endFrame={1285}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const FatigueAndCsvFastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST_FAST.fatigueAndCsv;
  const inCsvPhase = frame >= 640;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={780} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <AuroraBg accentHue={inCsvPhase ? "emerald" : "amber"} />

      <Camera3D
        clickFrames={[780]}
        keyframes={[
          { frame: 0, cx: 56.5, cy: 36.0, scale: 1.72, rotateX: 3, rotateY: 4, offsetX: -35, offsetY: 12 },
          { frame: 580, cx: 56.5, cy: 50.0, scale: 1.82, rotateX: 2, rotateY: 2, offsetX: -35, offsetY: 0 },
          { frame: 660, cx: 29.0, cy: 56.0, scale: 1.76, rotateX: 3, rotateY: -4, offsetX: 30, offsetY: 10 },
          { frame: 800, cx: 29.0, cy: 56.0, scale: 1.82, rotateX: 2.5, rotateY: -3, offsetX: 30, offsetY: 10 },
          { frame: 890, cx: 65.5, cy: 40.5, scale: 2.02, rotateX: 2, rotateY: 4, offsetX: -40, offsetY: 15 },
          { frame: 1300, cx: 65.5, cy: 40.5, scale: 2.12, rotateX: 1.5, rotateY: 2, offsetX: -40, offsetY: 15 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Burnout Circuit Breaker & Messy CSV X-Ray">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/02_whatif_backoff.png" },
              { startFrame: 640, src: "shots/03_custom_csv_xray_v2.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 45,
                endFrame: 620,
                left: 33.8,
                top: 8.8,
                width: 47.2,
                height: 51.8,
                color: "#fbbf24",
                label: "5 Unanswered Touches -> Intent 1% & 3-Day Pause",
              },
              {
                startFrame: 850,
                endFrame: 1300,
                left: 50.8,
                top: 18.8,
                width: 29.8,
                height: 34.0,
                color: "#34d399",
                label: "X-Ray: 10->7 Clean Rows | 1 Dupe | 1 Bad Date | 122.5 ms",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={660}
            visibleUntil={860}
            waypoints={[
              { frame: 660, x: 48.0, y: 78.0 },
              { frame: 772, x: 25.2, y: 58.6, arc: -6 },
              { frame: 855, x: 58.0, y: 38.0, arc: -5 },
            ]}
            clicks={[{ frame: 780, color: "#34d399" }]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Circuit Breaker"
        title="Stop Follow-Up Spam"
        body="Five unanswered touches drop momentum to 1% and force A3 into a 3-day cooldown."
        position="bottom-left"
        startFrame={45}
        endFrame={620}
        tone="amber"
      />
      <TextBlock
        badge="Tab 2 - Custom & CSV"
        title="Clean Dirty CRM Data"
        body="Drops duplicates, quarantines broken dates, handles missing cells, and runs A1-A6 in 122.5 ms."
        position="bottom-left"
        startFrame={855}
        endFrame={1300}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const ObjectiveProofFastScene: React.FC = () => {
  const voice = VOICE_MANIFEST_FAST.objectiveProof;

  return (
    <AbsoluteFill>
      <Audio src={staticFile(voice.audioFile)} />
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.16} />
      </Sequence>
      <Sequence from={755} durationInFrames={30}>
        <Audio src={staticFile("sfx/mouse-click.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={900} durationInFrames={45}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.28} />
      </Sequence>
      <AuroraBg accentHue="emerald" />

      <Camera3D
        clickFrames={[755]}
        keyframes={[
          { frame: 0, cx: 50, cy: 38, scale: 1.38, rotateX: 4, rotateY: -4 },
          { frame: 75, cx: 50, cy: 36, scale: 1.54, rotateX: 2, rotateY: -2, offsetX: 30, offsetY: 8 },
          { frame: 390, cx: 50, cy: 70, scale: 1.56, rotateX: 1.5, rotateY: 2, offsetX: 30, offsetY: -10 },
          { frame: 720, cx: 50, cy: 70, scale: 1.62, rotateX: 1, rotateY: 0, offsetX: 30, offsetY: -10 },
          { frame: 790, cx: 46, cy: 40, scale: 1.62, rotateX: 2, rotateY: -3, offsetX: 30, offsetY: 12 },
          { frame: 1180, cx: 50, cy: 44, scale: 1.70, rotateX: 1, rotateY: 0, offsetX: 30, offsetY: 12 },
        ]}
      >
        <DeviceFrame title="BAIS Studio - Objective Proof & 18/18 Self-Test Suite">
          <BlurSwapStage
            stages={[
              { startFrame: 0, src: "shots/04_quality_proof_v2.png" },
              { startFrame: 760, src: "shots/05_selftest_18_passed.png" },
            ]}
          />
          <FocusSpotlight
            targets={[
              {
                startFrame: 50,
                endFrame: 385,
                left: 19.5,
                top: 21.5,
                width: 61.0,
                height: 28.5,
                color: "#34d399",
                label: "8 Connected Modules (Enricher + A1..A6 Live)",
              },
              {
                startFrame: 400,
                endFrame: 745,
                left: 19.5,
                top: 52.2,
                width: 61.0,
                height: 46.2,
                color: "#818cf8",
                label: "5 Independent Verification Layers (No Peeking)",
              },
              {
                startFrame: 785,
                endFrame: 1180,
                left: 19.5,
                top: 18.8,
                width: 61.0,
                height: 40.0,
                color: "#34d399",
                label: "18 / 18 PASSED Edge-Case & Real-Life Stress Suite",
              },
            ]}
          />
          <InteractiveCursor
            visibleFrom={670}
            visibleUntil={830}
            waypoints={[
              { frame: 670, x: 54.0, y: 24.0 },
              { frame: 748, x: 63.2, y: 4.5, arc: -4 },
              { frame: 825, x: 32.0, y: 26.0, arc: -5 },
            ]}
            clicks={[{ frame: 755, color: "#34d399" }]}
          />
        </DeviceFrame>
      </Camera3D>

      <TextBlock
        badge="Quality & Proof"
        title="No Black-Box Guessing"
        body="Five layers: time-split no-peeking tests, 90% bands, 18 stress tests, live Brier, shadow logs."
        position="top-left"
        startFrame={55}
        endFrame={740}
        tone="indigo"
      />
      <TextBlock
        badge="Tab 5 - Self-Test"
        title="18 / 18 Edge Cases Pass"
        body="Verifies opt-outs, spam + rivals, incumbent lock-in, FedRAMP pricing, and cross-module links live."
        position="bottom-left"
        startFrame={785}
        endFrame={1180}
        tone="emerald"
      />

      <SubtitleBar cues={voice.cues} />
    </AbsoluteFill>
  );
};

const FinaleFastScene: React.FC = () => {
  const frame = useCurrentFrame();
  const voice = VOICE_MANIFEST_FAST.finale;

  const pullProgress = interpolate(frame, [0, 220], [0.68, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const titleIn = interpolate(frame, [260, 305], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const cardsDim = interpolate(frame, [260, 340], [1, 0.34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.55, 1),
  });

  const deckCards = [
    { src: "shots/02_whatif_backoff.png", x: -930, z: -220, rotY: 22, y: 36 },
    { src: "shots/01_deal_brief_a1_a6.png", x: -320, z: 30, rotY: 7, y: -12 },
    { src: "shots/01b_a4_a6_cards.png", x: 320, z: 30, rotY: -7, y: -12 },
    { src: "shots/05_selftest_18_passed.png", x: 930, z: -220, rotY: -22, y: 36 },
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
          { frame: 250, cx: 50, cy: 50, scale: 0.78, rotateX: 11, rotateY: 0, offsetY: 35 },
          { frame: 635, cx: 50, cy: 50, scale: 0.72, rotateX: 15, rotateY: 0, offsetY: 95 },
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
                transform: `translate3d(${card.x * pullProgress}px, ${card.y + Math.sin((frame + index * 30) * 0.025) * 8}px, ${card.z * pullProgress}px) rotateY(${card.rotY * pullProgress}deg)`,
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

export const BaisTutorialFast: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.opening.sceneDurationFrames}>
        <OpeningFastScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: FAST_TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.committeeAndMove.sceneDurationFrames}>
        <CommitteeAndMoveFastScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: FAST_TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.guardrailsAndCeiling.sceneDurationFrames}>
        <GuardrailsAndCeilingFastScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: FAST_TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.fatigueAndCsv.sceneDurationFrames}>
        <FatigueAndCsvFastScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ durationInFrames: FAST_TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.objectiveProof.sceneDurationFrames}>
        <ObjectiveProofFastScene />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition
        presentation={fade()}
        timing={springTiming({ durationInFrames: FAST_TRANSITION_FRAMES, config: { damping: 200 } })}
        motionBlur={{ shutterAngle: 180, samples: 16 }}
      />
      <TransitionSeries.Sequence durationInFrames={VOICE_MANIFEST_FAST.finale.sceneDurationFrames}>
        <FinaleFastScene />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
