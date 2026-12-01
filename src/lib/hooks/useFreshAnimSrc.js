import { useEffect, useMemo } from 'react';

/**
 * Make a PLAY-ONCE animated webp start from frame 1 every time it is shown.
 *
 * Safari / iPad (and Chrome on iPad, which is WebKit) keeps a finished play-once animation
 * finished for the same URL. So a symbol card, a happy-animal animation or a mandala petal that
 * had already played showed only its last frame after Continue, Play Again, or a second visit.
 *
 * Fix: each mount (or each time `active` turns on) gets its own blob: URL made from the file.
 * The file is fetched once per app session (through the service worker cache, so offline works)
 * and kept in memory; later copies are made instantly, with no flash of the last frame.
 *
 * Only URLs that look like our play-once animations (`-anim.webp` / hashed `-anim-xxxx.webp`)
 * are touched; anything else (stills, emoji strings, blink loops not named -anim) passes through.
 *
 *   const src = useFreshAnimSrc(symbolImage);          // fresh copy for this mount
 *   const src = useFreshAnimSrc(happyGif, isSolved);   // fresh copy each time isSolved turns true
 *
 * For images inside a .map(), use <FreshAnimImg> (lib/components/animation/FreshAnimImg.jsx).
 */
const blobCache = new Map();   // url -> Blob
const inFlight = new Map();    // url -> Promise

export const isPlayOnceAnim = (url) =>
  typeof url === 'string' && !url.startsWith('blob:') && !url.startsWith('data:') && /-anim[.-][^/]*$/i.test(url);

export const prefetchAnim = (url) => {
  if (!isPlayOnceAnim(url) || blobCache.has(url)) return Promise.resolve();
  if (inFlight.has(url)) return inFlight.get(url);
  const p = fetch(url)
    .then((r) => (r.ok ? r.blob() : null))
    .then((b) => { if (b) blobCache.set(url, b); })
    .catch(() => {})
    .finally(() => inFlight.delete(url));
  inFlight.set(url, p);
  return p;
};

export default function useFreshAnimSrc(url, active = true) {
  const eligible = active && isPlayOnceAnim(url);

  // First time this file is seen in the session it plays from the plain URL (it has never
  // played, so it starts at frame 1) and is fetched for every later showing. No mid-play swap.
  useEffect(() => {
    if (isPlayOnceAnim(url)) prefetchAnim(url);
  }, [url]);

  const src = useMemo(() => {
    if (!eligible) return url;
    const blob = blobCache.get(url);
    return blob ? URL.createObjectURL(blob) : url;
  }, [url, eligible]);

  // Free a copy shortly after it is replaced (a crossfade may still be showing it).
  useEffect(() => {
    if (typeof src !== 'string' || !src.startsWith('blob:')) return undefined;
    return () => { setTimeout(() => URL.revokeObjectURL(src), 2000); };
  }, [src]);

  return src;
}
