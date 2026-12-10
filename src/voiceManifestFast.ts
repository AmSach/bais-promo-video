import type { VoiceChapter } from "./voiceManifest";

export const VOICE_MANIFEST_FAST: Record<
  "opening" | "committeeAndMove" | "guardrailsAndCeiling" | "fatigueAndCsv" | "objectiveProof" | "finale",
  VoiceChapter
> = {
  "opening": {
    "audioFile": "voice_fast/01_opening.wav",
    "audioDurationSec": 12.67,
    "sceneDurationFrames": 799,
    "cues": [
      {
        "text": "Enterprise deals rarely fail because of one person. Quiet veto holders in security and finance kill them.",
        "startFrame": 14,
        "endFrame": 386
      },
      {
        "text": "Meet BAIS Studio: six connected modules that map the room, guard buyer attention, and prove every move.",
        "startFrame": 392,
        "endFrame": 769
      }
    ]
  },
  "committeeAndMove": {
    "audioFile": "voice_fast/02_committee_move.wav",
    "audioDurationSec": 21.33,
    "sceneDurationFrames": 1318,
    "cues": [
      {
        "text": "Open Deal Brief. BAIS runs seven live stages in 125 milliseconds, tracing every step transparently.",
        "startFrame": 14,
        "endFrame": 358
      },
      {
        "text": "On this Notion deal, buyer intent hits 96 percent, while Jordan in Security and Dana in Finance are still missing.",
        "startFrame": 364,
        "endFrame": 823
      },
      {
        "text": "Instead of discounting, Module A3 tells you to ask Priya for a warm intro, lifting win odds by 45.8 points.",
        "startFrame": 829,
        "endFrame": 1288
      }
    ]
  },
  "guardrailsAndCeiling": {
    "audioFile": "voice_fast/03_guardrails_ceiling.wav",
    "audioDurationSec": 21.25,
    "sceneDurationFrames": 1313,
    "cues": [
      {
        "text": "Scroll to Modules A4 through A6. A4 tracks inbox battery at 100 percent with four safe touches left.",
        "startFrame": 14,
        "endFrame": 404
      },
      {
        "text": "A5 scores switching fear at 34 percent across five risks, picking a 60-day opt-out guarantee that cuts fear by 24 percent.",
        "startFrame": 410,
        "endFrame": 865
      },
      {
        "text": "A6 sets a 61 thousand dollar price anchor and lights up October through December as peak budget flush months.",
        "startFrame": 871,
        "endFrame": 1283
      }
    ]
  },
  "fatigueAndCsv": {
    "audioFile": "voice_fast/04_fatigue_csv.wav",
    "audioDurationSec": 21.57,
    "sceneDurationFrames": 1333,
    "cues": [
      {
        "text": "Watch what happens after five unanswered follow-ups. Buyer intent plunges to one percent and A4 trips the burnout brake.",
        "startFrame": 14,
        "endFrame": 447
      },
      {
        "text": "A3 blocks discounts and orders a three-day pause. Need to test messy exports? Drop any file into Custom and CSV.",
        "startFrame": 453,
        "endFrame": 909
      },
      {
        "text": "BAIS drops duplicates, quarantines broken dates, handles missing cells, and runs all six modules in 122 milliseconds.",
        "startFrame": 915,
        "endFrame": 1303
      }
    ]
  },
  "objectiveProof": {
    "audioFile": "voice_fast/05_objective_proof.wav",
    "audioDurationSec": 19.41,
    "sceneDurationFrames": 1203,
    "cues": [
      {
        "text": "How do you know these neural models are not guessing? Open Quality and Proof to inspect five verification layers.",
        "startFrame": 14,
        "endFrame": 410
      },
      {
        "text": "Models train on past dates only, check honest 90 percent confidence bands, and log real-database shadow runs.",
        "startFrame": 416,
        "endFrame": 771
      },
      {
        "text": "Open Self-Test to run 18 live edge-case and real-company checks in under a second, passing 18 out of 18.",
        "startFrame": 777,
        "endFrame": 1173
      }
    ]
  },
  "finale": {
    "audioFile": "voice_fast/06_finale.wav",
    "audioDurationSec": 10.09,
    "sceneDurationFrames": 644,
    "cues": [
      {
        "text": "Six connected modules, messy spreadsheets cleaned live, and every prediction verified objectively.",
        "startFrame": 14,
        "endFrame": 285
      },
      {
        "text": "Launch BAIS Studio to read the committee, protect the buyer, and win the deal.",
        "startFrame": 291,
        "endFrame": 614
      }
    ]
  }
} as const;
