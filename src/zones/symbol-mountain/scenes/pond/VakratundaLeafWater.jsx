import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import leafPng from './assets/gmb_curved_leaf_transparent.png';
import fingerPng from '../../../../lib/components/feedback/assets/images/gesture-touch-finger-opt.webp';
import streamSvg from './assets/gmb_vakratunda_stream.svg';
import './VakratundaLeafWater.css';

// Coordinates are in the SAME 1024 x 670 stage as PondScene.
// Everything is computed from the LIVE water path; there are no leaf slots.
const VW = 1024;
const VH = 670;
const SOURCE = { x: 192, y: 441 };
// Hugs the visible rock in pond-big-rock.webp (measured: ~194 x 123 px on the 1024 x 670 stage).
const ROCK = { x: 472, y: 447, rx: 100, ry: 63 };
const POND = { x: 750, y: 435, rx: 124, ry: 66 };
const STEP = 7;
const MAX_STEPS = 125; // longest successful route is ~111 steps (measured), so 125 never blocks a real solution
const DEFAULT_GEOMETRY = { source: SOURCE, rock: ROCK, pond: POND };
const DEFAULT_LEAVES = [
  { id: 1, x: 380, y: 263, angle: -38 },
  { id: 2, x: 600, y: 380, angle: -35 },
];
// The leaf picture is 130 x 60; its visible body is a little smaller. Contact strip is slightly
// forgiving (child fingers) but the water must really cross the leaf.
const LEAF_HALF_LEN = 60;
const LEAF_HALF_WIDTH = 26;
// Invisible drag boundary: a leaf never goes under the symbol sidebar on the right (stage x ≈ 945+).
const LEAF_MAX_X = 850;
// A leaf may point down and back towards the pond (up to 110°), so from ANY spot on the water there
// is a turn that reaches the lotus (measured: 0 of 38 spots fail; at 68° the right-most 3 could not).
const MAX_DOWN_TURN = 110;
const THIRD_LEAF ={ id: 3, x: 735, y: 310, angle: -28 };

// Layout-debug helpers: pondLayout stores stage-% points; the game works in 1024x670 stage px.
const pxX = (pct) => (pct / 100) * VW;
const pxY = (pct) => (pct / 100) * VH;
export function layoutToLeafGeometry(layout) {
  const oval = (entry, base) => {
    const rx = pxX(entry.size);
    return { x: pxX(entry.x), y: pxY(entry.y), rx, ry: rx * (base.ry / base.rx) };
  };
  return {
    source: { x: pxX(layout.leafSource.x), y: pxY(layout.leafSource.y) },
    rock: oval(layout.leafRock, ROCK),
    pond: oval(layout.leafPond, POND),
  };
}
export function layoutToLeafStarts(layout) {
  return [1, 2, 3].map((id) => ({ id, x: pxX(layout[`leaf${id}`].x), y: pxY(layout[`leaf${id}`].y) }));
}
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const hitsOval = (x, y, oval) =>
  ((x - oval.x) / oval.rx) ** 2 + ((y - oval.y) / oval.ry) ** 2 < 1;

/**
 * Low-cost flow approximation, NOT an answer-slot puzzle.
 * - The stream moves until it meets the rock or the scene edge.
 * - A leaf affects water ONLY when the moving tip actually touches it.
 * - Leaf angle sets the direction for a short distance; then flow slowly levels out.
 * - Each leaf affects the stream once per recalculation, so a leaf cannot
 *   repeatedly spin water in circles.
 * - Reaching the pond is determined by water geometry, not leaf count/placement.
 */
export function simulateVakratundaFlow(leaves, geometry = DEFAULT_GEOMETRY) {
  const { source, rock, pond } = geometry;
  let x = source.x;
  let y = source.y;
  let angle = 0;
  let targetAngle = 0;
  let remainingSteer = 0;
  const points = [[x, y]];
  const contacts = [];
  const used = new Set();
  let reason = 'spent'; // ran out of length without reaching anything: it fades away

  for (let i = 0; i < MAX_STEPS; i += 1) {
    if (remainingSteer <= 0) {
      let closest = null;
      let closestDistance = Infinity;
      leaves.forEach((leaf) => {
        if (used.has(leaf.id)) return;
        // Contact = the water passes over the leaf's own body (a strip along its length, turned
        // with the leaf), not "near its centre": the water must visibly meet the leaf.
        const a = leaf.angle * Math.PI / 180;
        const dx = x - leaf.x;
        const dy = y - leaf.y;
        const along = dx * Math.cos(a) + dy * Math.sin(a);
        const across = -dx * Math.sin(a) + dy * Math.cos(a);
        if (Math.abs(along) > LEAF_HALF_LEN || Math.abs(across) > LEAF_HALF_WIDTH) return;
        const distance = Math.abs(across);
        if (distance < closestDistance) {
          closest = leaf;
          closestDistance = distance;
        }
      });
      if (closest) {
        used.add(closest.id);
        contacts.push({ id: closest.id, x, y });
        targetAngle = closest.angle * Math.PI / 180;
        remainingSteer = 155;
      }
    }
    if (remainingSteer > 0) {
      remainingSteer -= STEP;
      // Curve onto the leaf's direction over a few steps instead of a hard elbow.
      angle += (targetAngle - angle) * 0.35;
    } else angle += (0 - angle) * 0.055;
    angle = clamp(angle, -1.18, MAX_DOWN_TURN * Math.PI / 180);

    const nextX = x + Math.cos(angle) * STEP;
    const nextY = y + Math.sin(angle) * STEP;
    if (nextX >= VW - 8 || nextY < 66 || nextY > VH - 15) {
      reason = 'edge';
      break;
    }
    if (hitsOval(nextX, nextY, rock)) {
      reason = 'rock';
      break;
    }
    x = nextX;
    y = nextY;
    points.push([x, y]);
    if (hitsOval(x, y, pond)) {
      reason = 'pond';
      break;
    }
  }
  return { points, contacts, used, reason };
}

// A smooth path from simulated samples. Avoid hundreds of visibly straight links.
function smoothPath(points) {
  if (points.length < 2) return '';
  const start = points[0];
  let path = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const [x, y] = points[i];
    const [nextX, nextY] = points[i + 1];
    path += `Q${x.toFixed(1)} ${y.toFixed(1)} ${((x + nextX) / 2).toFixed(1)} ${((y + nextY) / 2).toFixed(1)}`;
  }
  const last = points[points.length - 1];
  path += `L${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return path;
}


// ---- Hint ladder (GMB Hint Standard v1: L1 visual 10s, L2 visual+VO 18s, L3 = 8s after the L2 line ends) ----
const L1_MS = 10000;
const L2_MS = 18000;
const L3_GAP_MS = 8000;
const L2_END_LIMIT_MS = 12000; // the speech "ended" event is not always sent: never wait on it forever
const TICK_MS = 250;
const FINGER_SIZE = 96;
const HINT_LINES = {
  placeFirst: ['leafHintPlaceL2', 'leafHintPlaceL3'],
  placeSecond: ['leafHintSecondPlaceL2', 'leafHintSecondPlaceL3'],
  rotateSecond: ['leafHintSecondRotateL2', 'leafHintSecondRotateL3'],
  adjust: ['leafHintGuideL2', 'leafHintGuideL3'],
};
// The blue touch circle of the hand image sits ~38% across / 18% down the picture.
const fingerAt = (x, y) => ({ x: x - FINGER_SIZE * 0.38, y: y - FINGER_SIZE * 0.18 });

function nearestPoint(points, x, y) {
  let best = points[0];
  let bestDist = Infinity;
  points.forEach((p) => {
    const d = Math.hypot(p[0] - x, p[1] - y);
    if (d < bestDist) { bestDist = d; best = p; }
  });
  return { point: best, dist: bestDist };
}

// A fingertip that slides a short way and fades: shows HOW to drag, never where to put the leaf.
function FingerDrag({ x, y, dx, dy, dur = 2.4 }) {
  const p = fingerAt(x, y);
  return (
    <g pointerEvents="none" className="vak-leaf-game__finger">
      <animateTransform attributeName="transform" type="translate"
        values={`0 0;0 0;${dx} ${dy};${dx} ${dy};0 0`} keyTimes="0;.15;.7;.85;1" dur={`${dur}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.12;.8;.92;1" dur={`${dur}s`} repeatCount="indefinite" />
      <image href={fingerPng} x={p.x} y={p.y} width={FINGER_SIZE} height={FINGER_SIZE} pointerEvents="none" />
    </g>
  );
}

// A fingertip that sweeps along the circle the round button travels on. It is drawn INSIDE the
// leaf's own group, so the leaf is never turned for the child: only the hand moves.
function FingerSwing({ sweep = 20, dur = 2.6 }) {
  const p = fingerAt(77, 0);
  return (
    <g pointerEvents="none" className="vak-leaf-game__finger">
      <animateTransform attributeName="transform" type="rotate"
        values={`${-sweep} 0 0;${sweep} 0 0;${-sweep} 0 0`} keyTimes="0;.5;1" dur={`${dur}s`} repeatCount="indefinite"
        calcMode="spline" keySplines=".4 0 .6 1;.4 0 .6 1" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur={`${dur}s`} repeatCount="indefinite" />
      <image href={fingerPng} x={p.x} y={p.y} width={FINGER_SIZE} height={FINGER_SIZE} pointerEvents="none" />
    </g>
  );
}

// Dry channel carried on from the painted source art to the muddy pond (iPad QA 2026-12-03). Drawn in the
// art's own coordinates (gmb_vakratunda_stream.svg, straight section) so colours and edges line up. It is a
// separate layer UNDER the mud picture, so the banks tuck into the mud; the water is not changed.
const ART_X = -9;
const ART_Y = 296;
const ART_SX = 705 / 1100;
const ART_SY = 236 / 370;
const BANK_FROM_X = 330; // stage px, hidden under the opaque part of the source art
function BankExtension({ toX, dx, dy }) {
  const a = (BANK_FROM_X - ART_X) / ART_SX;
  const b = (toX - ART_X) / ART_SX;
  const band = (top, bottom) => `M${a} ${top} L${b - 20} ${top} Q${b} ${(top + bottom) / 2} ${b - 20} ${bottom} L${a} ${bottom} Z`;
  const ramp = (id, y1, y2, stops) => (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y1} x2="0" y2={y2}>
      {stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
    </linearGradient>
  );
  const green = [[0, '#b2dd62'], [1, '#6fa941']];
  const brown = [[0, '#936041'], [0.6, '#aa6744'], [1, '#633c2c']];
  return (
    <svg className="vak-bank-extension" viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {ramp('vak-ext-upper-grass', 45, 181, green)}
        {ramp('vak-ext-upper-soil', 56, 207, brown)}
        {ramp('vak-ext-lower-soil', 142, 276, brown)}
        {ramp('vak-ext-lower-grass', 180, 310, green)}
      </defs>
      <g transform={`translate(${dx} ${dy}) translate(${ART_X} ${ART_Y}) scale(${ART_SX} ${ART_SY})`}>
        <path d={band(205, 250)} fill="#7d4c34" />
        <path d={band(176, 208)} fill="url(#vak-ext-upper-soil)" />
        <path d={band(246, 276)} fill="url(#vak-ext-lower-soil)" />
        <path d={band(159, 181)} fill="url(#vak-ext-upper-grass)" />
        <path d={band(281, 298)} fill="url(#vak-ext-lower-grass)" />
        <path d={`M${a} 173 L${b - 24} 173`} fill="none" stroke="#d5ae6b" strokeWidth="4" opacity=".75" strokeLinecap="round" />
        <path d={`M${a} 280 L${b - 24} 280`} fill="none" stroke="#537f32" strokeWidth="3.5" opacity=".5" strokeLinecap="round" />
        <path d="M690 159 l-4 -12 8 7 6 -8 1 15Z M830 298 l-5 -12 10 8 5 -10 1 16Z" fill="#6b9e39" opacity=".9" />
      </g>
    </svg>
  );
}

export default function VakratundaLeafWater({
  active = true,
  paused = false,
  onWaterReached = () => {},
  onFirstAttempt = () => {},
  onActionStart = () => {}, // child touched a leaf / handle: scene stops the speaking line and its hand
  allowThirdLeaf = false,
  showDebug = false,
  geometry = DEFAULT_GEOMETRY,
  leafStarts = null,
  // Voice + hint wiring from the scene (all optional, so the game also runs on its own).
  speakLine = null,       // (key, onEnd) => plays a scene VO line (sidebar-safe)
  isLineSpeaking = null,  // () => true while any scene line is speaking
  introDone = true,       // the opening line has finished: the hint clock may start
  scriptedWaterStage = null, // rock game: 0 blocked at rock, 1 blocked at flowers, 2 into the pond (no leaves)
  scriptedStops = null,       // { rockX, flowersX } in stage px: where the water stops at steps 0 and 1
  bankEndX = null,            // stage px: carry the painted banks on to here (inside the muddy pond picture)
  handCue = null,         // hand demo to show RIGHT NOW (set while the action word is spoken): place | placeFar | turn | turnBig | guide
}) {
  const [leaves, setLeaves] = useState(() => DEFAULT_LEAVES.map((leaf) => {
    const start = leafStarts?.find((s) => s.id === leaf.id);
    return start ? { ...leaf, x: start.x, y: start.y } : { ...leaf };
  }));
  const dragRef = useRef(null);
  // Layout debug: moving a leaf's start point in the panel repositions that leaf (until the
  // child has touched any leaf, so real play is never overridden).
  useEffect(() => {
    if (!leafStarts || dragRef.current) return;
    setLeaves((previous) => previous.map((leaf) => {
      const start = leafStarts.find((s) => s.id === leaf.id);
      return start && (start.x !== leaf.x || start.y !== leaf.y) && !leaf.moved ? { ...leaf, x: start.x, y: start.y } : leaf;
    }));
  }, [leafStarts]);
  const [selected, setSelected] = useState(null);
  const [extraAdded, setExtraAdded] = useState(false);
  const [hasAdjusted, setHasAdjusted] = useState(false);
  const [firstPlaced, setFirstPlaced] = useState(false);
  const [secondRotated, setSecondRotated] = useState(false);
  const [secondRotateIntroDone, setSecondRotateIntroDone] = useState(false);
  const [secondIntroDone, setSecondIntroDone] = useState(false);
  const [finished, setFinished] = useState(false);
  const [level, setLevel] = useState(0);
  const [handleCue, setHandleCue] = useState(false);
  const svgRef = useRef(null);
  const notifiedRef = useRef(false);
  // Leaf 1 is placement-only and has a fixed steering angle. Leaf 2 appears
  // as soon as Leaf 1 is placed in flowing water; only Leaf 2 rotates.
  const visibleLeaves = useMemo(
    () => firstPlaced ? leaves : leaves.filter((leaf) => leaf.id === 1),
    [leaves, firstPlaced]
  );
  const flow = useMemo(
    () => simulateVakratundaFlow(visibleLeaves.filter((leaf) => leaf.id !== 2 || leaf.moved), geometry),
    [visibleLeaves, geometry]
  );
  const { source, rock, pond } = geometry;
  const artEnd = 378; // painted banks stop just inside the rock
  const path = useMemo(() => smoothPath(flow.points), [flow.points]);
  // The painted SVG supplies the banks and the resting water up to the rock; live water sits on top.
  const atPond = secondRotated && flow.reason === 'pond' && flow.used.has(1) && flow.used.has(2);
  const tip = flow.points[flow.points.length - 1];
  // Water that reaches nothing (ran off the stage or out of length) thins out over its last ~150px
  // instead of running hard to the edge. The gradient lies along the end of the path.
  const fading = flow.reason === 'edge' || flow.reason === 'spent';
  const fadeFrom = flow.points[Math.max(0, flow.points.length - 22)];

  // Latest values for handlers that must not go stale mid-drag.
  const leavesRef = useRef(leaves);
  leavesRef.current = leaves;
  const flowRef = useRef(flow);
  flowRef.current = flow;
  // Once the water has touched leaf 2 it keeps its turn handle, even if moved out of the stream.
  const secondRotatableRef = useRef(false);
  if (flow.used.has(2)) secondRotatableRef.current = true;

  // Only three teaching beats. Never request rotation of Leaf 1.
  const secondLeaf = leaves.find((leaf) => leaf.id === 2) ?? null;
  const secondIsInFlow = firstPlaced && !!secondLeaf?.moved && flow.used.has(2);
  const stage = !firstPlaced ? 'placeFirst'
    : !secondIsInFlow ? 'placeSecond'
    : !secondRotated ? 'rotateSecond'
    : 'adjust';
  const targetLeafId = stage === 'placeFirst' ? 1 : 2;
  const placeLeaf = stage === 'placeFirst' ? leaves.find((l) => l.id === 1) :
    stage === 'placeSecond' ? secondLeaf : null;
  const otherLeaf = stage === 'placeSecond' ? secondLeaf : null;
  const canStartHints = introDone && (stage !== 'placeSecond' || secondIntroDone)
    && (stage !== 'rotateSecond' || secondRotateIntroDone);

  // ---- voice helpers ----
  const speakingNow = useCallback(() => !!(isLineSpeaking && isLineSpeaking()), [isLineSpeaking]);
  const waitTimersRef = useRef(new Set());
  // Coaching lines never cut a line that is speaking: wait for it to end (up to ~8s), then speak.
  const speakWhenFree = useCallback((key, onEnd) => {
    if (!speakLine) { onEnd?.(); return; }
    const startedAt = Date.now();
    const attempt = () => {
      if (speakingNow() && Date.now() - startedAt < 8000) {
        const id = window.setTimeout(attempt, 300);
        waitTimersRef.current.add(id);
        return;
      }
      speakLine(key, onEnd);
    };
    attempt();
  }, [speakLine, speakingNow]);
  useEffect(() => () => { waitTimersRef.current.forEach((id) => window.clearTimeout(id)); }, []);

  // ---- hint ladder ----
  const ladderRef = useRef({ idle: 0, l2Start: null, l2End: null, token: 0, stage: 'placeFirst' });
  const levelRef = useRef(0);
  const applyLevel = useCallback((next) => { levelRef.current = next; setLevel(next); }, []);
  const resetLadder = useCallback(() => {
    const ladder = ladderRef.current;
    ladder.idle = 0;
    ladder.l2Start = null;
    ladder.l2End = null;
    ladder.token += 1;
    applyLevel(0);
  }, [applyLevel]);
  // Real progress (a new stage) restarts the ladder; so does the sidebar/pause (fresh clock from L0).
  useEffect(() => { ladderRef.current.stage = stage; resetLadder(); }, [stage, resetLadder]);
  useEffect(() => { if (paused) resetLadder(); }, [paused, resetLadder]);

  useEffect(() => {
    if (!active || paused || finished || !canStartHints || atPond) return undefined;
    const id = window.setInterval(() => {
      const ladder = ladderRef.current;
      if (dragRef.current || speakingNow()) return; // start/restart idle only when VO has finished
      ladder.idle += TICK_MS;
      const now = Date.now();
      const current = levelRef.current;
      const keys = HINT_LINES[ladder.stage];
      if (current === 0 && ladder.idle >= L1_MS) {
        applyLevel(1);
      } else if (current === 1 && ladder.idle >= L2_MS && !speakingNow()) {
        const token = ladder.token;
        ladder.l2Start = now;
        ladder.l2End = null;
        applyLevel(2);
        if (speakLine) {
          speakLine(keys[0], () => { if (ladderRef.current.token === token) ladderRef.current.l2End = Date.now(); });
        } else {
          ladder.l2End = now;
        }
      } else if (current === 2) {
        const ended = ladder.l2End ?? (now - ladder.l2Start >= L2_END_LIMIT_MS ? ladder.l2Start + L2_END_LIMIT_MS : null);
        if (ended && now - ended >= L3_GAP_MS && !speakingNow()) {
          applyLevel(3);
          speakLine?.(keys[1]);
        }
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [active, paused, finished, canStartHints, atPond, speakLine, speakingNow, applyLevel]);

  // Placing Leaf 1 in the stream (and releasing it) reveals Leaf 2.
  // The first leaf's angle is fixed: the child never has to rotate it.
  const placedRef = useRef(false);
  useEffect(() => {
    if (placedRef.current || firstPlaced || selected !== null || !active || paused || finished || !introDone) return;
    if (!flow.used.has(1) || !leavesRef.current.find((leaf) => leaf.id === 1)?.moved) return;
    placedRef.current = true;
    setFirstPlaced(true);
    speakWhenFree('leafSecond', () => setSecondIntroDone(true));
  }, [firstPlaced, flow, selected, active, paused, finished, introDone, speakWhenFree]);

  // The second leaf has a rotation handle as soon as it enters the stream.
  const secondPlacementRef = useRef(false);
  const cueTimerRef = useRef(null);
  useEffect(() => () => window.clearTimeout(cueTimerRef.current), []);
  useEffect(() => {
    if (secondPlacementRef.current || !secondIsInFlow || selected !== null || !active || paused || finished || !secondIntroDone) return;
    secondPlacementRef.current = true;
    speakWhenFree('leafPlaced', () => setSecondRotateIntroDone(true));
    setHandleCue(true);
    cueTimerRef.current = window.setTimeout(() => setHandleCue(false), 4500);
  }, [secondIsInFlow, selected, active, paused, finished, secondIntroDone, speakWhenFree]);

  // Do not complete the scene from a transient drag-preview. Let the child release
  // the leaf and SEE the water arrive. Repositioning stays possible until then.
  useEffect(() => {
    if (!active || paused || finished || !atPond || selected !== null || dragRef.current) return undefined;
    const timeout = window.setTimeout(() => {
      if (notifiedRef.current) return;
      notifiedRef.current = true;
      setFinished(true);
      onWaterReached();
    }, 1050);
    return () => window.clearTimeout(timeout);
  }, [active, paused, finished, atPond, selected, onWaterReached]);

  const screenPoint = useCallback((event) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const matrix = svg.getScreenCTM();
    return matrix ? point.matrixTransform(matrix.inverse()) : null;
  }, []);

  const beginDrag = useCallback((event, leaf, mode) => {
    if (!active || paused || finished || (leaf.id === 1 && mode === 'rotate') || (leaf.id === 2 && !firstPlaced)) return;
    const point = screenPoint(event);
    if (!point) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    // The action starts: the speaking line, its hand, the handle pulse and any showing hint all stop
    // (Modak pattern). An intro line cut short still counts as heard, so its hint clock can run later.
    onActionStart();
    window.clearTimeout(cueTimerRef.current);
    setHandleCue(false);
    resetLadder();
    if (firstPlaced) setSecondIntroDone(true);
    if (secondIsInFlow) setSecondRotateIntroDone(true);
    const f = flowRef.current;
    dragRef.current = {
      id: leaf.id,
      mode,
      pointerId: event.pointerId,
      offsetX: point.x - leaf.x,
      offsetY: point.y - leaf.y,
      startAngle: leaf.angle,
      pointerStartAngle: Math.atan2(point.y - leaf.y, point.x - leaf.x) * 180 / Math.PI,
      startTip: f.points[f.points.length - 1],
      startFlow: f,
      previewLeaves: leavesRef.current,
      changed: false,
    };
    setSelected(leaf.id);
  }, [active, paused, finished, firstPlaced, secondIsInFlow, screenPoint, onActionStart, resetLadder]);

  const moveDrag = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId || paused || finished) return;
    const point = screenPoint(event);
    if (!point) return;
    event.preventDefault();
    event.stopPropagation();
    // Keep the latest pointer position synchronously available to pointer-up.
    // React may not have committed the last move when the child releases.
    const nextLeaves = leavesRef.current.map((leaf) => {
      if (leaf.id !== drag.id) return leaf;
      const updated = drag.mode === 'rotate'
        ? { ...leaf, moved: true, angle: clamp(drag.startAngle + ((Math.atan2(point.y - leaf.y, point.x - leaf.x) * 180 / Math.PI - drag.pointerStartAngle + 540) % 360 - 180), -68, MAX_DOWN_TURN) }
        : { ...leaf, moved: true, angle: leaf.id === 1 ? -38 : leaf.angle, x: clamp(point.x - drag.offsetX, 58, LEAF_MAX_X), y: clamp(point.y - drag.offsetY, 150, VH - 42) };
      if (Math.abs(updated.x - leaf.x) + Math.abs(updated.y - leaf.y) + Math.abs(updated.angle - leaf.angle) >= 0.5) {
        drag.changed = true;
      }
      return updated;
    });
    drag.previewLeaves = nextLeaves;
    leavesRef.current = nextLeaves;
    flowRef.current = simulateVakratundaFlow(nextLeaves, geometry);
    setLeaves(nextLeaves);
  }, [paused, finished, screenPoint, geometry]);

  const endDrag = useCallback((event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = null;
    if (drag.changed) {
      if (!hasAdjusted) onFirstAttempt();
      setHasAdjusted(true);
      // Meaningful manipulation restarts this beat's hint ladder, even after L1/L2.
      resetLadder();
      if (drag.mode === 'rotate' && drag.id === 2) {
        const leaf = (drag.previewLeaves || leavesRef.current).find((l) => l.id === 2);
        const turned = leaf ? Math.abs(leaf.angle - drag.startAngle) : 0;
        const f = simulateVakratundaFlow(drag.previewLeaves || leavesRef.current, geometry);
        // A meaningful second-leaf rotation unlocks adjustment, not an arbitrary
        // endpoint-distance threshold. Actual pond contact still decides success.
        if (turned >= 12 && (drag.startFlow.used.has(2) || f.used.has(2))) {
          setSecondRotated(true);
        }
      }
    }
    setSelected(null);
  }, [hasAdjusted, onFirstAttempt, resetLadder, geometry]);

  // After success the finished water and leaves stay on screen, frozen.
  const scripted = scriptedWaterStage !== null && scriptedWaterStage !== undefined;
  if (!scripted && !active && !finished) return null;

  // Rock game (no leaves): the water runs straight along the painted stream and is let through in
  // steps: 0 = stops at the rock, 1 = rock moved, stops at the flowers, 2 = flows into the muddy pond.
  let scriptedD = null;
  let scriptedLen = 0;
  if (scripted) {
    const sx = source.x;
    const sy = source.y;
    const bendX = pond.x - pond.rx * 0.55;
    const rockStop = Math.max(sx + 10, scriptedStops?.rockX ?? (rock.x - rock.rx));
    const flowersStop = Math.max(rockStop, scriptedStops?.flowersX ?? (rock.x + rock.rx * 0.4));
    scriptedD = `M${sx} ${sy} L${bendX} ${sy} Q${bendX + (pond.x - bendX) * 0.6} ${sy} ${pond.x} ${pond.y}`;
    const full = (bendX - sx) + Math.hypot(pond.x - bendX, pond.y - sy) * 1.05;
    scriptedLen = scriptedWaterStage >= 2 ? full : (scriptedWaterStage >= 1 ? flowersStop : rockStop) - sx;
  }

  const dragVector = (leaf, far) => {
    const { point, dist } = nearestPoint(flow.points, leaf.x, leaf.y);
    const len = Math.max(1, dist);
    const reach = far ? Math.min(dist, 190) : Math.min(dist, 80);
    return { dx: ((point[0] - leaf.x) / len) * reach, dy: ((point[1] - leaf.y) / len) * reach };
  };
  // Hands show only while the spoken action word plays (handCue), never on a loop.
  const placeVec = placeLeaf && (stage === 'placeFirst' || stage === 'placeSecond') && (handCue === 'place' || handCue === 'placeFar')
    ? dragVector(placeLeaf, handCue === 'placeFar') : null;
  const guideVec = stage === 'placeSecond' && handCue === 'guide' && otherLeaf ? dragVector(otherLeaf, false) : null;
  const swingSweep = (stage === 'rotateSecond' || stage === 'adjust') && (handCue === 'turn' || handCue === 'turnBig')
    ? (handCue === 'turnBig' ? 34 : 20) : 0;

  return (
    <>
    {bankEndX && <BankExtension toX={bankEndX} dx={source.x - SOURCE.x} dy={source.y - SOURCE.y} />}
    <div className={`vak-leaf-game${paused || finished || !active ? ' vak-leaf-game--paused' : ''}${scripted ? ' vak-leaf-game--scripted' : ''}`}>
      <svg
        ref={svgRef}
        className="vak-leaf-game__svg"
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="none"
        aria-label="Move and rotate leaves to guide the water around the rock and into the pond"
      >
        <defs>
          <linearGradient id="vak-water-blue" x1="0" y1="0" x2="0.12" y2="1">
            <stop offset="0" stopColor="#8bdef5" />
            <stop offset=".35" stopColor="#59c3ed" />
            <stop offset=".7" stopColor="#36a9df" />
            <stop offset="1" stopColor="#2497cf" />
          </linearGradient>
          {/* Feather rather than cutting the painted source at a vertical edge. */}
          <linearGradient id="vak-source-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="white" />
            <stop offset=".95" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </linearGradient>
          <mask id="vak-source-mask" maskUnits="userSpaceOnUse" x="0" y="296" width={artEnd} height="245">
            <rect x="0" y="296" width={artEnd} height="245" fill="url(#vak-source-fade)" />
          </mask>
          {/* The live water melts into the painted stream at its start instead of starting with a hard cap. */}
          <linearGradient id="vak-head-fade" gradientUnits="userSpaceOnUse" x1={source.x - 14} y1="0" x2={source.x + 34} y2="0">
            <stop offset="0" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id="vak-head-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={VW} height={VH}>
            <rect x="0" y="0" width={VW} height={VH} fill="url(#vak-head-fade)" />
          </mask>
          <linearGradient id="vak-tail-fade" gradientUnits="userSpaceOnUse"
            x1={fadeFrom[0]} y1={fadeFrom[1]} x2={tip[0]} y2={tip[1]}>
            <stop offset="0" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </linearGradient>
          <mask id="vak-tail-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={VW} height={VH}>
            <rect x="0" y="0" width={VW} height={VH} fill="url(#vak-tail-fade)" />
          </mask>
          <clipPath id="vak-source-clip"><rect x="0" y="296" width={artEnd} height="245" /></clipPath>
        </defs>

        {/* Solid, visible water at rest: no 'Let water flow' button and no 25px teaser line. */}
        {/* Approved artwork supplies the organic grassy banks ONLY at the source. */}
        <g transform={`translate(${source.x - SOURCE.x} ${source.y - SOURCE.y})`}>
          <image
            href={streamSvg} x="-9" y="296" width="705" height="236"
            preserveAspectRatio="none" clipPath="url(#vak-source-clip)" mask="url(#vak-source-mask)"
            pointerEvents="none"
          />
        </g>
        <g mask="url(#vak-head-mask)">
          {scripted
            ? <path d={scriptedD} className="vak-leaf-game__water-body vak-leaf-game__water-body--scripted" style={{ strokeDasharray: `${scriptedLen} 4000` }} />
            : <path d={path} className="vak-leaf-game__water-body" mask={fading ? 'url(#vak-tail-mask)' : undefined} />}
        </g>
        {flow.contacts.map((contact) => (
          <g key={contact.id} pointerEvents="none">
            <circle cx={contact.x} cy={contact.y} r="15" className="vak-leaf-game__contact" />
          </g>
        ))}
        {!scripted && !fading && <circle cx={tip[0]} cy={tip[1]} r="9" className="vak-leaf-game__tip" />}
        {(scripted ? [] : visibleLeaves).map((leaf) => {
          const isTarget = leaf.id === targetLeafId;
          const pulseLeaf = (stage === 'placeFirst' || stage === 'placeSecond') && level >= 1 && isTarget;
          const canRotate = leaf.id === 2 && (secondIsInFlow || secondRotatableRef.current);
          const pulseHandle = canRotate && isTarget && ((stage === 'rotateSecond' && level >= 1) || handleCue);
          return (
            <g key={leaf.id}
              className={leaf.id === 2 ? 'vak-leaf-game__second-leaf-reveal' : undefined}
              transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}>
              {selected === leaf.id && <rect x="-72" y="-37" width="144" height="74" rx="22" className="vak-leaf-game__selection" />}
              <image
                href={leafPng} x="-65" y="-30" width="130" height="60"
                preserveAspectRatio="xMidYMid meet"
                className={`${flow.used.has(leaf.id) ? 'vak-leaf-game__leaf--used' : ''}${pulseLeaf ? ' vak-leaf-game__leaf--hint' : ''}`}
                onPointerDown={(event) => beginDrag(event, leaf, 'move')}
                onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}
              />
              <circle cx="0" cy="0" r="31" fill="transparent"
                onPointerDown={(event) => beginDrag(event, leaf, 'move')}
                onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}
              />
              {pulseHandle && (
                <g pointerEvents="none" className="vak-leaf-game__arc">
                  <path d="M66.7 -38.5 A77 77 0 0 1 66.7 38.5" />
                  <path d="M66.7 38.5 l10.4 -6 M66.7 38.5 l0 -12" />
                </g>
              )}
              {canRotate && (
                <>
                  <circle cx="77" cy="0" r="22" className={`vak-leaf-game__rotate${pulseHandle ? ' vak-leaf-game__rotate--hint' : ''}`}
                    onPointerDown={(event) => beginDrag(event, leaf, 'rotate')}
                    onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}
                  />
                  <text x="77" y="7" textAnchor="middle" fontSize="22" fill="#70491c" pointerEvents="none">↻</text>
                </>
              )}
              {isTarget && swingSweep > 0 && <FingerSwing sweep={swingSweep} dur={2.4} />}
            </g>
          );
        })}
        {placeVec && <FingerDrag x={placeLeaf.x} y={placeLeaf.y} dx={placeVec.dx} dy={placeVec.dy} dur={2.4} />}
        {guideVec && <FingerDrag x={otherLeaf.x} y={otherLeaf.y} dx={guideVec.dx} dy={guideVec.dy} />}
        {showDebug && (
          <>
            {!scripted && <ellipse cx={rock.x} cy={rock.y} rx={rock.rx} ry={rock.ry} className="vak-leaf-game__debug" />}
            <ellipse cx={pond.x} cy={pond.y} rx={pond.rx} ry={pond.ry} className="vak-leaf-game__debug" />
            <circle cx={source.x} cy={source.y} r="10" className="vak-leaf-game__debug" />
          </>
        )}
      </svg>
      {!finished && allowThirdLeaf && !extraAdded && (
        <button type="button"
          className={`vak-leaf-game__extra${stage === 'adjust' && level >= 3 ? ' vak-leaf-game__extra--hint' : ''}`}
          onClick={() => {
            setExtraAdded(true);
            const start = leafStarts?.find((s) => s.id === 3);
            setLeaves((previous) => [...previous, start ? { ...THIRD_LEAF, x: start.x, y: start.y } : { ...THIRD_LEAF }]);
          }}>+ Third leaf</button>
      )}
      {showDebug && <div className="vak-leaf-game__status">
        {flow.reason} · second leaf: {firstPlaced ? 'visible' : 'hidden'} · leaf contacts: {flow.contacts.length} · stage {stage} · hint L{level} · {atPond ? 'water at pond' : 'keep experimenting'}
      </div>}
    </div>
    </>
  );
}
