// Word start times in the recorded "Say with me" lines, measured from each MP3.
// First pilot: Mooshika's Mandala symbol card. The times were generated from
// mountain-modak-46.mp3 with faster-whisper word timestamps. The pilot cues use
// an 80 ms lead to compensate for the observed late highlight; still needs an
// iPad / by-ear check before any other lines are added.
export const READ_ALONG_LINES = {
  mooshika: {
    spokenText: 'Say with me, I can keep going, one small step at a time.',
    affirmation: 'I can keep going, one small step at a time.',
    audioUrl: '/audio/mountain-modak-46.mp3',
    words: [
      { w: 'I', t: 1.20 },
      { w: 'can', t: 1.36 },
      { w: 'keep', t: 1.56 },
      { w: 'going,', t: 1.82 },
      { w: 'one', t: 2.74 },
      { w: 'small', t: 2.90 },
      { w: 'step', t: 3.22 },
      { w: 'at', t: 3.58, group: 'at-a' },
      { w: 'a', t: 3.58, group: 'at-a' },
      { w: 'time.', t: 4.04 },
    ],
  },
};
