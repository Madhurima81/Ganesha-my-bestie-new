const mockHowl = { play: jest.fn(() => 7), stop: jest.fn(), fade: jest.fn(), volume: jest.fn(() => 0.4) };
jest.mock('howler', () => ({ Howl: jest.fn((opts) => { opts.onload(); return mockHowl; }) }));
jest.mock('../utils/soundPrefs', () => ({ isSfxOn: () => true }));
jest.mock('./SoundManager', () => ({}));

const { sfx } = require('./sfx');

beforeEach(() => { jest.useFakeTimers(); jest.clearAllMocks(); });
afterEach(() => jest.useRealTimers());

test('a quick tap makes no hold sound', () => {
  const stop = sfx.hold('holdCalm');
  jest.advanceTimersByTime(200);
  stop();
  jest.advanceTimersByTime(1000);
  expect(mockHowl.play).not.toHaveBeenCalled();
});

test('holding starts the sound; lifting fades and stops it once', () => {
  const stop = sfx.hold('holdCalm');
  jest.advanceTimersByTime(300);
  expect(mockHowl.play).toHaveBeenCalledTimes(1);
  stop();
  stop();
  jest.advanceTimersByTime(200);
  expect(mockHowl.stop).toHaveBeenCalledTimes(1);
  expect(mockHowl.stop).toHaveBeenCalledWith(7);
});
