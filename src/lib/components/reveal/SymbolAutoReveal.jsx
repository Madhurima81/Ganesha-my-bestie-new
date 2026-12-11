import React, { useEffect, useRef, useState } from "react";
import { useGaneshaVoice } from "../../hooks/useGaneshaVoice";
import { sfx } from "../../audio/sfx";
import { getCollectionTarget } from "../../utils/collectionTarget";
import { getGifDurationMs } from "../../utils/gifDuration";
import useFreshAnimSrc from "../../hooks/useFreshAnimSrc";
import { getSymbolFirstFrame, getSymbolLastFrame } from "../../../zones/symbol-mountain/shared/symbolGifs";
import "./SymbolAutoReveal.css";

/**
 * SymbolAutoReveal — reusable across all 13 scenes
 *
 * Step 1  Symbol icon soft-floats in + sparkle burst      (~500 ms)
 * Step 2  Card materialises around the icon               (~550 ms slow fade)
 * Step 3  Pause — let the card settle                     (~280 ms)
 * Step 4  Card flips                                      (~580 ms)
 * Step 5  Back face shows affirmation — waits for tap
 * Step 6  User taps anywhere
 * Step 7  Card skin dissolves → icon flies to sidebar when target exists
 *         → sidebar icon blooms at ~680 ms → onComplete() at 1150 ms
 *
 * Props
 *   symbolId          string   – e.g. 'mooshika' — enables sidebar bloom
 *   symbolImage       string   – coloured icon src
 *   symbolName        string   – e.g. "Mooshika"
 *   affirmation       string   – e.g. "I can focus."
 *   sidebarTargetRect {x, y}   – delta from viewport centre → sidebar icon centre
 *   onComplete        function – called after the collect/fly finish
 */
export default function SymbolAutoReveal({
  symbolId,
  symbolImage: symbolImageProp,
  symbolName,
  affirmation,
  sidebarTargetRect,
  enableVoicePrompts = true,
  enableTapHintPrompt = true,
  stopVoiceOnTap = true,
  sayWithMeDelayMs = 450,
  onComplete,
}) {
  // Fresh copy per reveal so the play-once symbol animation starts from frame 1 on iPad
  // (a symbol already seen earlier, Continue, Play Again). Duration lookup still uses the file URL.
  const symbolImage = useFreshAnimSrc(symbolImageProp);
  // 'icon' → 'card' → 'flip' → 'ready' → 'fly'
  const [phase, setPhase] = useState("icon");

  // The symbol animation plays ON THE CARD, after the card has appeared (QA 2026-12-02, same for every
  // symbol incl. Tusk): the lone icon and the card front start on the animation's FIRST frame; the card
  // front switches to the (fresh) animation when the card appears; the flip waits for it to finish; the
  // back / fly-away icons use the finished last frame. Pictures with no first-frame still keep the old
  // behaviour (animation plays on the lone icon).
  const firstFrame = getSymbolFirstFrame(symbolImageProp);
  const lastFrame = getSymbolLastFrame(symbolImageProp);
  const animOnCard = Boolean(firstFrame);
  const soloSrc = animOnCard ? firstFrame : symbolImage;
  const frontSrc = animOnCard && phase === "icon" ? firstFrame : symbolImage;
  const backSrc = animOnCard ? (lastFrame || symbolImage) : symbolImage;
  const timers = useRef([]);
  const { speak, stop: stopSpokenVoice } = useGaneshaVoice();
  const voPlayedRef = useRef(false);
  const canScheduleHintRef = useRef(true);

  const after = (fn, ms) => {
    const id = setTimeout(fn, ms);
    timers.current.push(id);
  };

  // Dim the sidebar while the card is up so it reads as "not available yet".
  useEffect(() => {
    const sidebar = document.querySelector(".ganesha-sidebar");
    sidebar?.classList.add("sar-sidebar-dimmed");
    return () => sidebar?.classList.remove("sar-sidebar-dimmed");
  }, []);

  useEffect(() => {
    // Step 1 -> icon already visible by default
    canScheduleHintRef.current = true;
    let cancelled = false;
    sfx.play("revealSoft"); // shared discovery sound: heard as the card appears, before the GIF
    after(() => setPhase("card"), 380);

    // A play-once symbol GIF must finish before the card flips (it started playing at t=0).
    // Non-GIF pictures (or a GIF we cannot read) keep the normal timing.
    const baseFlipMs = 380 + 420 + 280;
    getGifDurationMs(symbolImageProp).then((gifMs) => {
      if (cancelled) return;
      // On-card animation starts when the card has appeared (380 icon + 420 fade-in), so wait for it too.
      const flipMs = animOnCard
        ? Math.min(Math.max(baseFlipMs, 380 + 420 + gifMs + 300), 6800)
        : Math.min(Math.max(baseFlipMs, gifMs + 300), 6000);
      after(() => setPhase("flip"), flipMs);
      after(() => setPhase("ready"), flipMs + 580);
    });

    return () => {
      cancelled = true;
      canScheduleHintRef.current = false;
      timers.current.forEach(clearTimeout);
      stopSpokenVoice();
    };
  }, [stopSpokenVoice, symbolImage]);

  // VO: fires once when card reaches "ready" state.
  useEffect(() => {
    if (phase !== "ready" || voPlayedRef.current) return;
    if (!enableVoicePrompts && !enableTapHintPrompt) return;
    voPlayedRef.current = true;

    const cleanAffirmation = (affirmation || "")
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[.!?]+$/, "");
    const sayWithMeLine = cleanAffirmation
      ? `Say with me, ${cleanAffirmation}.`
      : `Say with me, ${symbolName}.`;

    const scheduleCollectHint = (delayMs) => {
      const collectHintTimer = setTimeout(() => {
        speak("Tap to collect.", {
          age: 6,
          style: "child",
          moment: "encouragement",
        });
      }, delayMs);
      timers.current.push(collectHintTimer);
    };

    if (enableVoicePrompts) {
      const affirmationTimer = setTimeout(() => {
        speak(sayWithMeLine, {
          age: 6,
          style: "child",
          moment: "encouragement",
          onEnd: () => {
            if (enableTapHintPrompt && canScheduleHintRef.current) {
              scheduleCollectHint(1400);
            }
          },
        });
      }, sayWithMeDelayMs);
      timers.current.push(affirmationTimer);
    } else if (enableTapHintPrompt) {
      scheduleCollectHint(5000);
    }
  }, [
    phase,
    speak,
    affirmation,
    symbolName,
    enableVoicePrompts,
    enableTapHintPrompt,
    sayWithMeDelayMs,
  ]);

  // What these numbers mean:
  // 380ms -> icon float finishes
  // 420ms -> card fade in
  // 280ms -> micro anticipation pause
  // 580ms -> flip duration

  // Sidebar bloom: fires ~680 ms into flight, just before icon lands.
  useEffect(() => {
    if (phase !== "fly" || !symbolId || !sidebarTargetRect) return;

    const t = setTimeout(() => {
      const el = getCollectionTarget(symbolId);
      if (el) el.classList.add("sar-sidebar-bloom");
    }, 680);

    timers.current.push(t);
  }, [phase, symbolId, sidebarTargetRect]);

  const handleTap = () => {
    if (phase !== "ready") {
      if (phase === "fly") return;
      timers.current.forEach(clearTimeout);
      timers.current = [];
      canScheduleHintRef.current = true;
      stopSpokenVoice();
      voPlayedRef.current = false;
      setPhase("ready");
      return;
    }

    timers.current.forEach(clearTimeout);
    timers.current = [];
    canScheduleHintRef.current = false;
    if (stopVoiceOnTap) {
      stopSpokenVoice();
    }
    sfx.play("revealCollect"); // warm organ as the symbol flies to the sidebar
    setPhase("fly");
    after(() => onComplete?.(), sidebarTargetRect ? 1150 : 260);
  };

  const cardVisible = phase !== "icon";
  const flipped = phase === "flip" || phase === "ready" || phase === "fly";
  const flying = phase === "fly";
  const showParticles = phase === "icon" || phase === "card";

  return (
    // The overlay is modal (covers the sidebar) but only the card collects —
    // a stray tap on the backdrop or over the sidebar does nothing.
    <div className={`sar-overlay${cardVisible ? " sar-dimmed" : ""}`}>
      {showParticles && (
        <>
          <div className="sar-ring sar-ring-1" />
          <div className="sar-ring sar-ring-2" />
          <div className="sar-particle sar-p1" />
          <div className="sar-particle sar-p2" />
          <div className="sar-particle sar-p3" />
          <div className="sar-particle sar-p4" />
          <div className="sar-particle sar-p5" />
          <div className="sar-particle sar-p6" />
          <div className="sar-particle sar-p7" />
          <div className="sar-particle sar-p8" />
        </>
      )}

      <img
        src={soloSrc}
        alt=""
        className={`sar-solo sar-solo--${phase === "icon" ? "in" : "out"}`}
      />

      <div
        className={[
          "sar-wrap",
          cardVisible ? "sar-wrap--in" : "",
          flying ? "sar-wrap--fly" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={handleTap}
        style={
          flying && sidebarTargetRect
            ? {
                transform: `translate(${sidebarTargetRect.x}px, ${sidebarTargetRect.y}px) scale(0.3)`,
              }
            : undefined
        }
      >
        <div
          className={[
            "sar-card",
            flipped ? "sar-flipped" : "",
            phase === "ready" ? "sar-ready" : "",
            flying ? "sar-collapsing" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div className="sar-face sar-front">
            <img src={frontSrc} alt={symbolName} className="sar-icon" />
          </div>

          <div className="sar-face sar-back">
            <img
              src={backSrc}
              alt=""
              className={`sar-fly-icon${flying ? " sar-fly-icon--show" : ""}`}
            />

            <div className={`sar-back-body${flying ? " sar-back-body--gone" : ""}`}>
              {/* Phone landscape only (hidden by CSS elsewhere): symbol beside the text. */}
              <img src={backSrc} alt="" aria-hidden="true" className="sar-back-icon" />
              <div className="sar-back-text">
                <h3 className="sar-name">{symbolName}</h3>
                <p className="sar-affirmation">{affirmation}</p>
                <span className="sar-hint">Tap to collect</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
