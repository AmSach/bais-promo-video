export interface CaptionCue {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
}

export interface VoiceChapter {
  readonly audioFile: string;
  readonly audioDurationSec: number;
  readonly sceneDurationFrames: number;
  readonly cues: readonly CaptionCue[];
}

export const VOICE_MANIFEST = {
  "opening": {
    "audioFile": "voice/01_opening.wav",
    "audioDurationSec": 23.67,
    "sceneDurationFrames": 1516,
    "cues": [
      {
        "text": "Most sales tools track a deal as if one person makes the decision.",
        "startFrame": 21,
        "endFrame": 284
      },
      {
        "text": "In real enterprise sales, a quiet security lead or CFO can veto a deal without ever joining your call.",
        "startFrame": 294,
        "endFrame": 749
      },
      {
        "text": "Meet BAIS Studio: a buyer intelligence desktop app that maps decision-makers, spots burnout, cleans messy CSVs, and proves every recommendation.",
        "startFrame": 759,
        "endFrame": 1419
      }
    ]
  },
  "dealBrief": {
    "audioFile": "voice/02_deal_brief.wav",
    "audioDurationSec": 34.77,
    "sceneDurationFrames": 2182,
    "cues": [
      {
        "text": "Start in Tab 1, Deal Brief.",
        "startFrame": 21,
        "endFrame": 149
      },
      {
        "text": "When you pick a deal, BAIS runs four connected stages in a quarter of a second, showing exact millisecond timings in the Live Work Trace.",
        "startFrame": 158,
        "endFrame": 699
      },
      {
        "text": "First, the Enricher checks company tier and security needs.",
        "startFrame": 709,
        "endFrame": 930
      },
      {
        "text": "Next, Module A1 maps the buying committee, spotting that Jordan in Security and Dana in Finance are missing.",
        "startFrame": 939,
        "endFrame": 1406
      },
      {
        "text": "Then Module A2 scores buyer momentum at ninety-six percent, and Module A3 recommends asking Priya for a warm executive intro while holding price.",
        "startFrame": 1416,
        "endFrame": 2085
      }
    ]
  },
  "whatIf": {
    "audioFile": "voice/03_whatif_brake.wav",
    "audioDurationSec": 25.23,
    "sceneDurationFrames": 1610,
    "cues": [
      {
        "text": "Before a rep sends another follow-up, they can click a What-If button to test common sense.",
        "startFrame": 21,
        "endFrame": 346
      },
      {
        "text": "Watch what happens when we simulate three unanswered emails in a row.",
        "startFrame": 355,
        "endFrame": 624
      },
      {
        "text": "Buyer intent plunges from ninety-six percent down to twelve percent, an eighty-four point drop.",
        "startFrame": 633,
        "endFrame": 1014
      },
      {
        "text": "BAIS flags that the drop matches common sense, blocks any unnecessary discount, and switches to a three-day cooldown.",
        "startFrame": 1024,
        "endFrame": 1512
      }
    ]
  },
  "messyCsv": {
    "audioFile": "voice/04_messy_csv.wav",
    "audioDurationSec": 36.37,
    "sceneDurationFrames": 2278,
    "cues": [
      {
        "text": "Real CRM exports are messy, with weird column headers, duplicate rows, blank lines, and broken timestamps.",
        "startFrame": 21,
        "endFrame": 507
      },
      {
        "text": "Open Custom and CSV, drop any raw file, and click Clean CSV and Run Pipeline.",
        "startFrame": 517,
        "endFrame": 887
      },
      {
        "text": "The Data Complexity X-Ray shows every cleaning step transparently: ten raw rows cleaned down to seven, one duplicate dropped, one invalid date quarantined, and twenty-five percent missing cells handled cleanly.",
        "startFrame": 897,
        "endFrame": 1796
      },
      {
        "text": "Within one hundred and ten milliseconds, BAIS scores the thread and gives you the exact next move.",
        "startFrame": 1806,
        "endFrame": 2180
      }
    ]
  },
  "qualityProof": {
    "audioFile": "voice/05_quality_proof.wav",
    "audioDurationSec": 36.84,
    "sceneDurationFrames": 2306,
    "cues": [
      {
        "text": "How do you know BAIS is actually right instead of guessing? Open Quality and Proof.",
        "startFrame": 21,
        "endFrame": 338
      },
      {
        "text": "Every live module displays real status, followed by four independent verification layers: time-split offline proof with zero future leakage, common-sense checks, live Brier outcome grading, and shadow-mode audit logs.",
        "startFrame": 348,
        "endFrame": 1302
      },
      {
        "text": "Scroll down to inspect the real empirical evidence behind BAIS rules: reply rates fall nearly four times after repeated unanswered emails, while win rates jump four times when procurement and budget are engaged.",
        "startFrame": 1312,
        "endFrame": 2208
      }
    ]
  },
  "prospectsSelfTest": {
    "audioFile": "voice/06_prospects_selftest.wav",
    "audioDurationSec": 29.2,
    "sceneDurationFrames": 1848,
    "cues": [
      {
        "text": "In Prospects, BAIS includes real public software companies with verified pricing, likely rivals, and portal links so you can score any account in one click.",
        "startFrame": 21,
        "endFrame": 678
      },
      {
        "text": "Finally, open Self-Test to verify BAIS with your own brain.",
        "startFrame": 688,
        "endFrame": 937
      },
      {
        "text": "Each card states what common sense expects first. Click Run this test on The spam trap, and BAIS immediately confirms it: intent drops to one percent, outreach pauses, and discounts stay blocked.",
        "startFrame": 947,
        "endFrame": 1750
      }
    ]
  },
  "finale": {
    "audioFile": "voice/07_finale.wav",
    "audioDurationSec": 12.92,
    "sceneDurationFrames": 931,
    "cues": [
      {
        "text": "Every stage traced, every messy CSV cleaned, and every recommendation verified against real outcomes.",
        "startFrame": 21,
        "endFrame": 479
      },
      {
        "text": "Launch BAIS Studio to read the committee, protect the buyer, and win the deal.",
        "startFrame": 488,
        "endFrame": 773
      }
    ]
  }
} as const;
