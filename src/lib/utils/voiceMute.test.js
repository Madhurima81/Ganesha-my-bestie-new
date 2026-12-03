import { isVoiceMuted, resetVoiceMuteOnce, VOICE_PREF_KEY } from './voiceMute';

beforeEach(() => localStorage.clear());

test('a stored "voice off" from the removed mute buttons is switched back on', () => {
  localStorage.setItem(VOICE_PREF_KEY, 'false');
  resetVoiceMuteOnce();
  expect(isVoiceMuted()).toBe(false);
});

test('the reset runs only once', () => {
  resetVoiceMuteOnce();
  localStorage.setItem(VOICE_PREF_KEY, 'false');
  resetVoiceMuteOnce();
  expect(isVoiceMuted()).toBe(true);
});
