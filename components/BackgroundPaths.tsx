"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Always-moving background: two mirrored layers of flowing contour lines.
 * Each line "travels" along its own curve at a different speed, so the field
 * never repeats in sync. Static when the visitor prefers reduced motion.
 */
function Layer({ flip, count }: { flip: boolean; count: number }) {
  const reduce = useReducedMotion();
  const lines = Array.from({ length: count }, (_, i) => {
    const s = flip ? -1 : 1;
    const x = (v: number) => (flip ? 1440 - v : v);
    return {
      id: i,
      d: `M${x(-160)} ${90 + i * 16} C ${x(340)} ${-140 + i * 11}, ${x(760)} ${860 - i * 9}, ${x(1620)} ${260 + i * 13 * s}`,
      width: 0.6 + i * 0.045,
      duration: 22 + (i % 7) * 3.2,
      delay: -i * 1.7,
    };
  });

  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {lines.map((l) => (
        <motion.path
          key={l.id}
          d={l.d}
          stroke={flip ? "var(--color-sand)" : "var(--color-lens)"}
          strokeWidth={l.width}
          strokeLinecap="round"
          initial={{ pathLength: 0.28, pathOffset: 0, opacity: 0.18 }}
          animate={
            reduce
              ? { pathLength: 1, opacity: 0.1 }
              : {
                  pathLength: [0.28, 0.5, 0.28],
                  pathOffset: [0, 0.75, 0],
                  opacity: [0.1, 0.5, 0.1],
                }
          }
          transition={{
            duration: l.duration,
            delay: l.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </svg>
  );
}

export default function BackgroundPaths() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Layer flip={false} count={16} />
      <Layer flip count={10} />
      {/* Vignette keeps text areas calm and the edges deep black (OLED) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_0%,var(--color-ink)_85%)]" />
    </div>
  );
}
