export type CaptionTone = 'white' | 'gold' | 'red' | 'green';
export interface ShortWordCue { w: string; t: number; end: number; tone: CaptionTone; }
export interface ShortCaptionChunk { startSec: number; endSec: number; words: ShortWordCue[]; }

export const EP2_SHORT_DURATION_SEC = 127.6;
export const EP2_SHORT_FRAMES = 3828;

export const EP2_SHORT_CAPTIONS: ShortCaptionChunk[] = [
  {
    "startSec": 0.0,
    "endSec": 0.92,
    "words": [
      {
        "w": "You",
        "t": 0.0,
        "end": 0.24,
        "tone": "white"
      },
      {
        "w": "wake",
        "t": 0.24,
        "end": 0.44,
        "tone": "white"
      },
      {
        "w": "up,",
        "t": 0.44,
        "end": 0.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 1.08,
    "endSec": 1.94,
    "words": [
      {
        "w": "grab",
        "t": 1.08,
        "end": 1.26,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 1.26,
        "end": 1.46,
        "tone": "white"
      },
      {
        "w": "phone,",
        "t": 1.46,
        "end": 1.76,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 2.26,
    "endSec": 3.0,
    "words": [
      {
        "w": "and",
        "t": 2.26,
        "end": 2.38,
        "tone": "white"
      },
      {
        "w": "freeze.",
        "t": 2.38,
        "end": 2.82,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 3.7,
    "endSec": 4.42,
    "words": [
      {
        "w": "No",
        "t": 3.7,
        "end": 3.92,
        "tone": "red"
      },
      {
        "w": "bars,",
        "t": 3.92,
        "end": 4.24,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 4.74,
    "endSec": 5.5,
    "words": [
      {
        "w": "no",
        "t": 4.74,
        "end": 4.92,
        "tone": "red"
      },
      {
        "w": "Wi-Fi,",
        "t": 4.92,
        "end": 5.32,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 5.88,
    "endSec": 6.74,
    "words": [
      {
        "w": "just",
        "t": 5.88,
        "end": 6.04,
        "tone": "white"
      },
      {
        "w": "two",
        "t": 6.04,
        "end": 6.4,
        "tone": "gold"
      },
      {
        "w": "words",
        "t": 6.4,
        "end": 6.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 6.74,
    "endSec": 7.44,
    "words": [
      {
        "w": "glowing",
        "t": 6.74,
        "end": 7.14,
        "tone": "white"
      },
      {
        "w": "in",
        "t": 7.14,
        "end": 7.34,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 7.34,
        "end": 7.44,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 7.44,
    "endSec": 7.86,
    "words": [
      {
        "w": "dark.",
        "t": 7.44,
        "end": 7.68,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 8.3,
    "endSec": 9.38,
    "words": [
      {
        "w": "No",
        "t": 8.3,
        "end": 8.6,
        "tone": "red"
      },
      {
        "w": "service.",
        "t": 8.6,
        "end": 9.2,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 10.02,
    "endSec": 10.96,
    "words": [
      {
        "w": "And",
        "t": 10.02,
        "end": 10.54,
        "tone": "white"
      },
      {
        "w": "it's",
        "t": 10.54,
        "end": 10.74,
        "tone": "white"
      },
      {
        "w": "not",
        "t": 10.74,
        "end": 10.96,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 10.96,
    "endSec": 11.8,
    "words": [
      {
        "w": "coming",
        "t": 10.96,
        "end": 11.26,
        "tone": "white"
      },
      {
        "w": "back.",
        "t": 11.26,
        "end": 11.62,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 12.36,
    "endSec": 12.94,
    "words": [
      {
        "w": "At",
        "t": 12.36,
        "end": 12.48,
        "tone": "white"
      },
      {
        "w": "first,",
        "t": 12.48,
        "end": 12.76,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 13.18,
    "endSec": 13.9,
    "words": [
      {
        "w": "you",
        "t": 13.18,
        "end": 13.28,
        "tone": "white"
      },
      {
        "w": "don't",
        "t": 13.28,
        "end": 13.46,
        "tone": "red"
      },
      {
        "w": "panic.",
        "t": 13.46,
        "end": 13.72,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 14.2,
    "endSec": 14.8,
    "words": [
      {
        "w": "You",
        "t": 14.2,
        "end": 14.32,
        "tone": "white"
      },
      {
        "w": "flip",
        "t": 14.32,
        "end": 14.46,
        "tone": "white"
      },
      {
        "w": "airplane",
        "t": 14.46,
        "end": 14.8,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 14.8,
    "endSec": 15.56,
    "words": [
      {
        "w": "mode",
        "t": 14.8,
        "end": 15.18,
        "tone": "white"
      },
      {
        "w": "on",
        "t": 15.18,
        "end": 15.42,
        "tone": "white"
      },
      {
        "w": "and",
        "t": 15.42,
        "end": 15.56,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 15.56,
    "endSec": 15.92,
    "words": [
      {
        "w": "off.",
        "t": 15.56,
        "end": 15.74,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 16.14,
    "endSec": 16.7,
    "words": [
      {
        "w": "You",
        "t": 16.14,
        "end": 16.22,
        "tone": "white"
      },
      {
        "w": "unplug",
        "t": 16.22,
        "end": 16.48,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 16.48,
        "end": 16.7,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 16.7,
    "endSec": 17.16,
    "words": [
      {
        "w": "router,",
        "t": 16.7,
        "end": 16.98,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 17.32,
    "endSec": 18.02,
    "words": [
      {
        "w": "count",
        "t": 17.32,
        "end": 17.46,
        "tone": "white"
      },
      {
        "w": "to",
        "t": 17.46,
        "end": 17.62,
        "tone": "white"
      },
      {
        "w": "10,",
        "t": 17.62,
        "end": 17.84,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 18.1,
    "endSec": 18.56,
    "words": [
      {
        "w": "and",
        "t": 18.1,
        "end": 18.2,
        "tone": "white"
      },
      {
        "w": "hold",
        "t": 18.2,
        "end": 18.38,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 18.38,
        "end": 18.56,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 18.56,
    "endSec": 19.08,
    "words": [
      {
        "w": "phone",
        "t": 18.56,
        "end": 18.8,
        "tone": "white"
      },
      {
        "w": "to",
        "t": 18.8,
        "end": 18.96,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 18.96,
        "end": 19.08,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 19.08,
    "endSec": 19.82,
    "words": [
      {
        "w": "ceiling",
        "t": 19.08,
        "end": 19.46,
        "tone": "white"
      },
      {
        "w": "like",
        "t": 19.46,
        "end": 19.68,
        "tone": "white"
      },
      {
        "w": "an",
        "t": 19.68,
        "end": 19.82,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 19.82,
    "endSec": 20.36,
    "words": [
      {
        "w": "antenna.",
        "t": 19.82,
        "end": 20.18,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 21.84,
    "endSec": 22.84,
    "words": [
      {
        "w": "Then",
        "t": 21.84,
        "end": 22.36,
        "tone": "white"
      },
      {
        "w": "you",
        "t": 22.36,
        "end": 22.72,
        "tone": "white"
      },
      {
        "w": "look",
        "t": 22.72,
        "end": 22.84,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 22.84,
    "endSec": 23.66,
    "words": [
      {
        "w": "out",
        "t": 22.84,
        "end": 23.02,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 23.02,
        "end": 23.18,
        "tone": "white"
      },
      {
        "w": "window,",
        "t": 23.18,
        "end": 23.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 23.92,
    "endSec": 24.64,
    "words": [
      {
        "w": "and",
        "t": 23.92,
        "end": 24.12,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 24.12,
        "end": 24.24,
        "tone": "white"
      },
      {
        "w": "stomach",
        "t": 24.24,
        "end": 24.64,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 24.64,
    "endSec": 25.34,
    "words": [
      {
        "w": "drops.",
        "t": 24.64,
        "end": 25.16,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 25.9,
    "endSec": 26.74,
    "words": [
      {
        "w": "Traffic",
        "t": 25.9,
        "end": 26.28,
        "tone": "white"
      },
      {
        "w": "lights",
        "t": 26.28,
        "end": 26.56,
        "tone": "white"
      },
      {
        "w": "are",
        "t": 26.56,
        "end": 26.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 26.74,
    "endSec": 27.5,
    "words": [
      {
        "w": "stuck",
        "t": 26.74,
        "end": 26.98,
        "tone": "red"
      },
      {
        "w": "on",
        "t": 26.98,
        "end": 27.2,
        "tone": "white"
      },
      {
        "w": "red.",
        "t": 27.2,
        "end": 27.5,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 27.5,
    "endSec": 28.84,
    "words": [
      {
        "w": "Delivery",
        "t": 27.5,
        "end": 28.3,
        "tone": "white"
      },
      {
        "w": "riders",
        "t": 28.3,
        "end": 28.62,
        "tone": "white"
      },
      {
        "w": "are",
        "t": 28.62,
        "end": 28.84,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 28.84,
    "endSec": 30.04,
    "words": [
      {
        "w": "stranded",
        "t": 28.84,
        "end": 29.36,
        "tone": "red"
      },
      {
        "w": "because",
        "t": 29.36,
        "end": 29.66,
        "tone": "white"
      },
      {
        "w": "GPS",
        "t": 29.66,
        "end": 30.04,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 30.04,
    "endSec": 31.64,
    "words": [
      {
        "w": "vanished",
        "t": 30.04,
        "end": 30.8,
        "tone": "red"
      },
      {
        "w": "mid-trip.",
        "t": 30.8,
        "end": 31.46,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 31.98,
    "endSec": 32.48,
    "words": [
      {
        "w": "You",
        "t": 31.98,
        "end": 32.06,
        "tone": "white"
      },
      {
        "w": "walk",
        "t": 32.06,
        "end": 32.24,
        "tone": "white"
      },
      {
        "w": "into",
        "t": 32.24,
        "end": 32.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 32.48,
    "endSec": 33.28,
    "words": [
      {
        "w": "a",
        "t": 32.48,
        "end": 32.6,
        "tone": "white"
      },
      {
        "w": "caf\u00e9",
        "t": 32.6,
        "end": 32.94,
        "tone": "white"
      },
      {
        "w": "and",
        "t": 32.94,
        "end": 33.28,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 33.28,
    "endSec": 33.92,
    "words": [
      {
        "w": "tap",
        "t": 33.28,
        "end": 33.48,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 33.48,
        "end": 33.66,
        "tone": "white"
      },
      {
        "w": "phone",
        "t": 33.66,
        "end": 33.92,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 33.92,
    "endSec": 34.6,
    "words": [
      {
        "w": "for",
        "t": 33.92,
        "end": 34.06,
        "tone": "white"
      },
      {
        "w": "coffee.",
        "t": 34.06,
        "end": 34.42,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 34.9,
    "endSec": 35.64,
    "words": [
      {
        "w": "Declined.",
        "t": 34.9,
        "end": 35.46,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 35.8,
    "endSec": 36.52,
    "words": [
      {
        "w": "Debit",
        "t": 35.8,
        "end": 36.02,
        "tone": "white"
      },
      {
        "w": "card?",
        "t": 36.02,
        "end": 36.34,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 36.82,
    "endSec": 37.6,
    "words": [
      {
        "w": "Declined.",
        "t": 36.82,
        "end": 37.42,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 37.76,
    "endSec": 38.58,
    "words": [
      {
        "w": "Payment",
        "t": 37.76,
        "end": 38.04,
        "tone": "white"
      },
      {
        "w": "machines",
        "t": 38.04,
        "end": 38.3,
        "tone": "white"
      },
      {
        "w": "need",
        "t": 38.3,
        "end": 38.58,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 38.58,
    "endSec": 39.24,
    "words": [
      {
        "w": "the",
        "t": 38.58,
        "end": 38.74,
        "tone": "white"
      },
      {
        "w": "internet",
        "t": 38.74,
        "end": 39.04,
        "tone": "white"
      },
      {
        "w": "just",
        "t": 39.04,
        "end": 39.24,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 39.24,
    "endSec": 39.72,
    "words": [
      {
        "w": "to",
        "t": 39.24,
        "end": 39.4,
        "tone": "white"
      },
      {
        "w": "check",
        "t": 39.4,
        "end": 39.56,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 39.56,
        "end": 39.72,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 39.72,
    "endSec": 40.34,
    "words": [
      {
        "w": "balance.",
        "t": 39.72,
        "end": 40.16,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 40.7,
    "endSec": 41.56,
    "words": [
      {
        "w": "Within",
        "t": 40.7,
        "end": 40.86,
        "tone": "white"
      },
      {
        "w": "an",
        "t": 40.86,
        "end": 41.06,
        "tone": "white"
      },
      {
        "w": "hour,",
        "t": 41.06,
        "end": 41.38,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 41.66,
    "endSec": 42.58,
    "words": [
      {
        "w": "every",
        "t": 41.66,
        "end": 41.92,
        "tone": "white"
      },
      {
        "w": "store",
        "t": 41.92,
        "end": 42.26,
        "tone": "white"
      },
      {
        "w": "tapes",
        "t": 42.26,
        "end": 42.58,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 42.58,
    "endSec": 43.62,
    "words": [
      {
        "w": "cash",
        "t": 42.58,
        "end": 42.98,
        "tone": "gold"
      },
      {
        "w": "only",
        "t": 42.98,
        "end": 43.48,
        "tone": "gold"
      },
      {
        "w": "on",
        "t": 43.48,
        "end": 43.62,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 43.62,
    "endSec": 44.16,
    "words": [
      {
        "w": "the",
        "t": 43.62,
        "end": 43.72,
        "tone": "white"
      },
      {
        "w": "glass,",
        "t": 43.72,
        "end": 43.98,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 44.4,
    "endSec": 45.32,
    "words": [
      {
        "w": "and",
        "t": 44.4,
        "end": 44.5,
        "tone": "white"
      },
      {
        "w": "ATMs",
        "t": 44.5,
        "end": 45.12,
        "tone": "gold"
      },
      {
        "w": "go",
        "t": 45.12,
        "end": 45.32,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 45.32,
    "endSec": 45.88,
    "words": [
      {
        "w": "blank.",
        "t": 45.32,
        "end": 45.7,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 46.32,
    "endSec": 47.32,
    "words": [
      {
        "w": "By",
        "t": 46.32,
        "end": 46.54,
        "tone": "white"
      },
      {
        "w": "Day",
        "t": 46.54,
        "end": 46.76,
        "tone": "gold"
      },
      {
        "w": "One,",
        "t": 46.76,
        "end": 47.14,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 47.42,
    "endSec": 48.2,
    "words": [
      {
        "w": "the",
        "t": 47.42,
        "end": 47.56,
        "tone": "white"
      },
      {
        "w": "real",
        "t": 47.56,
        "end": 47.92,
        "tone": "green"
      },
      {
        "w": "shock",
        "t": 47.92,
        "end": 48.2,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 48.2,
    "endSec": 48.68,
    "words": [
      {
        "w": "hits.",
        "t": 48.2,
        "end": 48.5,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 49.2,
    "endSec": 50.26,
    "words": [
      {
        "w": "No",
        "t": 49.2,
        "end": 49.6,
        "tone": "red"
      },
      {
        "w": "TikTok.",
        "t": 49.6,
        "end": 50.08,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 50.56,
    "endSec": 51.32,
    "words": [
      {
        "w": "No",
        "t": 50.56,
        "end": 50.7,
        "tone": "red"
      },
      {
        "w": "Shorts.",
        "t": 50.7,
        "end": 51.14,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 51.62,
    "endSec": 52.48,
    "words": [
      {
        "w": "You're",
        "t": 51.62,
        "end": 51.78,
        "tone": "white"
      },
      {
        "w": "officially",
        "t": 51.78,
        "end": 52.2,
        "tone": "white"
      },
      {
        "w": "back",
        "t": 52.2,
        "end": 52.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 52.48,
    "endSec": 53.02,
    "words": [
      {
        "w": "to",
        "t": 52.48,
        "end": 52.64,
        "tone": "white"
      },
      {
        "w": "reading",
        "t": 52.64,
        "end": 52.84,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 52.84,
        "end": 53.02,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 53.02,
    "endSec": 53.96,
    "words": [
      {
        "w": "shampoo",
        "t": 53.02,
        "end": 53.32,
        "tone": "gold"
      },
      {
        "w": "bottle",
        "t": 53.32,
        "end": 53.8,
        "tone": "white"
      },
      {
        "w": "in",
        "t": 53.8,
        "end": 53.96,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 53.96,
    "endSec": 54.5,
    "words": [
      {
        "w": "the",
        "t": 53.96,
        "end": 54.06,
        "tone": "white"
      },
      {
        "w": "bathroom.",
        "t": 54.06,
        "end": 54.5,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 54.5,
    "endSec": 55.76,
    "words": [
      {
        "w": "Your",
        "t": 54.5,
        "end": 55.08,
        "tone": "white"
      },
      {
        "w": "sink",
        "t": 55.08,
        "end": 55.36,
        "tone": "white"
      },
      {
        "w": "leaks?",
        "t": 55.36,
        "end": 55.58,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 56.06,
    "endSec": 56.96,
    "words": [
      {
        "w": "No",
        "t": 56.06,
        "end": 56.18,
        "tone": "red"
      },
      {
        "w": "two-minute",
        "t": 56.18,
        "end": 56.6,
        "tone": "white"
      },
      {
        "w": "YouTube",
        "t": 56.6,
        "end": 56.96,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 56.96,
    "endSec": 57.6,
    "words": [
      {
        "w": "tutorial.",
        "t": 56.96,
        "end": 57.42,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 57.86,
    "endSec": 58.54,
    "words": [
      {
        "w": "You're",
        "t": 57.86,
        "end": 57.98,
        "tone": "white"
      },
      {
        "w": "begging",
        "t": 57.98,
        "end": 58.34,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 58.34,
        "end": 58.54,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 58.54,
    "endSec": 59.38,
    "words": [
      {
        "w": "grumpy",
        "t": 58.54,
        "end": 58.84,
        "tone": "white"
      },
      {
        "w": "neighbor",
        "t": 58.84,
        "end": 59.16,
        "tone": "white"
      },
      {
        "w": "for",
        "t": 59.16,
        "end": 59.38,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 59.38,
    "endSec": 59.82,
    "words": [
      {
        "w": "help.",
        "t": 59.38,
        "end": 59.64,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 60.08,
    "endSec": 60.46,
    "words": [
      {
        "w": "Need",
        "t": 60.08,
        "end": 60.18,
        "tone": "white"
      },
      {
        "w": "to",
        "t": 60.18,
        "end": 60.3,
        "tone": "white"
      },
      {
        "w": "send",
        "t": 60.3,
        "end": 60.46,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 60.46,
    "endSec": 61.08,
    "words": [
      {
        "w": "a",
        "t": 60.46,
        "end": 60.56,
        "tone": "white"
      },
      {
        "w": "friend",
        "t": 60.56,
        "end": 60.74,
        "tone": "white"
      },
      {
        "w": "50",
        "t": 60.74,
        "end": 61.08,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 61.08,
    "endSec": 61.46,
    "words": [
      {
        "w": "bucks?",
        "t": 61.08,
        "end": 61.28,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 61.78,
    "endSec": 62.62,
    "words": [
      {
        "w": "No",
        "t": 61.78,
        "end": 61.94,
        "tone": "red"
      },
      {
        "w": "Cash",
        "t": 61.94,
        "end": 62.28,
        "tone": "gold"
      },
      {
        "w": "App.",
        "t": 62.28,
        "end": 62.44,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 62.86,
    "endSec": 63.38,
    "words": [
      {
        "w": "You're",
        "t": 62.86,
        "end": 63.0,
        "tone": "white"
      },
      {
        "w": "riding",
        "t": 63.0,
        "end": 63.22,
        "tone": "white"
      },
      {
        "w": "a",
        "t": 63.22,
        "end": 63.38,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 63.38,
    "endSec": 64.28,
    "words": [
      {
        "w": "bus",
        "t": 63.38,
        "end": 63.6,
        "tone": "white"
      },
      {
        "w": "across",
        "t": 63.6,
        "end": 63.92,
        "tone": "white"
      },
      {
        "w": "town",
        "t": 63.92,
        "end": 64.28,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 64.28,
    "endSec": 65.2,
    "words": [
      {
        "w": "with",
        "t": 64.28,
        "end": 64.48,
        "tone": "white"
      },
      {
        "w": "an",
        "t": 64.48,
        "end": 64.64,
        "tone": "white"
      },
      {
        "w": "envelope,",
        "t": 64.64,
        "end": 65.02,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 65.4,
    "endSec": 66.24,
    "words": [
      {
        "w": "with",
        "t": 65.4,
        "end": 65.54,
        "tone": "white"
      },
      {
        "w": "no",
        "t": 65.54,
        "end": 65.82,
        "tone": "red"
      },
      {
        "w": "tracker",
        "t": 65.82,
        "end": 66.24,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 66.24,
    "endSec": 66.74,
    "words": [
      {
        "w": "app",
        "t": 66.24,
        "end": 66.46,
        "tone": "white"
      },
      {
        "w": "to",
        "t": 66.46,
        "end": 66.58,
        "tone": "white"
      },
      {
        "w": "tell",
        "t": 66.58,
        "end": 66.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 66.74,
    "endSec": 67.16,
    "words": [
      {
        "w": "you",
        "t": 66.74,
        "end": 66.88,
        "tone": "white"
      },
      {
        "w": "when",
        "t": 66.88,
        "end": 67.0,
        "tone": "white"
      },
      {
        "w": "it's",
        "t": 67.0,
        "end": 67.16,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 67.16,
    "endSec": 67.6,
    "words": [
      {
        "w": "coming.",
        "t": 67.16,
        "end": 67.42,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 67.94,
    "endSec": 68.84,
    "words": [
      {
        "w": "By",
        "t": 67.94,
        "end": 68.06,
        "tone": "white"
      },
      {
        "w": "Week",
        "t": 68.06,
        "end": 68.28,
        "tone": "gold"
      },
      {
        "w": "One,",
        "t": 68.28,
        "end": 68.66,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 69.08,
    "endSec": 70.02,
    "words": [
      {
        "w": "normal",
        "t": 69.08,
        "end": 69.32,
        "tone": "white"
      },
      {
        "w": "life",
        "t": 69.32,
        "end": 69.68,
        "tone": "green"
      },
      {
        "w": "flips",
        "t": 69.68,
        "end": 70.02,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 70.02,
    "endSec": 70.92,
    "words": [
      {
        "w": "completely.",
        "t": 70.02,
        "end": 70.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 71.22,
    "endSec": 71.74,
    "words": [
      {
        "w": "You",
        "t": 71.22,
        "end": 71.34,
        "tone": "white"
      },
      {
        "w": "don't",
        "t": 71.34,
        "end": 71.46,
        "tone": "red"
      },
      {
        "w": "remember",
        "t": 71.46,
        "end": 71.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 71.74,
    "endSec": 72.5,
    "words": [
      {
        "w": "your",
        "t": 71.74,
        "end": 71.92,
        "tone": "white"
      },
      {
        "w": "own",
        "t": 71.92,
        "end": 72.1,
        "tone": "white"
      },
      {
        "w": "mom's",
        "t": 72.1,
        "end": 72.5,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 72.5,
    "endSec": 73.24,
    "words": [
      {
        "w": "phone",
        "t": 72.5,
        "end": 72.74,
        "tone": "white"
      },
      {
        "w": "number.",
        "t": 72.74,
        "end": 73.06,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 73.4,
    "endSec": 74.08,
    "words": [
      {
        "w": "You",
        "t": 73.4,
        "end": 73.52,
        "tone": "white"
      },
      {
        "w": "can't",
        "t": 73.52,
        "end": 73.82,
        "tone": "red"
      },
      {
        "w": "text",
        "t": 73.82,
        "end": 74.08,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 74.08,
    "endSec": 74.98,
    "words": [
      {
        "w": "\"you",
        "t": 74.08,
        "end": 74.4,
        "tone": "white"
      },
      {
        "w": "home?\"",
        "t": 74.4,
        "end": 74.8,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 75.14,
    "endSec": 75.66,
    "words": [
      {
        "w": "You",
        "t": 75.14,
        "end": 75.22,
        "tone": "white"
      },
      {
        "w": "climb",
        "t": 75.22,
        "end": 75.5,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 75.5,
        "end": 75.66,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 75.66,
    "endSec": 76.16,
    "words": [
      {
        "w": "stairs,",
        "t": 75.66,
        "end": 75.98,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 76.34,
    "endSec": 76.66,
    "words": [
      {
        "w": "knock,",
        "t": 76.34,
        "end": 76.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 76.8,
    "endSec": 77.54,
    "words": [
      {
        "w": "and",
        "t": 76.8,
        "end": 76.9,
        "tone": "white"
      },
      {
        "w": "pray",
        "t": 76.9,
        "end": 77.32,
        "tone": "white"
      },
      {
        "w": "they're",
        "t": 77.32,
        "end": 77.54,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 77.54,
    "endSec": 78.02,
    "words": [
      {
        "w": "inside.",
        "t": 77.54,
        "end": 77.84,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 78.5,
    "endSec": 79.16,
    "words": [
      {
        "w": "Shopping?",
        "t": 78.5,
        "end": 78.98,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 79.32,
    "endSec": 80.64,
    "words": [
      {
        "w": "Zero",
        "t": 79.32,
        "end": 79.66,
        "tone": "red"
      },
      {
        "w": "online",
        "t": 79.66,
        "end": 80.06,
        "tone": "white"
      },
      {
        "w": "reviews.",
        "t": 80.06,
        "end": 80.46,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 80.9,
    "endSec": 81.36,
    "words": [
      {
        "w": "You",
        "t": 80.9,
        "end": 81.0,
        "tone": "white"
      },
      {
        "w": "just",
        "t": 81.0,
        "end": 81.14,
        "tone": "white"
      },
      {
        "w": "hold",
        "t": 81.14,
        "end": 81.36,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 81.36,
    "endSec": 81.96,
    "words": [
      {
        "w": "the",
        "t": 81.36,
        "end": 81.54,
        "tone": "white"
      },
      {
        "w": "box",
        "t": 81.54,
        "end": 81.74,
        "tone": "white"
      },
      {
        "w": "and",
        "t": 81.74,
        "end": 81.96,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 81.96,
    "endSec": 82.5,
    "words": [
      {
        "w": "ask",
        "t": 81.96,
        "end": 82.16,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 82.16,
        "end": 82.32,
        "tone": "white"
      },
      {
        "w": "clerk,",
        "t": 82.32,
        "end": 82.5,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 82.5,
    "endSec": 83.56,
    "words": [
      {
        "w": "be",
        "t": 82.5,
        "end": 83.08,
        "tone": "white"
      },
      {
        "w": "honest.",
        "t": 83.08,
        "end": 83.38,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 83.82,
    "endSec": 84.58,
    "words": [
      {
        "w": "Is",
        "t": 83.82,
        "end": 83.9,
        "tone": "white"
      },
      {
        "w": "this",
        "t": 83.9,
        "end": 84.04,
        "tone": "white"
      },
      {
        "w": "actually",
        "t": 84.04,
        "end": 84.58,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 84.58,
    "endSec": 85.08,
    "words": [
      {
        "w": "good?",
        "t": 84.58,
        "end": 84.9,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 85.42,
    "endSec": 85.7,
    "words": [
      {
        "w": "And",
        "t": 85.42,
        "end": 85.48,
        "tone": "white"
      },
      {
        "w": "when",
        "t": 85.48,
        "end": 85.58,
        "tone": "white"
      },
      {
        "w": "you",
        "t": 85.58,
        "end": 85.7,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 85.7,
    "endSec": 86.24,
    "words": [
      {
        "w": "argue",
        "t": 85.7,
        "end": 85.96,
        "tone": "white"
      },
      {
        "w": "with",
        "t": 85.96,
        "end": 86.16,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 86.16,
        "end": 86.24,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 86.24,
    "endSec": 86.9,
    "words": [
      {
        "w": "friend",
        "t": 86.24,
        "end": 86.52,
        "tone": "white"
      },
      {
        "w": "over",
        "t": 86.52,
        "end": 86.78,
        "tone": "white"
      },
      {
        "w": "a",
        "t": 86.78,
        "end": 86.9,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 86.9,
    "endSec": 87.66,
    "words": [
      {
        "w": "movie",
        "t": 86.9,
        "end": 87.1,
        "tone": "white"
      },
      {
        "w": "actor,",
        "t": 87.1,
        "end": 87.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 87.86,
    "endSec": 88.72,
    "words": [
      {
        "w": "nobody",
        "t": 87.86,
        "end": 88.16,
        "tone": "white"
      },
      {
        "w": "can",
        "t": 88.16,
        "end": 88.42,
        "tone": "white"
      },
      {
        "w": "Google",
        "t": 88.42,
        "end": 88.72,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 88.72,
    "endSec": 89.114,
    "words": [
      {
        "w": "it.",
        "t": 88.72,
        "end": 88.96,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 89.18,
    "endSec": 89.94,
    "words": [
      {
        "w": "You",
        "t": 89.18,
        "end": 89.42,
        "tone": "white"
      },
      {
        "w": "just",
        "t": 89.42,
        "end": 89.6,
        "tone": "white"
      },
      {
        "w": "argue",
        "t": 89.6,
        "end": 89.94,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 89.94,
    "endSec": 90.82,
    "words": [
      {
        "w": "for",
        "t": 89.94,
        "end": 90.16,
        "tone": "white"
      },
      {
        "w": "40",
        "t": 90.16,
        "end": 90.58,
        "tone": "gold"
      },
      {
        "w": "minutes",
        "t": 90.58,
        "end": 90.82,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 90.82,
    "endSec": 91.42,
    "words": [
      {
        "w": "and",
        "t": 90.82,
        "end": 91.14,
        "tone": "white"
      },
      {
        "w": "go",
        "t": 91.14,
        "end": 91.3,
        "tone": "white"
      },
      {
        "w": "to",
        "t": 91.3,
        "end": 91.42,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 91.42,
    "endSec": 92.14,
    "words": [
      {
        "w": "bed",
        "t": 91.42,
        "end": 91.6,
        "tone": "white"
      },
      {
        "w": "mad.",
        "t": 91.6,
        "end": 91.96,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 92.94,
    "endSec": 93.86,
    "words": [
      {
        "w": "Fast",
        "t": 92.94,
        "end": 93.1,
        "tone": "white"
      },
      {
        "w": "forward",
        "t": 93.1,
        "end": 93.5,
        "tone": "white"
      },
      {
        "w": "one",
        "t": 93.5,
        "end": 93.86,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 93.86,
    "endSec": 94.38,
    "words": [
      {
        "w": "year.",
        "t": 93.86,
        "end": 94.2,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 94.7,
    "endSec": 95.66,
    "words": [
      {
        "w": "Life",
        "t": 94.7,
        "end": 94.82,
        "tone": "green"
      },
      {
        "w": "got",
        "t": 94.82,
        "end": 95.02,
        "tone": "white"
      },
      {
        "w": "slower,",
        "t": 95.02,
        "end": 95.48,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 95.94,
    "endSec": 96.36,
    "words": [
      {
        "w": "harder,",
        "t": 95.94,
        "end": 96.18,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 96.64,
    "endSec": 97.32,
    "words": [
      {
        "w": "and",
        "t": 96.64,
        "end": 96.7,
        "tone": "white"
      },
      {
        "w": "way",
        "t": 96.7,
        "end": 97.06,
        "tone": "white"
      },
      {
        "w": "less",
        "t": 97.06,
        "end": 97.32,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 97.32,
    "endSec": 97.98,
    "words": [
      {
        "w": "convenient.",
        "t": 97.32,
        "end": 97.8,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 98.22,
    "endSec": 99.18,
    "words": [
      {
        "w": "Yet",
        "t": 98.22,
        "end": 98.42,
        "tone": "white"
      },
      {
        "w": "nobody",
        "t": 98.42,
        "end": 98.92,
        "tone": "white"
      },
      {
        "w": "lies",
        "t": 98.92,
        "end": 99.18,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 99.18,
    "endSec": 99.88,
    "words": [
      {
        "w": "awake",
        "t": 99.18,
        "end": 99.5,
        "tone": "white"
      },
      {
        "w": "at",
        "t": 99.5,
        "end": 99.68,
        "tone": "white"
      },
      {
        "w": "two",
        "t": 99.68,
        "end": 99.88,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 99.88,
    "endSec": 100.34,
    "words": [
      {
        "w": "in",
        "t": 99.88,
        "end": 100.0,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 100.0,
        "end": 100.08,
        "tone": "white"
      },
      {
        "w": "morning",
        "t": 100.08,
        "end": 100.34,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 100.34,
    "endSec": 101.26,
    "words": [
      {
        "w": "doomscrolling.",
        "t": 100.34,
        "end": 101.08,
        "tone": "red"
      }
    ]
  },
  {
    "startSec": 101.52,
    "endSec": 102.02,
    "words": [
      {
        "w": "You",
        "t": 101.52,
        "end": 101.62,
        "tone": "white"
      },
      {
        "w": "know",
        "t": 101.62,
        "end": 101.82,
        "tone": "white"
      },
      {
        "w": "your",
        "t": 101.82,
        "end": 102.02,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 102.02,
    "endSec": 102.88,
    "words": [
      {
        "w": "neighbors'",
        "t": 102.02,
        "end": 102.42,
        "tone": "white"
      },
      {
        "w": "names.",
        "t": 102.42,
        "end": 102.7,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 103.14,
    "endSec": 104.3,
    "words": [
      {
        "w": "Evenings",
        "t": 103.14,
        "end": 103.58,
        "tone": "white"
      },
      {
        "w": "feel",
        "t": 103.58,
        "end": 103.76,
        "tone": "white"
      },
      {
        "w": "twice",
        "t": 103.76,
        "end": 104.3,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 104.3,
    "endSec": 104.98,
    "words": [
      {
        "w": "as",
        "t": 104.3,
        "end": 104.54,
        "tone": "white"
      },
      {
        "w": "long.",
        "t": 104.54,
        "end": 104.8,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 105.26,
    "endSec": 105.74,
    "words": [
      {
        "w": "For",
        "t": 105.26,
        "end": 105.36,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 105.36,
        "end": 105.46,
        "tone": "white"
      },
      {
        "w": "first",
        "t": 105.46,
        "end": 105.74,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 105.74,
    "endSec": 106.72,
    "words": [
      {
        "w": "time",
        "t": 105.74,
        "end": 106.08,
        "tone": "white"
      },
      {
        "w": "in",
        "t": 105.91,
        "end": 106.08,
        "tone": "white"
      },
      {
        "w": "years,",
        "t": 106.08,
        "end": 106.54,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 107.18,
    "endSec": 108.42,
    "words": [
      {
        "w": "nobody",
        "t": 107.18,
        "end": 107.46,
        "tone": "white"
      },
      {
        "w": "feels",
        "t": 107.46,
        "end": 107.88,
        "tone": "white"
      },
      {
        "w": "lonely.",
        "t": 107.88,
        "end": 108.24,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 108.7,
    "endSec": 109.9,
    "words": [
      {
        "w": "Then",
        "t": 108.7,
        "end": 109.02,
        "tone": "white"
      },
      {
        "w": "one",
        "t": 109.02,
        "end": 109.5,
        "tone": "gold"
      },
      {
        "w": "quiet",
        "t": 109.5,
        "end": 109.9,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 109.9,
    "endSec": 110.36,
    "words": [
      {
        "w": "night,",
        "t": 109.9,
        "end": 110.18,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 110.52,
    "endSec": 111.24,
    "words": [
      {
        "w": "your",
        "t": 110.52,
        "end": 110.62,
        "tone": "white"
      },
      {
        "w": "dusty",
        "t": 110.62,
        "end": 111.02,
        "tone": "white"
      },
      {
        "w": "old",
        "t": 111.02,
        "end": 111.24,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 111.24,
    "endSec": 112.76,
    "words": [
      {
        "w": "phone",
        "t": 111.24,
        "end": 111.56,
        "tone": "white"
      },
      {
        "w": "suddenly",
        "t": 111.56,
        "end": 112.14,
        "tone": "white"
      },
      {
        "w": "dings.",
        "t": 112.14,
        "end": 112.58,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 113.16,
    "endSec": 114.24,
    "words": [
      {
        "w": "One",
        "t": 113.16,
        "end": 113.34,
        "tone": "gold"
      },
      {
        "w": "tiny",
        "t": 113.34,
        "end": 113.84,
        "tone": "white"
      },
      {
        "w": "green",
        "t": 113.84,
        "end": 114.24,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 114.24,
    "endSec": 115.52,
    "words": [
      {
        "w": "Wi-Fi",
        "t": 114.24,
        "end": 114.76,
        "tone": "green"
      },
      {
        "w": "bar",
        "t": 114.76,
        "end": 115.06,
        "tone": "white"
      },
      {
        "w": "flickers",
        "t": 115.06,
        "end": 115.52,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 115.52,
    "endSec": 115.92,
    "words": [
      {
        "w": "on,",
        "t": 115.52,
        "end": 115.74,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 116.04,
    "endSec": 117.72,
    "words": [
      {
        "w": "and",
        "t": 116.04,
        "end": 116.14,
        "tone": "white"
      },
      {
        "w": "50,000",
        "t": 116.14,
        "end": 117.24,
        "tone": "gold"
      },
      {
        "w": "notifications",
        "t": 117.24,
        "end": 117.72,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 117.72,
    "endSec": 119.02,
    "words": [
      {
        "w": "explode",
        "t": 117.72,
        "end": 118.46,
        "tone": "gold"
      },
      {
        "w": "across",
        "t": 118.46,
        "end": 118.8,
        "tone": "white"
      },
      {
        "w": "the",
        "t": 118.8,
        "end": 119.02,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 119.02,
    "endSec": 119.5,
    "words": [
      {
        "w": "screen.",
        "t": 119.02,
        "end": 119.32,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 119.84,
    "endSec": 120.42,
    "words": [
      {
        "w": "Be",
        "t": 119.84,
        "end": 119.96,
        "tone": "white"
      },
      {
        "w": "honest.",
        "t": 119.96,
        "end": 120.24,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 120.68,
    "endSec": 121.32,
    "words": [
      {
        "w": "After",
        "t": 120.68,
        "end": 120.88,
        "tone": "white"
      },
      {
        "w": "a",
        "t": 120.88,
        "end": 121.02,
        "tone": "white"
      },
      {
        "w": "full",
        "t": 121.02,
        "end": 121.32,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 121.32,
    "endSec": 122.02,
    "words": [
      {
        "w": "year",
        "t": 121.32,
        "end": 121.62,
        "tone": "gold"
      },
      {
        "w": "of",
        "t": 121.62,
        "end": 121.84,
        "tone": "white"
      },
      {
        "w": "real",
        "t": 121.84,
        "end": 122.02,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 122.02,
    "endSec": 122.66,
    "words": [
      {
        "w": "life,",
        "t": 122.02,
        "end": 122.48,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 122.78,
    "endSec": 123.48,
    "words": [
      {
        "w": "would",
        "t": 122.78,
        "end": 122.92,
        "tone": "white"
      },
      {
        "w": "you",
        "t": 122.92,
        "end": 123.08,
        "tone": "white"
      },
      {
        "w": "reconnect",
        "t": 123.08,
        "end": 123.48,
        "tone": "green"
      }
    ]
  },
  {
    "startSec": 123.48,
    "endSec": 124.36,
    "words": [
      {
        "w": "in",
        "t": 123.48,
        "end": 123.74,
        "tone": "white"
      },
      {
        "w": "two",
        "t": 123.74,
        "end": 123.98,
        "tone": "gold"
      },
      {
        "w": "seconds",
        "t": 123.98,
        "end": 124.36,
        "tone": "gold"
      }
    ]
  },
  {
    "startSec": 124.36,
    "endSec": 125.64,
    "words": [
      {
        "w": "or",
        "t": 124.36,
        "end": 125.02,
        "tone": "white"
      },
      {
        "w": "turn",
        "t": 125.02,
        "end": 125.52,
        "tone": "white"
      },
      {
        "w": "it",
        "t": 125.52,
        "end": 125.64,
        "tone": "white"
      }
    ]
  },
  {
    "startSec": 125.64,
    "endSec": 126.32,
    "words": [
      {
        "w": "off",
        "t": 125.64,
        "end": 125.76,
        "tone": "red"
      },
      {
        "w": "forever?",
        "t": 125.76,
        "end": 126.14,
        "tone": "red"
      }
    ]
  }
];
