// sfx.js — the ONE shared SFX engine. Scenes ask for a ROLE, never a file.
//
//   import { sfx } from '../audio/sfx';   sfx.play('correct');
//
// Rules enforced here (so no scene has to):
//   1. Parent Settings > Sound effects (isSfxOn) is always honoured.
//   2. SFX duck ~30% while a voice-over is speaking (setVoiceActive).
//   3. One reward sound at a time: inside REWARD_WINDOW_MS a lower-or-equal priority reward is
//      dropped; a higher one fades the earlier one out and takes over.
//   4. If an MP3 is missing/slow, the synthesized fallback plays so a tap is never silent.
// Legacy names (playChime, playGlow, 'success', 'error' ...) resolve through ALIASES.

import { Howl } from 'howler';
import { isSfxOn } from '../utils/soundPrefs';
import { ALIASES } from './sfxNames';
import {
  playUiTap as synthTap,
  playWrongTap as synthWrong,
  playMagicSparkle as synthSparkle,
  playMagicBloom as synthBloom,
  playDivineGlow as synthGlow,
  playCelebrationTwinkle as synthTwinkle,
  playCardRevealChime as synthChime,
} from './SoundManager';

const SFX_DIR = '/audio/sfx/';
const ROLE2_DIR = '/audio/sfx-role-mapping-2/';

// priority: 0 = interaction (never gated), 1+ = reward ladder. vol = base level 0-1.
export const ROLES = {
  tap:         { src: `${SFX_DIR}sfx-tap.mp3`,            vol: 0.32, priority: 0, fallback: synthTap },
  select:      { src: `${SFX_DIR}sfx-tap.mp3`,            vol: 0.34, priority: 0, fallback: synthTap },      // TODO own sound
  place:       { src: `${SFX_DIR}sfx-place.wav`,          vol: 0.33, priority: 0, fallback: synthTap },
  // Wooden tap (0.23s, approved). File peaks at -13 dBFS, ~7 dB under the chime's level at this setting: audible, gentler than `correct`.
  softWrong:   { src: `${SFX_DIR}sfx-soft-wrong-2.wav`,     vol: 0.55, priority: 0, fallback: synthWrong },
  idleHint:    { src: `${SFX_DIR}sfx-idle-hint.wav`,      vol: 0.22, priority: 0, fallback: synthChime },
  transition:  { src: `${SFX_DIR}sfx-transition-soft.mp3`, vol: 1, priority: 0, fallback: synthBloom },
  correct:     { src: `${SFX_DIR}sfx-chime-handpan.mp3`,          vol: 0.42, priority: 1, fallback: synthChime },
  discovery:   { src: `${SFX_DIR}sfx-discovery.wav`,      vol: 0.30, priority: 2, fallback: synthSparkle },
  bloom:       { src: `${SFX_DIR}sfx-reveal-bloom.wav`,   vol: 0.41, priority: 2, fallback: synthBloom },
  powerUnlock: { src: `${SFX_DIR}sfx-power-unlock.mp3`,   vol: 0.47, priority: 3, fallback: synthGlow },
  emotionalGlow:{ src: `${SFX_DIR}sfx-emotional-glow.wav`, vol: 0.47, priority: 3, fallback: synthGlow },
  celebration: { src: `${SFX_DIR}sfx-fireworks.mp3`,    vol: 0.7, priority: 4, fallback: synthTwinkle },
  zoneComplete:{ src: `${SFX_DIR}sfx-celebration.wav`,    vol: 0.48, priority: 5, fallback: synthTwinkle },   // TODO own sound
  // Animal calls (recorded, 1.6-2.7s). Played when an animal is rescued / boards; never over Sanskrit (see DROP_DURING_SANSKRIT).
  animalCow:      { src: `${SFX_DIR}sfx-cow-chew.mp3`,       vol: 1, priority: 0, fallback: () => {} },
  animalElephant: { src: `${SFX_DIR}sfx-elephant-drink.mp3`, vol: 1, priority: 0, fallback: () => {} },
  earWrongBush:   { src: `${SFX_DIR}sfx-ear-wrong-bush.mp3`, vol: 0.6,  priority: 0, fallback: () => {} }, // Ear game: wrong bush
  mooshikaRide: { src: `${SFX_DIR}sfx-mooshika-ride.mp3`, vol: 0.5, priority: 0, fallback: () => {} }, // ride to a zone (3s)
  // Nest game: one sound as each item settles into the nest (feather is the quietest).
  nestTwig:    { src: `${SFX_DIR}sfx-nest-twig.mp3`,    vol: 1,   priority: 0, fallback: () => {} },
  nestGrass:   { src: `${SFX_DIR}sfx-nest-grass.mp3`,   vol: 1,   priority: 0, fallback: () => {} },
  nestLeaf:    { src: `${SFX_DIR}sfx-nest-leaf.mp3`,    vol: 1,   priority: 0, fallback: () => {} },
  nestFeather: { src: `${SFX_DIR}sfx-nest-feather.mp3`, vol: 0.3, priority: 0, fallback: () => {} },
  animalMonkey:   { src: `${SFX_DIR}sfx-monkey-chew.mp3`,   vol: 0.65, priority: 0, fallback: () => {} },
  animalPeacock:  { src: `${SFX_DIR}sfx-peacock-happy.mp3`, vol: 0.4,  priority: 0, fallback: () => {} },
  // Eyes game: the find (mango / feather) and its flight to the animal.
  mangoPluck:    { src: `${SFX_DIR}sfx-mango-pluck.mp3`,    vol: 0.65, priority: 0, fallback: synthTap },
  featherRustle: { src: `${SFX_DIR}sfx-feather-rustle.mp3`, vol: 0.65, priority: 0, fallback: synthTap },
  flyAiry:       { src: `${SFX_DIR}sfx-fly-airy.mp3`,       vol: 0.55, priority: 0, fallback: () => {} },
  // Press-and-hold swell (soft continuous take #2). Started and stopped with sfx.hold(), never sfx.play().
  holdCalm:    { src: `${SFX_DIR}sfx-hold-gentle.mp3`,      vol: 0.5,  priority: 0, fallback: () => {} },
  // Modak bush swipe: a hand through leaves (1.4 s file, capped to 0.6 s with a soft fade). Interaction sound, never a reward.
  bushRustle:  { src: `${SFX_DIR}sfx-bush-rustle.mp3`,     vol: 0.5,  priority: 0, fallback: () => {}, maxMs: 600, fadeMs: 200 },
  // A flower landing in the basket: a delicate natural sound (0.55 s). Same sound for every flower.
  flowerDrop:  { src: `${SFX_DIR}sfx-flower-natural.mp3`,     vol: 0.33,  priority: 0, fallback: () => {} },
  // Modak branch: heard as the child pulls it down (first two movements of the recording, 1.8 s).
  branchMove:  { src: `${SFX_DIR}sfx-branch-move.mp3`,     vol: 0.5,  priority: 0, fallback: () => {} },
  // Modak marsh: Mooshika lands on a safe spot (0.7 s of a wet, muddy step).
  marshStep:   { src: `${SFX_DIR}sfx-marsh-step.mp3`,      vol: 0.5,  priority: 0, fallback: () => {} },
  // Modak garland: the garland reaches Ganesha (2.6 s bell, CC0 recording). The line follows the strike.
  templeBell:  { src: `${SFX_DIR}sfx-temple-bell.mp3`,     vol: 0.6,  priority: 0, fallback: () => {} },
  // Modak belly beat: all six flowers are in, heard before the feelings line (bamboo wind chimes, 2 s).
  flowersAll:  { src: `${SFX_DIR}sfx-flowers-bamboo.mp3`,     vol: 0.5,  priority: 0, fallback: () => {} },
  // Modak natural set (bamboo, kalimba, breeze). No metallic sounds.
  bellyGlow:    { src: `${SFX_DIR}sfx-belly-breeze.mp3`,    vol: 0.5,  priority: 0, fallback: () => {} },
  revealSoft:   { src: `${SFX_DIR}sfx-reveal-onebeat-long.mp3`,  vol: 0.5,  priority: 2, fallback: () => {} },
  revealCollect:{ src: `${SFX_DIR}sfx-reveal-collect.mp3`,  vol: 0.75, priority: 2, fallback: () => {} }, // tap to collect on a reveal card
  garlandPetal: { src: `${SFX_DIR}sfx-garland-petal.mp3`,   vol: 0.5,  priority: 0, fallback: () => {} }, // game 3: a tapped flower joins the garland
  // Pond rock: holdRock runs under the press and hold (sfx.hold), rockMoves when the rock gives way.
  holdRock:     { src: `${SFX_DIR}sfx-hold-rock.mp3`,       vol: 0.55, priority: 0, fallback: () => {} },
  rockMoves:    { src: `${SFX_DIR}sfx-rock-moves.mp3`,      vol: 0.6,  priority: 0, fallback: () => {} },
  flowerBrush:  { src: `${SFX_DIR}sfx-flower-brush.mp3`,    vol: 0.5,  priority: 0, fallback: () => {} }, // Pond: swiping the flowers
  lotusBloom:   { src: `${SFX_DIR}sfx-lotus-bloom.mp3`,     vol: 0.55, priority: 0, fallback: () => {} }, // Pond: the bud opens
  flowersPart: { src: `${SFX_DIR}sfx-flowers-part.mp3`,    vol: 0.8,  priority: 3, fallback: synthGlow }, // Pond: the flowers have parted
  padLand:     { src: `${SFX_DIR}sfx-lily-pad-land.mp3`,  vol: 0.45, priority: 0, fallback: synthTap }, // Vakratunda scene: a lily pad or log lands
  holdLight:   { src: `${SFX_DIR}sfx-hold-light.mp3`,     vol: 0.8,  priority: 0, fallback: () => {} }, // Samaprabha: light gathers while a clue is held (sfx.hold)
  stoneHold:   { src: `${SFX_DIR}sfx-stone-hold.mp3`,     vol: 0.4,  priority: 0, fallback: () => {} }, // Nirvighnam: pushing against the rock (sfx.hold)
  stoneShift:  { src: `${SFX_DIR}sfx-stone-shift.mp3`,    vol: 0.3,  priority: 0, fallback: () => {} }, // Nirvighnam: the rock moves away
  branchScrape:{ src: `${SFX_DIR}sfx-branch-scrape.mp3`,  vol: 0.9,  priority: 0, fallback: () => {} }, // Nirvighnam: the branch is moved aside
  reedsRustle: { src: `${SFX_DIR}sfx-reeds-rustle.mp3`,   vol: 0.7,  priority: 0, fallback: () => {} }, // Nirvighnam: the reeds clear
  logsLift:    { src: `${SFX_DIR}sfx-logs-lift.mp3`,      vol: 0.35, priority: 0, fallback: () => {} }, // Kurumedeva: the elephant lifts and carries the logs
  ropeTie:     { src: `${SFX_DIR}sfx-rope-tie.mp3`,       vol: 0.4,  priority: 0, fallback: () => {} }, // Kurumedeva: the monkey pulls the knot tight
  logsDown:    { src: `${SFX_DIR}sfx-logs-down.mp3`,      vol: 0.4,  priority: 0, fallback: () => {} }, // Kurumedeva: the elephant sets the logs down
  plankPlace:  { src: `${SFX_DIR}sfx-plank-place.mp3`,    vol: 0.45, priority: 0, fallback: () => {} }, // Kurumedeva: each plank laid on the bridge
  symbolFound: { src: `${SFX_DIR}sfx-symbol-found.mp3`,   vol: 0.45, priority: 0, fallback: () => {} }, // Sarvada: a hidden symbol pops out
  beforeMandala:{ src: `${SFX_DIR}sfx-fireworks.mp3`,  vol: 0.7, priority: 4, fallback: () => {} },
  frogHop:     { src: `${ROLE2_DIR}sfx-frog-hop.mp3`,     vol: 0.35, priority: 0, fallback: synthTap },
  // The file runs 3.0s; the cue is capped to 1.1s with a natural 0.45s fade so the full word never plays under it.
  frogReunion: { src: `${ROLE2_DIR}sfx-frog-reunion.mp3`, vol: 0.40, priority: 1, fallback: synthChime, maxMs: 1100, fadeMs: 450 },
};

// Old names -> role: the table lives in sfxNames.js so the Sound Lab and usage script share it.
export { ALIASES };

const REWARD_WINDOW_MS = 400;
const TAP_THROTTLE_MS = 60;
const VO_DUCK_FACTOR = 0.7;

// Sanskrit safety net: while a syllable/word is being spoken, small effects must not land on top of it.
// They are DROPPED, never held or replayed afterwards (a late "place" or error cue would be confusing).
const DROP_DURING_SANSKRIT = new Set(['bushRustle', 'flowerDrop', 'branchMove', 'marshStep', 'flowersAll', 'templeBell', 'bellyGlow', 'garlandPetal', 'rockMoves', 'stoneShift', 'branchScrape', 'reedsRustle', 'logsLift', 'ropeTie', 'logsDown', 'plankPlace', 'symbolFound', 'flowerBrush', 'lotusBloom', 'padLand', 'tap', 'select', 'idleHint', 'softWrong', 'place', 'animalCow', 'animalElephant', 'animalMonkey', 'animalPeacock', 'mangoPluck', 'featherRustle', 'flyAiry', 'earWrongBush', 'nestTwig', 'nestGrass', 'nestLeaf', 'nestFeather']);
// Reward effects are skipped during Sanskrit so pronunciation stays clear.
const REWARD_DURING_SANSKRIT = new Set(['correct', 'discovery', 'bloom', 'powerUnlock', 'emotionalGlow', 'celebration', 'zoneComplete', 'frogReunion', 'flowersPart', 'revealSoft', 'revealCollect', 'beforeMandala']);
let _sanskritEl = null;       // the <audio> currently speaking a syllable/word

const _howls = {};
const _ready = {};            // true = MP3 loaded, false = failed -> synth
let _voiceActive = false;
let _masterScale = 0.85;      // overall SFX trim: midway between the two old engines (A louder, B quieter)
let _last = { priority: -1, at: 0, howl: null, id: null };
let _lastTapAt = 0;

const resolve = (name) => (ROLES[name] ? name : ALIASES[name] || null);

function getHowl(role) {
  if (_howls[role]) return _howls[role];
  const def = ROLES[role];
  _howls[role] = new Howl({
    src: [def.src],
    volume: def.vol,
    preload: true,
    onload: () => { _ready[role] = true; },
    onloaderror: () => { _ready[role] = false; },
  });
  return _howls[role];
}

const level = (def, base) => Math.min(1, Math.max(0, (base ?? def.vol) * _masterScale * (_voiceActive ? VO_DUCK_FACTOR : 1)));

// volumeOverride (optional): replaces the role's base level, e.g. the quiet 0.22 taps on the welcome screen.
function play(name, volumeOverride) {
  if (!isSfxOn()) return;
  const role = resolve(name);
  if (!role) {
    if (import.meta.env?.DEV) console.warn(`[sfx] unknown role "${name}"`);
    return;
  }
  const def = ROLES[role];
  // Idle guidance uses existing visual hints and spoken VO, not a separate chime.
  if (role === 'idleHint') return;
  const now = Date.now();

  if (_sanskritEl) {
    if (DROP_DURING_SANSKRIT.has(role) || REWARD_DURING_SANSKRIT.has(role)) {
      if (import.meta.env?.DEV) console.info(`[sfx] "${role}" skipped: Sanskrit audio playing`, _sanskritEl.currentSrc || _sanskritEl.src);
      return;
    }
  }

  if (def.priority === 0) {
    if (role === 'tap' && now - _lastTapAt < TAP_THROTTLE_MS) return; // double-fire guard
    if (role === 'tap') _lastTapAt = now;
  } else if (now - _last.at < REWARD_WINDOW_MS && _last.priority >= 0) {
    if (def.priority <= _last.priority) {
      if (import.meta.env?.DEV) console.info(`[sfx] "${role}" skipped: a stronger sound played just before`);
      return;
    }                         // weaker reward: drop
    try { _last.howl?.fade(_last.howl.volume(), 0, 80, _last.id); } catch { /* already done */ }
  }

  const vol = level(def, volumeOverride);
  const howl = getHowl(role);
  if (import.meta.env?.DEV) console.info(`[sfx] play "${role}"`, def.src);
  let id = null;
  if (_ready[role] === true) {
    howl.volume(vol);
    id = howl.play();
  } else {
    def.fallback(vol);   // still loading or missing -> synthesized stand-in
  }
  if (id !== null && def.maxMs) {   // cap a long file: fade out naturally, then stop (e.g. frogReunion)
    const fade = def.fadeMs || 400;
    setTimeout(() => {
      try { howl.fade(howl.volume(id), 0, fade, id); } catch { /* already gone */ }
      setTimeout(() => { try { howl.stop(id); } catch { /* already gone */ } }, fade + 40);
    }, Math.max(0, def.maxMs - fade));
  }
  if (def.priority > 0) _last = { priority: def.priority, at: now, howl: id !== null ? howl : null, id };
}

// A sound that lasts while the child keeps holding. Starts after delayMs (so a tap makes no sound),
// swells from quiet to the role's level, and returns stop(), which fades it out. Also stops if the app
// is hidden. Nothing is queued: if the file is not loaded yet, this hold is simply silent.
const HOLD_FADE_OUT_MS = 150;
function hold(name, { delayMs = 300, swellMs = 1200 } = {}) {
  const role = resolve(name);
  if (!role || !isSfxOn() || _sanskritEl) return () => {};
  const def = ROLES[role];
  const howl = getHowl(role);
  let id = null;
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', onHidden);
    if (id === null) return;
    try { howl.fade(howl.volume(id), 0, HOLD_FADE_OUT_MS, id); } catch { /* already gone */ }
    setTimeout(() => { try { howl.stop(id); } catch { /* already gone */ } }, HOLD_FADE_OUT_MS + 40);
  };
  const onHidden = () => { if (document.hidden) stop(); };
  const timer = setTimeout(() => {
    if (_ready[role] !== true || _sanskritEl) return;
    const vol = level(def);
    id = howl.play();
    if (import.meta.env?.DEV) console.info(`[sfx] hold "${role}"`, def.src);
    howl.volume(vol * 0.3, id);
    howl.fade(vol * 0.3, vol, swellMs, id);
  }, delayMs);
  document.addEventListener('visibilitychange', onHidden);
  return stop;
}

// Register a syllable/word <audio>. Listens to the element's own events, so every way it can end
// (finished, paused by stopVoice, errored, source cleared) releases the guard.
function guardAudio(audio) {
  if (!audio || typeof audio.addEventListener !== 'function') return;
  if (audio.__gmbGuarded) return; // shared voice players are reused: attach once
  audio.__gmbGuarded = true;
  audio.addEventListener('play', () => { _sanskritEl = audio; });
  const end = () => {
    if (_sanskritEl !== audio) return;
    _sanskritEl = null;
  };
  ['ended', 'pause', 'error', 'abort', 'emptied'].forEach((ev) => audio.addEventListener(ev, end));
}

export const sfx = {
  play,
  hold,
  guardAudio,
  preload: (roles = Object.keys(ROLES)) => roles.forEach((r) => { const k = resolve(r); if (k) getHowl(k); }),
  setVoiceActive: (on) => { _voiceActive = !!on; },
  setVolumeScale: (v) => { _masterScale = Math.min(1, Math.max(0, v)); },
  roles: () => Object.keys(ROLES),
  // Dev inspection (Sound Lab): true = MP3 loaded, false = failed (synth stand-in), undefined = loading.
  isLoaded: (role) => _ready[role],
  debug: () => ({ voiceActive: _voiceActive, scale: _masterScale, lastPriority: _last.priority, sanskritActive: !!_sanskritEl }),
};

export default sfx;
