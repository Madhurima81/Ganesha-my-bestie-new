// Word start times in the recorded "Say with me" lines, measured from each MP3.
//
// `t` = when the word is ACTUALLY heard (acoustic onset, seconds). Measured 2026-12-02 for
// mountain-modak-46.mp3 with a wav2vec2 forced aligner (CTC, word starts nudged ~0.03 s earlier for its
// known lateness) and cross-checked against the waveform: "can", "keep", "going" and "at" agreed within
// ~0.02 s. Do not bake any device delay into these numbers.
//
// READ_ALONG_LEAD_S = how much earlier than the heard word the highlight should switch, so it LOOKS in sync
// on a real device (audio output delay, plus the screen refresh). The card subtracts it. One number for every
// line: tune it once on the iPad with /read-along-tuner.html (shift slider) and paste the value here.
// (Start 0.12 s; before 2026-12-02 an 80 ms lead was baked into the times and still looked late on iPad.)
export const READ_ALONG_LEAD_S = 0.12;

export const READ_ALONG_LINES = {
  mooshika: {
    spokenText: 'Say with me, I can keep going, one small step at a time.',
    affirmation: 'I can keep going, one small step at a time.',
    audioUrl: '/audio/mountain-modak-46.mp3',
    words: [
      { w: 'I', t: 1.25 },
      { w: 'can', t: 1.40 },
      { w: 'keep', t: 1.60 },
      { w: 'going,', t: 1.90 },
      { w: 'one', t: 2.72 },
      { w: 'small', t: 2.94 },
      { w: 'step', t: 3.30 },
      { w: 'at', t: 3.76, group: 'at-a' },
      { w: 'a', t: 3.76, group: 'at-a' },
      { w: 'time.', t: 3.98 },
    ],
  },
};
