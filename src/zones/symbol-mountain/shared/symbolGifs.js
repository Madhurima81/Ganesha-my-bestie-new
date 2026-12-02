// Animated pictures for the 8 Symbol Mountain symbols.
// One source of truth: the symbol auto-reveal, mandala, closing modal, sidebar/mandala cards and For Parents all
// import from here. Each GIF plays once and rests on its last frame.
import mooshika from './images/symbol-gifs/mooshika-anim.webp';
import trunk from './images/symbol-gifs/trunk-anim.webp';
import belly from './images/symbol-gifs/belly-anim.webp';
import eyes from './images/symbol-gifs/eyes-anim.webp';
import ears from './images/symbol-gifs/ears-anim.webp';
import tusk from './images/symbol-gifs/tusk-anim.webp';
import lotus from './images/symbol-gifs/lotus-anim.webp';
import modak from './images/symbol-gifs/modak-anim.webp';

// The LAST frame of each GIF as a still picture, so tiles/buttons that cannot animate match the GIF they open.
import mooshikaStill from './images/symbol-gifs/mooshika-still.webp';
import trunkStill from './images/symbol-gifs/trunk-still.webp';
import bellyStill from './images/symbol-gifs/belly-still.webp';
import eyesStill from './images/symbol-gifs/eyes-still.webp';
import earsStill from './images/symbol-gifs/ears-still.webp';
import tuskStill from './images/symbol-gifs/tusk-still.webp';
import lotusStill from './images/symbol-gifs/lotus-still.webp';
import modakStill from './images/symbol-gifs/modak-still.webp';

// The FIRST frame of each GIF as a still: the reveal card's lone icon shows it, and the card front starts on it,
// so the animation visibly begins on the card (not before it). QA 2026-12-02.
import mooshikaFirst from './images/symbol-gifs/mooshika-first.webp';
import trunkFirst from './images/symbol-gifs/trunk-first.webp';
import bellyFirst from './images/symbol-gifs/belly-first.webp';
import eyesFirst from './images/symbol-gifs/eyes-first.webp';
import earsFirst from './images/symbol-gifs/ears-first.webp';
import tuskFirst from './images/symbol-gifs/tusk-first.webp';
import lotusFirst from './images/symbol-gifs/lotus-first.webp';
import modakFirst from './images/symbol-gifs/modak-first.webp';

// Same names the scenes already use for their coloured symbol pictures, so a scene only changes its import line.
export const symbolMooshikaColored = mooshika;
export const symbolTrunkColored = trunk;
export const symbolBellyColored = belly;
export const symbolEyesColored = eyes;
export const symbolEarsColored = ears;
export const symbolTuskColored = tusk;
export const symbolLotusColored = lotus;
export const symbolModakColored = modak;

// Lookup by symbol id (the sidebar card normalises ears/eyes to ear/eye).
export const SYMBOL_MOUNTAIN_GIFS = {
  mooshika, trunk, belly, bigbelly: belly, bigBelly: belly, eyes, eye: eyes, ears, ear: ears, tusk, lotus, modak,
};

export const SYMBOL_MOUNTAIN_STILLS = {
  mooshika: mooshikaStill, trunk: trunkStill, belly: bellyStill, bigbelly: bellyStill, bigBelly: bellyStill,
  eyes: eyesStill, eye: eyesStill, ears: earsStill, ear: earsStill, tusk: tuskStill, lotus: lotusStill, modak: modakStill,
};

// Reverse lookups by GIF url (what the scenes pass around): first frame / last frame of that same symbol.
const FIRST_BY_GIF = new Map([
  [mooshika, mooshikaFirst], [trunk, trunkFirst], [belly, bellyFirst], [eyes, eyesFirst],
  [ears, earsFirst], [tusk, tuskFirst], [lotus, lotusFirst], [modak, modakFirst],
]);
const STILL_BY_GIF = new Map([
  [mooshika, mooshikaStill], [trunk, trunkStill], [belly, bellyStill], [eyes, eyesStill],
  [ears, earsStill], [tusk, tuskStill], [lotus, lotusStill], [modak, modakStill],
]);
export const getSymbolFirstFrame = (gifUrl) => FIRST_BY_GIF.get(gifUrl) || null;
export const getSymbolLastFrame = (gifUrl) => STILL_BY_GIF.get(gifUrl) || null;