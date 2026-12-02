"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const BARS = 6;

/** One orchestrated page-load moment: six bars lift away to reveal the hero. */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), reduce ? 0 : 1700);
    return () => clearTimeout(t);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex"
          aria-hidden="true"
          exit={{ opacity: 1, transition: { duration: 0.01 } }}
        >
          {Array.from({ length: BARS }, (_, i) => (
            <motion.div
              key={i}
              className="h-full flex-1 bg-panel"
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{
                delay: 0.75 + i * 0.09,
                duration: 0.7,
                ease: [0.76, 0, 0.24, 1],
              }}
            />
          ))}
          <motion.span
            className="absolute inset-0 grid place-items-center font-display text-6xl font-bold text-lens"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.9, 1, 1, 1.05] }}
            transition={{ duration: 1.3, times: [0, 0.3, 0.7, 1] }}
          >
            {profile.logo}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
