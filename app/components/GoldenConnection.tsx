"use client";

import React, { useEffect, useRef, useState } from "react";

const PHI = (1 + Math.sqrt(5)) / 2;
const INV_PHI = 1 / PHI;
const SPIRAL_EYE = INV_PHI / (1 - Math.pow(INV_PHI, 4)); // ~0.7236068

interface Chapter {
  id: string;
  index: string;
  label: string;
  proximity: number;
  note: string;
}

const CHAPTERS: Chapter[] = [
  {
    id: "distance",
    index: "01",
    label: "Distance",
    proximity: 0.18,
    note: "Two separate rhythms on the same page, keeping politely to their own halves.",
  },
  {
    id: "interval",
    index: "02",
    label: "The Cut (1.618)",
    proximity: 0.618,
    note: "Close enough to hear the pause before someone speaks; far enough to let them finish.",
  },
  {
    id: "unison",
    index: "03",
    label: "Unison",
    proximity: 0.96,
    note: "When two distinct lines stop trying to match and simply settle into one breath.",
  },
];

export default function GoldenConnection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeChapter, setActiveChapter] = useState<number>(1);
  const targetProxRef = useRef<number>(CHAPTERS[1].proximity);
  const wakeRef = useRef<() => void>(() => {});

  const pointerRef = useRef({
    x: 0,
    y: 0,
    inside: false,
    pressed: false,
  });

  const selectChapter = (idx: number) => {
    setActiveChapter(idx);
    targetProxRef.current = CHAPTERS[idx].proximity;
    wakeRef.current();
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let width = stage.clientWidth || 720;
    let height = stage.clientHeight || 480;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let alive = true;
    let visible = true;
    let lastNow = performance.now();
    let time = 0;
    let prox = targetProxRef.current;
    let pointerInfluence = 0;

    // Subtle trail memory buffer for ink ghosting
    const echoHistory: {
      a: { x: number; y: number }[];
      b: { x: number; y: number }[];
    }[] = [];
    let echoTimer = 0;

    const resize = () => {
      width = Math.max(1, stage.clientWidth);
      height = Math.max(1, stage.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      wake();
    };

    const drawDraftingGeometry = (
      cx: number,
      cy: number,
      closeness: number
    ) => {
      const pad = Math.min(width, height) * 0.09;
      let rectW = width - pad * 2;
      let rectH = rectW / PHI;
      if (rectH > height - pad * 2) {
        rectH = height - pad * 2;
        rectW = rectH * PHI;
      }

      const x0 = cx - rectW * SPIRAL_EYE;
      const y0 = cy - rectH * SPIRAL_EYE;

      ctx.save();
      // Faint graphite construction rectangle
      ctx.strokeStyle = "rgba(33, 28, 23, 0.13)";
      ctx.lineWidth = 0.75;
      ctx.strokeRect(x0, y0, rectW, rectH);

      // Diagonal proportional guide (Baroque/Renaissance armature)
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = "rgba(33, 28, 23, 0.08)";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + rectW, y0 + rectH);
      ctx.moveTo(x0 + rectW, y0);
      ctx.lineTo(x0 + rectW * INV_PHI, y0 + rectH);
      ctx.stroke();
      ctx.setLineDash([]);

      // Recursive Golden Squares & Fibonacci spiral arcs
      let rx = x0;
      let ry = y0;
      let rw = rectW;
      let rh = rectH;

      for (let i = 0; i < 8; i++) {
        const dir = i % 4;
        let sq = 0;
        let ax = 0;
        let ay = 0;
        let a0 = 0;
        let a1 = 0;

        ctx.strokeStyle = "rgba(33, 28, 23, 0.1)";
        ctx.lineWidth = 0.65;

        if (dir === 0) {
          sq = rh;
          ax = rx + sq;
          ay = ry + sq;
          a0 = Math.PI;
          a1 = Math.PI * 1.5;
          ctx.beginPath();
          ctx.moveTo(rx + sq, ry);
          ctx.lineTo(rx + sq, ry + rh);
          ctx.stroke();
          rx += sq;
          rw -= sq;
        } else if (dir === 1) {
          sq = rw;
          ax = rx;
          ay = ry + sq;
          a0 = Math.PI * 1.5;
          a1 = Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(rx, ry + sq);
          ctx.lineTo(rx + rw, ry + sq);
          ctx.stroke();
          ry += sq;
          rh -= sq;
        } else if (dir === 2) {
          sq = rh;
          ax = rx + rw - sq;
          ay = ry;
          a0 = 0;
          a1 = Math.PI * 0.5;
          ctx.beginPath();
          ctx.moveTo(rx + rw - sq, ry);
          ctx.lineTo(rx + rw - sq, ry + rh);
          ctx.stroke();
          rw -= sq;
        } else {
          sq = rw;
          ax = rx + sq;
          ay = ry + rh - sq;
          a0 = Math.PI * 0.5;
          a1 = Math.PI;
          ctx.beginPath();
          ctx.moveTo(rx, ry + rh - sq);
          ctx.lineTo(rx + rw, ry + rh - sq);
          ctx.stroke();
          rh -= sq;
        }

        // Quarter-circle Fibonacci arc in faint sepia-red pencil
        ctx.strokeStyle =
          i >= 2
            ? `rgba(87, 11, 11, ${(0.09 + closeness * 0.16).toFixed(3)})`
            : "rgba(33, 28, 23, 0.14)";
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.arc(ax, ay, Math.max(1, sq), a0, a1);
        ctx.stroke();
      }

      // Small architectural drafting ticks around the focal convergence
      ctx.strokeStyle = "rgba(33, 28, 23, 0.28)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(cx - 8, cy);
      ctx.lineTo(cx - 3, cy);
      ctx.moveTo(cx + 3, cy);
      ctx.lineTo(cx + 8, cy);
      ctx.moveTo(cx, cy - 8);
      ctx.lineTo(cx, cy - 3);
      ctx.moveTo(cx, cy + 3);
      ctx.lineTo(cx, cy + 8);
      ctx.stroke();

      ctx.restore();
    };

    const buildRibbonPoints = (
      side: "left" | "right",
      cx: number,
      cy: number,
      closeness: number,
      t: number,
      ptrX: number,
      ptrY: number,
      ptrWeight: number
    ) => {
      const steps = 64;
      const pts: { x: number; y: number }[] = [];

      // Independent organic rhythms that gradually synchronize as closeness -> 1
      const freqA = 0.95;
      const freqB = 0.95 + (1 - closeness) * 0.62;
      const freq = side === "left" ? freqA : freqB;
      const phaseOffset = side === "left" ? 0 : (1 - closeness) * 1.9;

      const span = Math.min(width, height) * 0.38;
      // Tip offset from golden eye: shrinks naturally as closeness approaches 1
      const tipGap = (1 - closeness) * Math.min(width * 0.16, 105) + 3;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps; // 0 = outer edge of spiral, 1 = inner meeting tip
        // Logarithmic spiral angle (turns inward toward the golden eye)
        const turns = 1.45 * Math.PI * (1 - u);
        const dirSign = side === "left" ? 1 : -1;
        const baseAngle = (side === "left" ? Math.PI : 0) + turns * dirSign;

        // Radius decays cleanly following golden spiral curvature
        const r = Math.pow(1 - u, 1.35) * span;

        // Subtle organic pen-and-ink breathing
        const breath =
          Math.sin(t * freq + phaseOffset + u * 4.2) *
          (6 + (1 - closeness) * 10) *
          Math.sin(u * Math.PI);

        // Anchor end point near the golden focal cut
        const anchorX = cx + (side === "left" ? -tipGap : tipGap);
        const anchorY = cy + (side === "left" ? 1 : -1) * (1 - closeness) * 14 * (1 - u * 0.4);

        let x = anchorX + Math.cos(baseAngle) * r + Math.cos(baseAngle + 1.2) * breath * 0.4;
        let y = anchorY + Math.sin(baseAngle) * r * 0.88 + breath;

        // Gentle attraction toward visitor's hand/pointer
        if (ptrWeight > 0.01) {
          const dx = ptrX - x;
          const dy = ptrY - y;
          const d = Math.hypot(dx, dy);
          if (d < 190 && d > 1) {
            const influence = (1 - d / 190) * ptrWeight * 18 * Math.sin(u * Math.PI);
            x += (dx / d) * influence;
            y += (dy / d) * influence;
          }
        }

        pts.push({ x, y });
      }

      return pts;
    };

    const strokeHandDrawnCurve = (
      pts: { x: number; y: number }[],
      color: string,
      baseWidth: number,
      alpha: number
    ) => {
      if (pts.length < 3) return;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = color;
      ctx.globalAlpha = alpha;

      // Taper line weight gently from wrist/origin to fine nib tip
      for (let i = 1; i < pts.length - 1; i++) {
        const u = i / pts.length;
        const midPrevX = (pts[i - 1].x + pts[i].x) * 0.5;
        const midPrevY = (pts[i - 1].y + pts[i].y) * 0.5;
        const midNextX = (pts[i].x + pts[i + 1].x) * 0.5;
        const midNextY = (pts[i].y + pts[i + 1].y) * 0.5;

        // Organic fountain-pen nib variation
        const pressure = 0.65 + 0.55 * Math.sin(u * Math.PI);
        ctx.lineWidth = baseWidth * pressure;
        ctx.beginPath();
        ctx.moveTo(midPrevX, midPrevY);
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, midNextX, midNextY);
        ctx.stroke();
      }
      ctx.restore();
    };

    const frame = (now: number) => {
      rafId = 0;
      if (!alive) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      if (!reducedMotion) time += dt;

      const ptr = pointerRef.current;
      const targetPointerInfluence = ptr.inside ? 1 : 0;
      pointerInfluence +=
        (targetPointerInfluence - pointerInfluence) * (1 - Math.exp(-dt * 4.5));

      const cx = width * INV_PHI;
      const cy = height * 0.52;

      // Gently pull closeness toward unison when visitor lingers near the golden point
      let desiredProx = targetProxRef.current;
      if (ptr.inside) {
        const d = Math.hypot(ptr.x - cx, ptr.y - cy);
        const nearness = Math.max(0, 1 - d / (Math.min(width, height) * 0.55));
        desiredProx = Math.min(
          0.98,
          targetProxRef.current + nearness * (ptr.pressed ? 0.55 : 0.28)
        );
      }

      prox += (desiredProx - prox) * (1 - Math.exp(-dt * 3.8));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      drawDraftingGeometry(cx, cy, prox);

      const leftPts = buildRibbonPoints(
        "left",
        cx,
        cy,
        prox,
        time,
        ptr.x,
        ptr.y,
        pointerInfluence
      );
      const rightPts = buildRibbonPoints(
        "right",
        cx,
        cy,
        prox,
        time,
        ptr.x,
        ptr.y,
        pointerInfluence
      );

      // Record faint ink echoes every ~0.18s for delicate charcoal/paper memory
      echoTimer += dt;
      if (!reducedMotion && echoTimer > 0.18) {
        echoTimer = 0;
        echoHistory.push({ a: leftPts, b: rightPts });
        if (echoHistory.length > 5) echoHistory.shift();
      }

      // Draw ghost trails behind the primary ink lines
      echoHistory.forEach((echo, idx) => {
        const fade = ((idx + 1) / (echoHistory.length + 1)) * 0.08;
        strokeHandDrawnCurve(echo.a, "#211c17", 1.1, fade);
        strokeHandDrawnCurve(echo.b, "#570b0b", 1.1, fade);
      });

      // Primary ink strands
      strokeHandDrawnCurve(leftPts, "#211c17", 1.75, 0.88);
      strokeHandDrawnCurve(rightPts, "#570b0b", 1.75, 0.88);

      // Tiny crisp ink nib dots at the tips + shared focal bridge when close
      const tipA = leftPts[leftPts.length - 1];
      const tipB = rightPts[rightPts.length - 1];

      ctx.save();
      ctx.fillStyle = "#211c17";
      ctx.beginPath();
      ctx.arc(tipA.x, tipA.y, 2.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#570b0b";
      ctx.beginPath();
      ctx.arc(tipB.x, tipB.y, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // Delicate pencil bridge connecting the two tips as they come into resonance
      if (prox > 0.42) {
        const bridgeAlpha = Math.min(0.65, (prox - 0.42) * 1.15);
        ctx.strokeStyle = `rgba(87, 11, 11, ${bridgeAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(tipA.x, tipA.y);
        ctx.lineTo(tipB.x, tipB.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();

      const stillMoving =
        Math.abs(desiredProx - prox) > 0.002 || pointerInfluence > 0.01;
      if (visible && alive && (!reducedMotion || stillMoving)) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!rafId && visible && alive) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    };
    wakeRef.current = wake;

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(stage);

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.inside = true;
      wake();
    };

    const onPointerDown = () => {
      pointerRef.current.pressed = true;
      wake();
    };

    const onPointerUp = () => {
      pointerRef.current.pressed = false;
      wake();
    };

    const onPointerLeave = () => {
      pointerRef.current.inside = false;
      pointerRef.current.pressed = false;
      wake();
    };

    const onVisibility = () => {
      if (!document.hidden) wake();
    };

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const currentChapter = CHAPTERS[activeChapter] ?? CHAPTERS[1];

  return (
    <section
      id="golden-connection"
      aria-labelledby="golden-heading"
      className="relative w-full border-t border-[#211c17]/15 bg-[#e1dcc3] px-5 py-20 text-[#211c17] md:px-12 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full bg-[#570b0b]"
              aria-hidden="true"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#211c17]/65">
              III · 1.618
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#211c17]/45">
            Ink Study · Golden Section
          </span>
        </div>

        {/* Golden Ratio Split Folio (61.8% Drawing : 38.2% Human Essay) */}
        <div className="grid grid-cols-1 border border-[#211c17]/15 lg:grid-cols-[1.618fr_1fr]">
          {/* Left 61.8% Plate — Hand-Crafted Ink & Pencil Canvas */}
          <div
            ref={stageRef}
            className="relative h-[380px] w-full cursor-pointer select-none overflow-hidden border-b border-[#211c17]/15 bg-[#dfd9be]/70 sm:h-[450px] lg:h-[520px] lg:border-b-0 lg:border-r"
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none block h-full w-full"
            />

            {/* Quiet handwritten-style plate corner annotations */}
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#211c17]/45">
              <span>FIG. 03</span>
              <span aria-hidden="true">·</span>
              <span>φ = 1.618</span>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-heading text-xs italic text-[#211c17]/55">
              <span>Move or rest your cursor over the fold</span>
              <span className="font-mono text-[10px] not-italic tracking-[0.14em]">
                {currentChapter.index} / 03
              </span>
            </div>
          </div>

          {/* Right 38.2% Column — Human Reflection & Quiet Chapters */}
          <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-10">
            <div>
              <h2
                id="golden-heading"
                className="font-heading text-4xl italic leading-[1.06] tracking-tight text-[#211c17] sm:text-[46px]"
              >
                Proportion
                <br />
                <span className="not-italic text-[#211c17]/55">&amp;</span>{" "}
                Closeness
              </h2>

              <div className="mt-6 space-y-4 font-serif text-[17px] leading-[1.6] text-[#211c17]/80">
                <p>
                  We spend our lives trying to measure things neatly—codebases,
                  calendars, golden rectangles. One side is{" "}
                  <span className="font-mono text-xs text-[#570b0b]">
                    1.618
                  </span>
                  , the other is{" "}
                  <span className="font-mono text-xs text-[#211c17]">1</span>,
                  and on paper the balance looks settled.
                </p>
                <p>
                  People aren’t like that. Real closeness happens in the
                  unmeasured pause—two separate rhythms slowly finding each
                  other without forcing the line to touch.
                </p>
              </div>
            </div>

            {/* Quiet Chapter Selector */}
            <div className="mt-8 border-t border-[#211c17]/12 pt-6">
              <div className="flex flex-col gap-2">
                {CHAPTERS.map((ch, idx) => {
                  const selected = idx === activeChapter;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => selectChapter(idx)}
                      className={`group flex items-baseline justify-between border-b border-[#211c17]/10 pb-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] ${
                        selected
                          ? "text-[#211c17]"
                          : "text-[#211c17]/45 hover:text-[#211c17]/80"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-[10px] tracking-[0.16em] ${
                            selected ? "text-[#570b0b]" : "text-inherit"
                          }`}
                        >
                          {ch.index}
                        </span>
                        <span className="font-heading text-lg italic">
                          {ch.label}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full bg-[#570b0b] transition-opacity duration-300 ${
                          selected ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 min-h-[2.75rem] font-serif text-sm italic leading-relaxed text-[#211c17]/70">
                “{currentChapter.note}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
