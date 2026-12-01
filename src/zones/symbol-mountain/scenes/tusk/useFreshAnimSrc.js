import { useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Forest Friends helper: make a play-once animated webp start from frame 1 every time it is shown.
 *
 * Safari / iPad keeps a finished play-once animation finished for the same URL, so after Continue
 * or Play Again a happy-animal animation showed only its last frame. While `active` is true this
 * returns a fresh blob: URL made from the file (fetched once on mount, through the service worker
 * cache, so it works offline). Before the file is fetched it returns the plain URL.
 *
 *   const monkeySrc = useFreshAnimSrc(monkeyHappyImg, mangoDelivered);
 */
export default function useFreshAnimSrc(url, active) {
  const blobRef = useRef(null);
  const [freshSrc, setFreshSrc] = useState('');

  const makeFresh = () => {
    if (!blobRef.current) return '';
    return URL.createObjectURL(blobRef.current);
  };

  useEffect(() => {
    let alive = true;
    fetch(url)
      .then((r) => (r.ok ? r.blob() : null))
      .then((b) => {
        if (!alive || !b) return;
        blobRef.current = b;
        // Already showing (resumed into the happy state): switch to a fresh copy now.
        setFreshSrc((cur) => cur || (activeRef.current ? makeFresh() : ''));
      })
      .catch(() => {});
    return () => { alive = false; };
  }, [url]);

  const activeRef = useRef(active);
  activeRef.current = active;

  // Layout effect: the fresh copy is in place before the happy state is painted.
  useLayoutEffect(() => {
    setFreshSrc(active ? makeFresh() : '');
  }, [active]);

  // Free the previous copy a little after it is replaced (an image crossfade may still use it).
  useEffect(() => {
    if (!freshSrc) return undefined;
    return () => { setTimeout(() => URL.revokeObjectURL(freshSrc), 2000); };
  }, [freshSrc]);

  return freshSrc || url;
}
