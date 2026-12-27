"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";

export interface CarouselItem {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  metrics: string;
  motif: "orbit" | "wave" | "aperture" | "column" | "matrix" | "horizon";
  image?: string;
  alt?: string;
}

const DEFAULT_ITEMS: CarouselItem[] = [
  {
    id: "harmonic-lattice",
    numeral: "I",
    title: "Harmonic Lattice",
    subtitle: "Systems Architecture",
    year: "2026",
    description:
      "Modular execution pipelines engineered for deterministic throughput, quiet fault isolation, and sub-millisecond state reconciliation.",
    metrics: "0.4ms p99 · Lock-free",
    motif: "orbit",
  },
  {
    id: "meridian-flow",
    numeral: "II",
    title: "Meridian Flow",
    subtitle: "Financial Infrastructure",
    year: "2025",
    description:
      "High-volume fund accounting and real-time portfolio telemetry built at Indus Valley Partners with strict invariant verification.",
    metrics: "IVP · Core Platform",
    motif: "wave",
  },
  {
    id: "aperture-study",
    numeral: "III",
    title: "Aperture Study",
    subtitle: "Optical & Motion Craft",
    year: "2025",
    description:
      "Damped spring kinematics and GPU-composited transitions where every gesture carries physical weight without visual noise.",
    metrics: "120fps · Spring Physics",
    motif: "aperture",
  },
  {
    id: "classical-proportion",
    numeral: "IV",
    title: "Symmetry & Tension",
    subtitle: "Editorial Design Systems",
    year: "2024",
    description:
      "Typography-first interfaces pairing classical Renaissance proportions with restrained hairline grids and warm parchment contrast.",
    metrics: "1.618 Ratio · Tokenized",
    motif: "column",
  },
  {
    id: "chronos-grid",
    numeral: "V",
    title: "Chronos Grid",
    subtitle: "Distributed Consensus",
    year: "2024",
    description:
      "Time-ordered event streams and idempotent workers designed to remain legible, auditable, and calm under sustained load.",
    metrics: "99.99% · Deterministic",
    motif: "matrix",
  },
  {
    id: "horizon-projection",
    numeral: "VI",
    title: "Horizon Study",
    subtitle: "Spatial Interfaces",
    year: "2026",
    description:
      "Depth-layered canvases that respond to subtle pointer parallax and keyboard rhythm while preserving effortless readability.",
    metrics: "Spatial · Zero Clutter",
    motif: "horizon",
  },
];

function PlateArtwork({
  motif,
  isActive,
}: {
  motif: CarouselItem["motif"];
  isActive: boolean;
}) {
  const strokeMain = "#211c17";
  const accent = "#570b0b";

  switch (motif) {
    case "orbit":
      return (
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="160"
            r="116"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          <circle
            cx="160"
            cy="160"
            r="84"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.35"
            strokeWidth="0.9"
            strokeDasharray="3 5"
            className={isActive ? "origin-center animate-[spin_42s_linear_infinite] motion-reduce:animate-none" : ""}
          />
          <ellipse
            cx="160"
            cy="160"
            rx="124"
            ry="46"
            transform="rotate(-24 160 160)"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.55"
            strokeWidth="0.9"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="124"
            ry="46"
            transform="rotate(24 160 160)"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.25"
            strokeWidth="0.8"
          />
          <line
            x1="28"
            y1="160"
            x2="292"
            y2="160"
            stroke={strokeMain}
            strokeOpacity="0.14"
            strokeWidth="0.75"
          />
          <line
            x1="160"
            y1="28"
            x2="160"
            y2="292"
            stroke={strokeMain}
            strokeOpacity="0.14"
            strokeWidth="0.75"
          />
          <circle cx="160" cy="160" r="4.5" fill={accent} />
          <circle cx="244" cy="122" r="2.5" fill={strokeMain} fillOpacity="0.7" />
        </svg>
      );

    case "wave":
      return (
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          {Array.from({ length: 13 }).map((_, idx) => {
            const y = 76 + idx * 14;
            const amp = Math.sin((idx / 12) * Math.PI) * 26 + 4;
            const opacity = 0.14 + Math.sin((idx / 12) * Math.PI) * 0.52;
            const isCenter = idx === 6;
            return (
              <path
                key={idx}
                d={`M 32 ${y} C 96 ${y - amp}, 136 ${y + amp}, 160 ${y} C 184 ${y - amp}, 224 ${y + amp}, 288 ${y}`}
                fill="none"
                stroke={isCenter ? accent : strokeMain}
                strokeOpacity={isCenter ? 0.85 : opacity}
                strokeWidth={isCenter ? "1.15" : "0.85"}
              />
            );
          })}
          <line
            x1="160"
            y1="44"
            x2="160"
            y2="276"
            stroke={strokeMain}
            strokeOpacity="0.14"
            strokeWidth="0.75"
            strokeDasharray="2 4"
          />
        </svg>
      );

    case "aperture":
      return (
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          {[116, 94, 72, 50, 28].map((r, i) => (
            <rect
              key={r}
              x={160 - r}
              y={160 - r}
              width={r * 2}
              height={r * 2}
              rx={r * (0.42 + i * 0.1)}
              transform={`rotate(${i * 15} 160 160)`}
              fill="none"
              stroke={i === 2 ? accent : strokeMain}
              strokeOpacity={i === 2 ? 0.75 : 0.18 + i * 0.1}
              strokeWidth={i === 2 ? "1.1" : "0.85"}
            />
          ))}
          <circle
            cx="160"
            cy="160"
            r="6"
            fill="none"
            stroke={accent}
            strokeWidth="1.2"
          />
          <circle cx="160" cy="160" r="2" fill={accent} />
        </svg>
      );

    case "column":
      return (
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          {/* Classical Doric/Ionic proportional frame */}
          <rect
            x="64"
            y="48"
            width="192"
            height="224"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          <line
            x1="88"
            y1="72"
            x2="232"
            y2="72"
            stroke={strokeMain}
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          <line
            x1="88"
            y1="248"
            x2="232"
            y2="248"
            stroke={strokeMain}
            strokeOpacity="0.65"
            strokeWidth="1"
          />
          {[108, 128, 148, 172, 192, 212].map((x) => (
            <line
              key={x}
              x1={x}
              y1="78"
              x2={x}
              y2="242"
              stroke={strokeMain}
              strokeOpacity="0.34"
              strokeWidth="0.85"
            />
          ))}
          <circle
            cx="160"
            cy="160"
            r="42"
            fill="none"
            stroke={accent}
            strokeOpacity="0.7"
            strokeWidth="1"
          />
          <line
            x1="64"
            y1="160"
            x2="256"
            y2="160"
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="0.75"
          />
        </svg>
      );

    case "matrix":
      return (
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          {Array.from({ length: 7 }).map((_, row) =>
            Array.from({ length: 7 }).map((__, col) => {
              const cx = 64 + col * 32;
              const cy = 64 + row * 32;
              const dist = Math.hypot(row - 3, col - 3);
              const isOrigin = row === 3 && col === 3;
              const isDiag = row === col || row + col === 6;
              return (
                <g key={`${row}-${col}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isOrigin ? 4 : isDiag ? 2 : 1.3}
                    fill={isOrigin ? accent : strokeMain}
                    fillOpacity={isOrigin ? 1 : Math.max(0.14, 0.65 - dist * 0.12)}
                  />
                  {col < 6 && (
                    <line
                      x1={cx + 5}
                      y1={cy}
                      x2={cx + 27}
                      y2={cy}
                      stroke={strokeMain}
                      strokeOpacity="0.1"
                      strokeWidth="0.7"
                    />
                  )}
                </g>
              );
            })
          )}
        </svg>
      );

    case "horizon":
      return (
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          <line
            x1="28"
            y1="164"
            x2="292"
            y2="164"
            stroke={accent}
            strokeOpacity="0.75"
            strokeWidth="1"
          />
          {[-95, -58, -28, 0, 28, 58, 95].map((offset) => (
            <line
              key={offset}
              x1="160"
              y1="164"
              x2={160 + offset * 1.4}
              y2="276"
              stroke={strokeMain}
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
          ))}
          {[184, 206, 232, 262].map((y, idx) => (
            <line
              key={y}
              x1={40 - idx * 4}
              y1={y}
              x2={280 + idx * 4}
              y2={y}
              stroke={strokeMain}
              strokeOpacity={0.14 + idx * 0.08}
              strokeWidth="0.8"
            />
          ))}
          <path
            d="M 88 164 A 72 72 0 0 1 232 164"
            fill="none"
            stroke={strokeMain}
            strokeOpacity="0.55"
            strokeWidth="0.95"
          />
          <circle cx="160" cy="118" r="3" fill={accent} />
        </svg>
      );
  }
}

interface CarouselProps {
  items?: CarouselItem[];
  autoDrift?: boolean;
  driftIntervalMs?: number;
}

const wrapDelta = (delta: number, total: number) => {
  const half = total / 2;
  return ((((delta + half) % total) + total) % total) - half;
};

export default function Carousel({
  items = DEFAULT_ITEMS,
  autoDrift = true,
  driftIntervalMs = 4600,
}: CarouselProps) {
  const safeItems = items.length > 0 ? items : DEFAULT_ITEMS;
  const count = safeItems.length;

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numeralRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(autoDrift);
  const [cursorLabel, setCursorLabel] = useState<"DRAG" | "INSPECT" | "CLOSE" | "VIEW">("DRAG");
  const [cursorVisible, setCursorVisible] = useState(false);

  const activeIndexRef = useRef(0);
  const expandedRef = useRef<number | null>(null);
  const isPlayingRef = useRef(autoDrift);

  useEffect(() => {
    expandedRef.current = expandedIndex;
  }, [expandedIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Physics engine refs (zero React re-renders during 60fps animation)
  const physicsRef = useRef({
    pos: 0, // continuous index units
    target: 0,
    vel: 0,
    dragging: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startPos: 0,
    lastX: 0,
    lastTime: 0,
    dragSamples: [] as { x: number; t: number }[],
    pointerX: 0,
    pointerY: 0,
    pointerOver: false,
    lastInteraction: 0,
    lastAutoStep: 0,
    justDragged: false,
    justDraggedTimer: 0,
    wheelAccum: 0,
    wheelTimer: 0,
    tiltX: 0,
    tiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    visible: true,
    reducedMotion: false,
  });

  const wakeRef = useRef<() => void>(() => {});

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const p = physicsRef.current;
      const normalizedCurrent = ((Math.round(p.target) % count) + count) % count;
      const targetMod = ((nextIndex % count) + count) % count;
      const shortest = wrapDelta(targetMod - normalizedCurrent, count);
      p.target = Math.round(p.target) + shortest;
      p.lastInteraction = performance.now();
      p.lastAutoStep = performance.now();
      wakeRef.current();
    },
    [count]
  );

  const stepBy = useCallback(
    (delta: number) => {
      const p = physicsRef.current;
      p.target = Math.round(p.target) + delta;
      p.lastInteraction = performance.now();
      p.lastAutoStep = performance.now();
      if (expandedRef.current !== null) {
        setExpandedIndex(null);
      }
      wakeRef.current();
    },
    []
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const p = physicsRef.current;
    p.reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    p.lastAutoStep = performance.now();

    let rafId = 0;
    let alive = true;
    let lastFrame = performance.now();
    let stageWidth = stage.clientWidth || 1200;
    let stageHeight = stage.clientHeight || 520;

    const getCardSpacing = () => {
      const isMobile = stageWidth < 640;
      const isTablet = stageWidth >= 640 && stageWidth < 1024;
      const cardW = isMobile
        ? Math.min(stageWidth * 0.72, 290)
        : isTablet
          ? Math.min(stageWidth * 0.44, 380)
          : Math.min(stageWidth * 0.29, 430);
      const gap = isMobile ? 20 : isTablet ? 36 : 52;
      return { cardW, stepPx: cardW + gap, isMobile };
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!alive) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;

      let needsMore = false;

      // Auto-drift when idle, playing, not expanded, and not hovering/dragging
      if (
        isPlayingRef.current &&
        !p.reducedMotion &&
        !p.dragging &&
        !p.pointerOver &&
        expandedRef.current === null &&
        now - p.lastInteraction > 2400 &&
        now - p.lastAutoStep > driftIntervalMs
      ) {
        p.lastAutoStep = now;
        p.target = Math.round(p.target) + 1;
      }

      // Damped spring integration
      if (!p.dragging) {
        const stiffness = p.reducedMotion ? 160 : 54;
        const damping = 2 * Math.sqrt(stiffness) * 0.94;
        const substeps = Math.ceil(dt / (1 / 180));
        const h = dt / substeps;
        for (let i = 0; i < substeps; i++) {
          const force = stiffness * (p.target - p.pos) - damping * p.vel;
          p.vel += force * h;
          p.pos += p.vel * h;
        }
        if (Math.abs(p.target - p.pos) < 0.0008 && Math.abs(p.vel) < 0.004) {
          p.pos = p.target;
          p.vel = 0;
        } else {
          needsMore = true;
        }
      } else {
        needsMore = true;
      }

      // Normalize pos periodically to keep floating point precision crisp
      if (!p.dragging && Math.abs(p.pos) > count * 20) {
        const shift = Math.round(p.pos / count) * count;
        p.pos -= shift;
        p.target -= shift;
      }

      // Smooth subtle pointer tilt for active center card
      p.tiltX += (p.targetTiltX - p.tiltX) * (1 - Math.exp(-dt * 9));
      p.tiltY += (p.targetTiltY - p.tiltY) * (1 - Math.exp(-dt * 9));
      if (
        Math.abs(p.targetTiltX - p.tiltX) > 0.01 ||
        Math.abs(p.targetTiltY - p.tiltY) > 0.01
      ) {
        needsMore = true;
      }

      // Active index detection
      const nearestIdx = ((Math.round(p.pos) % count) + count) % count;
      if (nearestIdx !== activeIndexRef.current) {
        activeIndexRef.current = nearestIdx;
        setActiveIndex(nearestIdx);
      }

      const { cardW, stepPx, isMobile } = getCardSpacing();
      const velocitySkew = p.reducedMotion
        ? 0
        : Math.max(-3.2, Math.min(3.2, p.vel * -0.35));

      // Update each card's GPU-composited transform
      for (let i = 0; i < count; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const rel = wrapDelta(i - p.pos, count);
        const pxX = rel * stepPx;
        const norm = Math.max(-1.6, Math.min(1.6, pxX / Math.max(stageWidth * 0.52, 1)));
        const absNorm = Math.abs(norm);

        // Hide cards well outside viewport bounds
        const offscreen = Math.abs(pxX) > stageWidth * 0.72 + cardW;
        if (offscreen) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.transform = `translate3d(${pxX.toFixed(1)}px, 0, -240px)`;
          continue;
        }

        const isCenter = Math.abs(rel) < 0.35;
        const scale = isCenter
          ? 1 - absNorm * 0.08
          : Math.max(0.8, 0.96 - absNorm * 0.14);
        const arcY = p.reducedMotion ? 0 : absNorm * absNorm * (isMobile ? 10 : 24);
        const depthZ = p.reducedMotion ? 0 : -absNorm * (isMobile ? 70 : 120);
        const rotY = p.reducedMotion ? 0 : -norm * (isMobile ? 12 : 17);
        const cardOpacity = Math.max(0.22, 1 - Math.pow(absNorm, 1.35) * 0.62);

        const extraTiltY = isCenter && !p.reducedMotion ? p.tiltY : 0;
        const extraTiltX = isCenter && !p.reducedMotion ? p.tiltX : 0;

        card.style.width = `${cardW.toFixed(1)}px`;
        card.style.opacity = cardOpacity.toFixed(3);
        card.style.pointerEvents = "auto";
        card.style.zIndex = String(Math.round(50 - absNorm * 20));
        card.style.transform = `translate3d(${pxX.toFixed(2)}px, ${arcY.toFixed(2)}px, ${depthZ.toFixed(1)}px) rotateY(${(rotY + extraTiltY).toFixed(2)}deg) rotateX(${extraTiltX.toFixed(2)}deg) skewX(${velocitySkew.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        // Multi-plane inner parallax
        const inner = innerRefs.current[i];
        if (inner) {
          const innerShift = p.reducedMotion ? 0 : -norm * 22;
          inner.style.transform = `translate3d(${innerShift.toFixed(2)}px, 0, 0)`;
        }

        const numeral = numeralRefs.current[i];
        if (numeral) {
          const numShift = p.reducedMotion ? 0 : norm * 16;
          numeral.style.transform = `translate3d(${numShift.toFixed(2)}px, 0, 0)`;
        }
      }

      // Smooth progress bar
      if (progressBarRef.current) {
        const modIdx = ((p.pos % count) + count) % count;
        const ratio = modIdx > count - 1 ? 1 - (modIdx - (count - 1)) * ((count - 1) / count) : (modIdx + 1) / count;
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(1 / count, ratio)).toFixed(4)})`;
      }

      // Keep running while autoDrift is active or motion is settling
      if (
        p.visible &&
        (needsMore || (isPlayingRef.current && !p.reducedMotion && expandedRef.current === null))
      ) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const wake = () => {
      if (!rafId && p.visible && alive) {
        lastFrame = performance.now();
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    wakeRef.current = wake;

    const updateSize = () => {
      stageWidth = stage.clientWidth || 1200;
      stageHeight = stage.clientHeight || 520;
      wake();
    };

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(stage);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        p.visible = entry.isIntersecting;
        if (p.visible) wake();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(stage);

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      // Ignore clicks on interactive controls inside cards/overlays
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-carousel-control]")) return;

      p.dragging = false;
      p.pointerId = e.pointerId;
      p.startX = e.clientX;
      p.startY = e.clientY;
      p.lastX = e.clientX;
      p.startPos = p.pos;
      p.lastTime = performance.now();
      p.dragSamples = [{ x: e.clientX, t: performance.now() }];
      p.lastInteraction = performance.now();
      p.vel = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      p.pointerX = e.clientX - rect.left;
      p.pointerY = e.clientY - rect.top;
      p.pointerOver = e.pointerType !== "touch";

      if (cursorRef.current && p.pointerOver) {
        cursorRef.current.style.transform = `translate3d(${(p.pointerX + 16).toFixed(1)}px, ${(p.pointerY + 16).toFixed(1)}px, 0)`;
      }

      if (p.pointerOver && !p.dragging) {
        const nx = (p.pointerX / Math.max(stageWidth, 1) - 0.5) * 2;
        const ny = (p.pointerY / Math.max(stageHeight, 1) - 0.5) * 2;
        p.targetTiltY = nx * 3.5;
        p.targetTiltX = -ny * 2.5;
        wake();
      }

      if (p.pointerId !== e.pointerId) return;

      const dx = e.clientX - p.startX;
      const dy = e.clientY - p.startY;
      const slop = e.pointerType === "touch" ? 10 : 5;

      if (!p.dragging) {
        if (e.pointerType === "touch" && Math.abs(dy) > slop && Math.abs(dy) > Math.abs(dx)) {
          p.pointerId = -1;
          return;
        }
        if (Math.abs(dx) > slop) {
          p.dragging = true;
          setCursorLabel("DRAG");
          if (expandedRef.current !== null) {
            setExpandedIndex(null);
          }
          try {
            stage.setPointerCapture(e.pointerId);
          } catch {
            // ignore capture errors
          }
        }
      }

      if (p.dragging) {
        const { stepPx } = getCardSpacing();
        const deltaIdx = (e.clientX - p.startX) / stepPx;
        p.pos = p.startPos - deltaIdx;
        p.target = p.pos;
        const now = performance.now();
        p.dragSamples.push({ x: e.clientX, t: now });
        while (p.dragSamples.length > 2 && now - p.dragSamples[0].t > 110) {
          p.dragSamples.shift();
        }
        p.vel = ((p.lastX - e.clientX) / stepPx) / Math.max((now - p.lastTime) / 1000, 0.008);
        p.lastX = e.clientX;
        p.lastTime = now;
        wake();
      }
    };

    const endPointer = (e: PointerEvent) => {
      if (p.pointerId !== e.pointerId) return;
      const wasDragging = p.dragging;
      p.pointerId = -1;
      p.dragging = false;
      p.lastInteraction = performance.now();
      p.lastAutoStep = performance.now();

      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }

      if (wasDragging) {
        p.justDragged = true;
        window.clearTimeout(p.justDraggedTimer);
        p.justDraggedTimer = window.setTimeout(() => {
          p.justDragged = false;
        }, 140);
        const now = performance.now();
        const first = p.dragSamples[0];
        const last = p.dragSamples[p.dragSamples.length - 1];
        const { stepPx } = getCardSpacing();
        let releaseVel = 0;
        if (first && last && last.t > first.t && now - last.t < 80) {
          releaseVel = -((last.x - first.x) / stepPx) / ((last.t - first.t) / 1000);
        }
        p.vel = Math.max(-8, Math.min(8, releaseVel));
        const projected = p.pos + p.vel * 0.24;
        p.target = Math.round(projected);
        wake();
      }
    };

    const onPointerLeave = () => {
      p.pointerOver = false;
      p.targetTiltX = 0;
      p.targetTiltY = 0;
      setCursorVisible(false);
      wake();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const dx = e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY) ? e.deltaY : e.deltaX;
      const dy = e.shiftKey ? 0 : e.deltaY;
      // Only intercept clearly horizontal trackpad/wheel gestures so vertical page scroll works naturally
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 2) return;

      e.preventDefault();
      p.lastInteraction = performance.now();
      p.lastAutoStep = performance.now();
      if (expandedRef.current !== null) setExpandedIndex(null);

      const { stepPx } = getCardSpacing();
      p.target += dx / (stepPx * 0.85);
      p.vel = 0;

      window.clearTimeout(p.wheelTimer);
      p.wheelTimer = window.setTimeout(() => {
        p.target = Math.round(p.target);
        wake();
      }, 130);
      wake();
    };

    const onVisibility = () => {
      if (!document.hidden) wake();
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    stage.addEventListener("pointerleave", onPointerLeave);
    stage.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("visibilitychange", onVisibility);

    updateSize();
    wake();

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.clearTimeout(p.wheelTimer);
      window.clearTimeout(p.justDraggedTimer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endPointer);
      stage.removeEventListener("pointercancel", endPointer);
      stage.removeEventListener("pointerleave", onPointerLeave);
      stage.removeEventListener("wheel", onWheel);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [count, driftIntervalMs]);

  const handleCardClick = (index: number) => {
    const p = physicsRef.current;
    // Suppress click if user just dragged
    if (p.dragging || p.justDragged) return;

    const current = activeIndexRef.current;
    if (index === current) {
      setExpandedIndex((prev) => (prev === index ? null : index));
    } else {
      setExpandedIndex(null);
      goToIndex(index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToIndex(count - 1);
    } else if (e.key === "Escape") {
      if (expandedIndex !== null) {
        e.preventDefault();
        setExpandedIndex(null);
      }
    } else if (e.key === "Enter" || e.key === " ") {
      if ((e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        setExpandedIndex((prev) =>
          prev === activeIndexRef.current ? null : activeIndexRef.current
        );
      }
    }
  };

  const activeItem = safeItems[activeIndex] ?? safeItems[0];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Selected studies and engineering plates"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full overflow-hidden  border-[#211c17]/15 bg-[#e1dcc3] py-10 text-[#211c17] outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#570b0b]/60 md:py-14"
    >
      {/* Top Hairline Rail */}
      <div className="flex w-full items-center justify-between px-5 md:px-12">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#570b0b]" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#211c17]/70">
            Exhibition · Selected Plates
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#211c17]/45 sm:inline">
            Drag · Swipe · Click Center
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause auto-drift" : "Resume auto-drift"}
            className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[#211c17]/20 px-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#211c17]/75 transition-colors hover:border-[#211c17]/50 hover:text-[#211c17] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
          >
            {isPlaying ? <Pause className="h-2.5 w-2.5" /> : <Play className="h-2.5 w-2.5" />}
            <span>{isPlaying ? "Drift" : "Paused"}</span>
          </button>
        </div>
      </div>

      {/* Full-Width 3D Perspective Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => setCursorVisible(true)}
        onMouseLeave={() => setCursorVisible(false)}
        className="relative mt-7 h-[430px] w-full cursor-grab select-none overflow-hidden touch-pan-y active:cursor-grabbing sm:h-[470px] md:mt-9 md:h-[520px]"
        style={{
          perspective: "1200px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        {/* Subtle horizontal datum hairline across the entire stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#211c17]/[0.07]"
        />

        {/* Minimal Floating Cursor Pill (Desktop pointer only) */}
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 z-50 hidden rounded-full border border-[#211c17]/20 bg-[#e1dcc3]/90 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#211c17] backdrop-blur-sm transition-opacity duration-200 md:block ${
            cursorVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {cursorLabel}
        </div>

        {/* Cards */}
        <div
          className="relative h-full w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {safeItems.map((item, index) => {
            const isActive = index === activeIndex;
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onClick={() => handleCardClick(index)}
                onMouseEnter={() => {
                  if (isExpanded) setCursorLabel("CLOSE");
                  else if (isActive) setCursorLabel("INSPECT");
                  else setCursorLabel("VIEW");
                }}
                onMouseLeave={() => setCursorLabel("DRAG")}
                role="group"
                aria-roledescription="slide"
                aria-label={`${item.numeral}. ${item.title} — ${item.subtitle}`}
                className="group absolute left-1/2 top-1/2 h-[380px] w-[290px] cursor-pointer will-change-transform sm:h-[420px] sm:w-[380px] md:h-[460px] md:w-[430px]"
                style={{
                  transformOrigin: "center center",
                  transformStyle: "preserve-3d",
                  translate: "-50% -50%",
                }}
              >
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden border transition-[border-color,background-color,box-shadow] duration-500 ${
                    isActive
                      ? "border-[#211c17]/35 bg-[#dbd5b9]/80 shadow-[0_24px_60px_-28px_rgba(33,28,23,0.22)]"
                      : "border-[#211c17]/15 bg-[#dbd5b9]/45"
                  }`}
                >
                  {/* Corner registration crosshairs */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2.5 top-2.5 h-2 w-2 border-l border-t border-[#211c17]/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2.5 top-2.5 h-2 w-2 border-r border-t border-[#211c17]/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 left-2.5 h-2 w-2 border-b border-l border-[#211c17]/30"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2.5 right-2.5 h-2 w-2 border-b border-r border-[#211c17]/30"
                  />

                  {/* Top Plate Header */}
                  <div className="relative z-10 flex items-baseline justify-between px-5 pt-5 md:px-6 md:pt-6">
                    <span
                      ref={(el) => {
                        numeralRefs.current[index] = el;
                      }}
                      className="font-heading text-lg italic tracking-tight text-[#211c17]/80 will-change-transform md:text-xl"
                    >
                      {item.numeral}.
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#211c17]/55">
                      {item.year}
                    </span>
                  </div>

                  {/* Center Artwork Plane (Multi-plane Parallax) */}
                  <div className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-2">
                    <div
                      ref={(el) => {
                        innerRefs.current[index] = el;
                      }}
                      className="relative flex h-full w-full max-h-[250px] max-w-[250px] items-center justify-center will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.03] md:max-h-[280px] md:max-w-[280px]"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.alt ?? item.title}
                          fill
                          draggable={false}
                          sizes="(max-width: 640px) 260px, 340px"
                          className="object-cover"
                        />
                      ) : (
                        <PlateArtwork motif={item.motif} isActive={isActive} />
                      )}
                    </div>
                  </div>

                  {/* Bottom Plate Caption */}
                  <div className="relative z-10 flex items-end justify-between border-t border-[#211c17]/12 px-5 py-4 md:px-6 md:py-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#570b0b]">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-heading text-2xl italic tracking-tight text-[#211c17] md:text-[26px]">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-opacity duration-300 ${
                        isActive ? "opacity-65" : "opacity-0"
                      }`}
                    >
                      {isExpanded ? "Close" : "Notes →"}
                    </span>
                  </div>

                  {/* Minimalist Dossier Overlay when centered plate is clicked */}
                  <div
                    data-carousel-control
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedIndex(null);
                    }}
                    className={`absolute inset-0 z-20 flex flex-col justify-between bg-[#e1dcc3]/95 p-6 backdrop-blur-sm transition-all duration-400 ease-out md:p-7 ${
                      isExpanded
                        ? "pointer-events-auto opacity-100 translate-y-0"
                        : "pointer-events-none opacity-0 translate-y-3"
                    }`}
                    aria-hidden={!isExpanded}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#570b0b]">
                        Plate {item.numeral} · {item.year}
                      </span>
                      <button
                        type="button"
                        data-carousel-control
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedIndex(null);
                        }}
                        aria-label="Close plate notes"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#211c17]/20 text-[#211c17]/70 transition-colors hover:border-[#211c17]/50 hover:text-[#211c17]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#211c17]/55">
                        {item.subtitle}
                      </p>
                      <h4 className="font-heading text-2xl italic tracking-tight text-[#211c17] md:text-3xl">
                        {item.title}
                      </h4>
                      <p className="font-serif text-base leading-relaxed text-[#211c17]/80 md:text-[17px]">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#211c17]/15 pt-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#211c17]/65">
                        {item.metrics}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#570b0b]" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Architectural Controls & Progress */}
      <div className="mt-7 w-full px-5 md:mt-9 md:px-12">
        {/* Continuous Hairline Progress */}
        <div className="relative h-px w-full bg-[#211c17]/12">
          <div
            ref={progressBarRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-[#570b0b]/75 will-change-transform"
            style={{ transform: `scaleX(${1 / count})` }}
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          {/* Active Counter + Title */}
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="font-mono text-xs tabular-nums tracking-[0.14em] text-[#211c17]/60">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </span>
            <span className="truncate font-heading text-base italic text-[#211c17] md:text-lg">
              {activeItem.title}
            </span>
          </div>

          {/* Roman Numeral Tick Index (Desktop) */}
          <div
            className="hidden items-center gap-1 md:flex"
            role="tablist"
            aria-label="Choose slide"
          >
            {safeItems.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Go to plate ${item.numeral}: ${item.title}`}
                  onClick={() => {
                    setExpandedIndex(null);
                    goToIndex(idx);
                  }}
                  className={`relative px-2.5 py-1 font-heading text-xs italic transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b] ${
                    selected
                      ? "text-[#211c17]"
                      : "text-[#211c17]/40 hover:text-[#211c17]/75"
                  }`}
                >
                  {item.numeral}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#570b0b] transition-opacity duration-300 ${
                      selected ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Prev / Next Hairline Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous plate"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#211c17]/20 text-[#211c17]/80 transition-colors hover:border-[#211c17]/60 hover:text-[#211c17] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next plate"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#211c17]/20 text-[#211c17]/80 transition-colors hover:border-[#211c17]/60 hover:text-[#211c17] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#570b0b]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Plate ${activeItem.numeral}: ${activeItem.title}, ${activeIndex + 1} of ${count}`}
      </div>
    </section>
  );
}
