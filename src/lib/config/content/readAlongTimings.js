// Word start times in the recorded "Say with me" lines, measured from each MP3.
//
// `t` = when the word is ACTUALLY heard (acoustic onset, seconds). Measured 2026-12-02/03 from
// each MP3 with a wav2vec2 forced aligner (CTC, word starts nudged ~0.03 s earlier for its
// known lateness) and for mountain-modak-46 cross-checked against the waveform (agreed within ~0.02 s);
// the other 15 lines are aligner output only. Do not bake any device delay into these numbers.
//
// READ_ALONG_LEAD_S = how much earlier than the heard word the highlight should switch, so it LOOKS in sync
// on a real device (audio output delay, plus the screen refresh). The card subtracts it. One number for every
// line: tune it once on the iPad with /read-along-tuner.html (shift slider) and paste the value here.
// (Start 0.12 s; before 2026-12-02 an 80 ms lead was baked into the times and still looked late on iPad.)
export const READ_ALONG_LEAD_S = 0.12;

// Keyed by recording name. One time per word of the affirmation (the text on the card is never retyped here).
// Words with the same time light up together.
export const READ_ALONG_TIMES = {
  // i can keep going, one small step at a time.
  'mountain-modak-46': [1.25, 1.40, 1.60, 1.90, 2.72, 2.94, 3.30, 3.76, 3.76, 3.98],
  // i can have lots of feelings and keep going.
  'mountain-modak-47': [1.30, 1.40, 1.58, 1.92, 2.26, 2.40, 2.96, 3.21, 3.51],
  // i can learn, keep trying, and find joy.
  'mountain-modak-48': [1.29, 1.41, 1.65, 2.31, 2.60, 3.20, 3.42, 3.82],
  // i can be strong and gentle.
  'mountain-pond-14': [1.26, 1.36, 1.54, 1.74, 2.63, 2.83],
  // i can keep growing when things are hard.
  'mountain-pond-15': [1.22, 1.36, 1.68, 2.02, 2.56, 2.86, 3.33, 3.53],
  // i can focus on what matters.
  'mountain-symbols-36': [1.29, 1.37, 1.63, 2.20, 2.36, 2.64],
  // i can listen for what helps me.
  'mountain-symbols-37': [1.37, 1.49, 1.70, 2.16, 2.36, 2.64, 2.98],
  // i can use what i have to finish what i started.
  'mountain-symbols-38': [1.38, 1.48, 1.82, 2.00, 2.20, 2.34, 2.94, 3.16, 3.58, 3.79, 3.93],
  // i can change my plan and try another way.
  'river-grove-27': [1.29, 1.39, 1.61, 1.98, 2.16, 2.72, 2.88, 3.28, 3.66],
  // i can make space in my heart for others.
  'river-grove-28': [1.29, 1.39, 1.57, 1.81, 2.22, 2.34, 2.54, 2.84, 3.10],
  // i can find hope inside me.
  'river-bank-22': [1.39, 1.49, 1.74, 2.10, 2.62, 3.16],
  // i can see what is really there.
  'river-bank-23': [1.34, 1.46, 1.70, 2.04, 2.28, 2.49, 2.87],
  // i can solve one thing at a time.
  'river-nirvighnam-26': [1.33, 1.43, 1.65, 2.23, 2.39, 2.81, 2.81, 3.06],
  // i can ask for help when i need it.
  'river-nirvighnam-27': [1.34, 1.46, 1.76, 2.00, 2.18, 2.61, 2.81, 2.91, 3.19],
  // i can remember ganesha in everything i do.
  'river-sarvakaryeshu-43': [1.45, 1.57, 1.77, 2.21, 2.97, 3.32, 3.86, 3.98],
  // ganesha is always with me.
  'river-sarvakaryeshu-44': [1.25, 2.04, 2.36, 2.76, 2.96],
};
