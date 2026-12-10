"""Generate brisk 1.18x Kokoro-82M neural voiceovers and voiceManifestFast.ts for BAIS Studio A1-A6."""

from __future__ import annotations

import json
import math
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro

FPS = 60
MODEL_PATH = r"E:\Obsidian_KB\04_Shared_Brain\models\kokoro\kokoro-v1.0.onnx"
VOICES_PATH = r"E:\Obsidian_KB\04_Shared_Brain\models\kokoro\voices-v1.0.bin"
VOICE_NAME = "af_heart"
SPEED = 1.18

REPO_ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = REPO_ROOT / "public" / "voice_fast"
MANIFEST_PATH = REPO_ROOT / "src" / "voiceManifestFast.ts"

CHAPTERS = [
    {
        "key": "opening",
        "filename": "01_opening.wav",
        "cues": [
            "Enterprise deals rarely fail because of one person. Quiet veto holders in security and finance kill them.",
            "Meet BAIS Studio: six connected modules that map the room, guard buyer attention, and prove every move.",
        ],
    },
    {
        "key": "committeeAndMove",
        "filename": "02_committee_move.wav",
        "cues": [
            "Open Deal Brief. BAIS runs seven live stages in 125 milliseconds, tracing every step transparently.",
            "On this Notion deal, buyer intent hits 96 percent, while Jordan in Security and Dana in Finance are still missing.",
            "Instead of discounting, Module A3 tells you to ask Priya for a warm intro, lifting win odds by 45.8 points.",
        ],
    },
    {
        "key": "guardrailsAndCeiling",
        "filename": "03_guardrails_ceiling.wav",
        "cues": [
            "Scroll to Modules A4 through A6. A4 tracks inbox battery at 100 percent with four safe touches left.",
            "A5 scores switching fear at 34 percent across five risks, picking a 60-day opt-out guarantee that cuts fear by 24 percent.",
            "A6 sets a 61 thousand dollar price anchor and lights up October through December as peak budget flush months.",
        ],
    },
    {
        "key": "fatigueAndCsv",
        "filename": "04_fatigue_csv.wav",
        "cues": [
            "Watch what happens after five unanswered follow-ups. Buyer intent plunges to one percent and A4 trips the burnout brake.",
            "A3 blocks discounts and orders a three-day pause. Need to test messy exports? Drop any file into Custom and CSV.",
            "BAIS drops duplicates, quarantines broken dates, handles missing cells, and runs all six modules in 122 milliseconds.",
        ],
    },
    {
        "key": "objectiveProof",
        "filename": "05_objective_proof.wav",
        "cues": [
            "How do you know these neural models are not guessing? Open Quality and Proof to inspect five verification layers.",
            "Models train on past dates only, check honest 90 percent confidence bands, and log real-database shadow runs.",
            "Open Self-Test to run 18 live edge-case and real-company checks in under a second, passing 18 out of 18.",
        ],
    },
    {
        "key": "finale",
        "filename": "06_finale.wav",
        "cues": [
            "Six connected modules, messy spreadsheets cleaned live, and every prediction verified objectively.",
            "Launch BAIS Studio to read the committee, protect the buyer, and win the deal.",
        ],
    },
]


def main() -> None:
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    kokoro = Kokoro(MODEL_PATH, VOICES_PATH)

    manifest: dict[str, dict[str, object]] = {}
    total_sec = 0.0

    for chap in CHAPTERS:
        full_text = " ".join(chap["cues"])
        samples, sample_rate = kokoro.create(full_text, voice=VOICE_NAME, speed=SPEED, lang="en-us")
        out_wav = VOICE_DIR / chap["filename"]
        sf.write(str(out_wav), samples, sample_rate)

        dur_sec = round(len(samples) / float(sample_rate), 2)
        total_sec += dur_sec
        audio_frames = math.ceil(dur_sec * FPS)
        scene_frames = audio_frames + 38

        word_counts = [max(1, len(c.split())) for c in chap["cues"]]
        total_words = sum(word_counts)
        cues_out = []
        cursor = 14
        usable = max(60, audio_frames - 18)
        for idx, (text, wc) in enumerate(zip(chap["cues"], word_counts)):
            span = max(36, round(usable * (wc / total_words)))
            end_f = min(scene_frames - 10, cursor + span)
            if idx == len(chap["cues"]) - 1:
                end_f = min(scene_frames - 10, max(end_f, audio_frames + 8))
            cues_out.append({"text": text, "startFrame": cursor, "endFrame": end_f})
            cursor = end_f + 6

        manifest[chap["key"]] = {
            "audioFile": f"voice_fast/{chap['filename']}",
            "audioDurationSec": dur_sec,
            "sceneDurationFrames": scene_frames,
            "cues": cues_out,
        }
        print(f"Synthesized {chap['filename']}: {dur_sec:.2f}s ({scene_frames} frames)")

    ts_code = (
        'import type { VoiceChapter } from "./voiceManifest";\n\n'
        "export const VOICE_MANIFEST_FAST: Record<\n"
        '  "opening" | "committeeAndMove" | "guardrailsAndCeiling" | "fatigueAndCsv" | "objectiveProof" | "finale",\n'
        "  VoiceChapter\n"
        f"> = {json.dumps(manifest, indent=2)} as const;\n"
    )
    MANIFEST_PATH.write_text(ts_code, encoding="utf-8")
    print(f"Wrote {MANIFEST_PATH} | Total spoken duration: {total_sec:.2f}s")


if __name__ == "__main__":
    main()
