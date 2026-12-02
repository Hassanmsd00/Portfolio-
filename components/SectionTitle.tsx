"use client";

import { motion, type Variants } from "motion/react";

// The trigger lives on the un-clipped wrapper; the heading itself starts inside
// an overflow mask, where an IntersectionObserver would never see it.
const wrap: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.2 } } };
const rise: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } },
};

/** Heading that rises out of a mask once, when it scrolls into view. */
export default function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <motion.div
      className="mb-12 max-w-2xl"
      variants={wrap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div className="overflow-hidden pb-1">
        <motion.h2
          variants={rise}
          className="font-display text-4xl font-bold leading-[1.05] text-snow sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h2>
      </div>
      {intro && (
        <motion.p variants={fade} className="mt-4 max-w-xl text-lg text-fog">
          {intro}
        </motion.p>
      )}
    </motion.div>
  );
}
