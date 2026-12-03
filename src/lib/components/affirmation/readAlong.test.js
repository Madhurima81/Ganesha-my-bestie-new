import { getReadAlong } from './AffirmationCard';
import { LEARNING_IDS, getLearningById } from '../../config/learningCatalog';

// Every card line must have a recording and exactly one time per word shown on the card.
test('every affirmation has read-along timings that match its words', () => {
  const cards = LEARNING_IDS.map((id) => ({ id, text: getLearningById(id)?.affirmation })).filter((c) => c.text);
  expect(cards).toHaveLength(16);
  cards.forEach(({ id, text }) => {
    const clean = text.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
    const readAlong = getReadAlong(`Say with me, ${clean}.`);
    expect([id, readAlong?.times.length]).toEqual([id, clean.split(' ').length]);
    expect([...readAlong.times].sort((a, b) => a - b)).toEqual(readAlong.times);
  });
});
