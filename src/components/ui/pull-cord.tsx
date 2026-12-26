"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Point = {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
};

type PullCordProps = {
  theme: "light" | "dark";
  onToggle: () => void;
};

const NUM_POINTS = 8;
const SEGMENT_LENGTH = 10;
const GRAVITY = 0.45;
const FRICTION = 0.95;
const CONSTRAINT_ITERATIONS = 8;
const PULL_THRESHOLD = 32;

export function PullCord({ theme, onToggle }: PullCordProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const animFrameRef = useRef<number>(0);

  const [isPulling, setIsPulling] = useState(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hasTriggeredRef = useRef(false);

  const ANCHOR_X = 48;
  const ANCHOR_Y = 0;

  const pointsRef = useRef<Point[]>([]);

  const initPoints = useCallback(() => {
    const pts: Point[] = [];
    for (let i = 0; i < NUM_POINTS; i++) {
      const y = ANCHOR_Y + i * SEGMENT_LENGTH;
      pts.push({
        x: ANCHOR_X,
        y,
        oldX: ANCHOR_X,
        oldY: y,
      });
    }
    pointsRef.current = pts;
  }, []);

  // Verlet integration
  const updatePhysics = useCallback(() => {
    const pts = pointsRef.current;
    if (pts.length === 0) return;

    const isDragging = isDraggingRef.current;

    for (let i = 1; i < pts.length; i++) {
      if (isDragging && i === pts.length - 1) continue;
      const p = pts[i];
      const vx = (p.x - p.oldX) * FRICTION;
      const vy = (p.y - p.oldY) * FRICTION;

      p.oldX = p.x;
      p.oldY = p.y;

      p.x += vx;
      p.y += vy + GRAVITY;
    }

    for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
      pts[0].x = ANCHOR_X;
      pts[0].y = ANCHOR_Y;

      for (let i = 0; i < pts.length - 1; i++) {
        const p1 = pts[i];
        const p2 = pts[i + 1];

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const diff = (dist - SEGMENT_LENGTH) / dist;

        const isP1Fixed = i === 0;
        const isP2Fixed = isDragging && i + 1 === pts.length - 1;

        if (isP1Fixed && !isP2Fixed) {
          p2.x -= dx * diff;
          p2.y -= dy * diff;
        } else if (!isP1Fixed && isP2Fixed) {
          p1.x -= dx * diff;
          p1.y -= dy * diff;
        } else if (!isP1Fixed && !isP2Fixed) {
          p1.x += dx * 0.5 * diff;
          p1.y += dy * 0.5 * diff;
          p2.x -= dx * 0.5 * diff;
          p2.y -= dy * 0.5 * diff;
        }
      }
    }

    if (pathRef.current) {
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const midX = (prev.x + curr.x) / 2;
        const midY = (prev.y + curr.y) / 2;
        d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      }
      const last = pts[pts.length - 1];
      d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
      pathRef.current.setAttribute("d", d);
    }

    if (buttonRef.current) {
      const last = pts[pts.length - 1];
      buttonRef.current.style.transform = `translate3d(${last.x.toFixed(1)}px, ${last.y.toFixed(1)}px, 0) translate(-50%, 0)`;
    }
  }, []);

  useEffect(() => {
    initPoints();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      updatePhysics();
      return;
    }

    let running = true;
    const loop = () => {
      if (!running) return;
      updatePhysics();
      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initPoints, updatePhysics]);

  const triggerImpulse = useCallback(() => {
    const pts = pointsRef.current;
    if (pts.length > 0) {
      const last = pts[pts.length - 1];
      last.oldY = last.y - 36;
      last.y += 24;
    }

    setIsPulling(true);
    setTimeout(() => setIsPulling(false), 260);

    onToggle();
  }, [onToggle]);

  const handlePointerDown = (e: React.PointerEvent) => {
    try {
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    isDraggingRef.current = true;
    hasTriggeredRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsPulling(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const pts = pointsRef.current;
    if (pts.length === 0) return;

    const dy = e.clientY - dragStartRef.current.y;
    const dx = e.clientX - dragStartRef.current.x;

    const restY = ANCHOR_Y + (NUM_POINTS - 1) * SEGMENT_LENGTH;
    const targetY = Math.min(Math.max(restY + dy, restY - 8), restY + 60);
    const targetX = Math.min(Math.max(ANCHOR_X + dx * 0.4, 20), 76);

    const last = pts[pts.length - 1];
    last.x = targetX;
    last.y = targetY;

    if (dy >= PULL_THRESHOLD && !hasTriggeredRef.current) {
      hasTriggeredRef.current = true;
      triggerImpulse();
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsPulling(false);

    try {
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleClick = () => {
    if (hasTriggeredRef.current) {
      hasTriggeredRef.current = false;
      return;
    }
    triggerImpulse();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerImpulse();
    }
  };

  const isDark = theme === "dark";

  return (
    <div
      className="fixed top-0 right-4 sm:right-8 z-50 select-none touch-none pointer-events-none"
      style={{ width: "96px", height: "180px" }}
    >
      <svg
        viewBox="0 0 96 180"
        className="w-full h-full overflow-visible pointer-events-none"
        aria-hidden="true"
      >
        <ellipse cx="48" cy="1.5" rx="7" ry="2" fill="var(--border-hover)" />
        <rect x="46.5" y="0" width="3" height="3" fill="var(--muted)" />

        <path
          ref={pathRef}
          d="M 48 0 L 48 70"
          fill="none"
          stroke={isDark ? "rgba(255, 255, 255, 0.4)" : "rgba(0, 0, 0, 0.4)"}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="1.5 3.5"
        />
      </svg>

      <button
        ref={buttonRef}
        type="button"
        role="button"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        aria-pressed={isDark}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        className="absolute top-0 left-0 pointer-events-auto flex flex-col items-center justify-center p-1.5 rounded-full border border-border/80 bg-card/90 shadow-md backdrop-blur-xs cursor-grab active:cursor-grabbing hover:border-primary hover:shadow-lg hover:shadow-primary/20 transition-[border-color,box-shadow] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        style={{
          transform: "translate3d(48px, 70px, 0) translate(-50%, 0)",
          willChange: "transform",
        }}
      >
        <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-background border border-border/60">
          {isDark ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
            </svg>
          )}
        </div>
        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-0.5" aria-hidden="true" />
      </button>
    </div>
  );
}
