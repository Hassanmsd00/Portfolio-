"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";
import { useEffect, useState } from "react";
import { LuArrowDown, LuDownload } from "react-icons/lu";
import { profile, socials } from "@/lib/data";

/** Types each role, deletes it, moves to the next. Static under reduced motion. */
function useTyping(words: readonly string[], enabled: boolean) {
  const [text, setText] = useState(enabled ? "" : words[0]);

  useEffect(() => {
    if (!enabled) return;
    let w = 0;
    let c = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[w];
      if (!deleting) {
        c++;
        setText(word.slice(0, c));
        if (c === word.length) {
          deleting = true;
          timer = setTimeout(tick, 1500);
          return;
        }
      } else {
        c--;
        setText(word.slice(0, c));
        if (c === 0) {
          deleting = false;
          w = (w + 1) % words.length;
        }
      }
      timer = setTimeout(tick, deleting ? 45 : 90);
    };
    timer = setTimeout(tick, 1400);
    return () => clearTimeout(timer);
  }, [words, enabled]);

  return text;
}

export default function Hero() {
  const reduce = !!useReducedMotion();
  const typed = useTyping(profile.roles, !reduce);

  // Cursor "lens": a soft spotlight that follows the mouse across the hero
  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${sx}% ${sy}%, rgba(76,201,240,0.13), transparent 60%)`;

  // Photo tilt
  const rx = useSpring(0, { stiffness: 140, damping: 18 });
  const ry = useSpring(0, { stiffness: 140, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px * 100);
    my.set(py * 100);
    ry.set((px - 0.5) * 14);
    rx.set(-(py - 0.5) * 12);
  };

  const start = reduce ? 0 : 1.25; // wait for the preloader bars
  const group: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.11, delayChildren: start } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="home"
      onPointerMove={onMove}
      className="relative flex min-h-screen items-center px-5 pb-16 pt-28 sm:px-8 lg:px-[7%]"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div variants={group} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 px-4 py-1.5 text-sm text-fog"
          >
            <span className="relative flex h-2.5 w-2.5">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full bg-lens"
                animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-lens" />
            </span>
            Available for freelance · Open for remote work
          </motion.p>

          <motion.h1
            variants={item}
            className="text-[clamp(3.2rem,9.5vw,7.25rem)] font-bold leading-[0.95] tracking-[-0.045em]"
          >
            {profile.name}
          </motion.h1>

          <motion.h2
            variants={item}
            className="mt-4 text-2xl font-bold sm:text-3xl lg:text-4xl"
          >
            I&apos;m a{" "}
            <span className="sr-only">{profile.roles.join(", ")}</span>
            <span className="text-outline" aria-hidden="true">
              {typed}
            </span>
            <motion.span
              className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.12em] bg-lens"
              animate={reduce ? undefined : { opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
              aria-hidden="true"
            />
          </motion.h2>

          <motion.p variants={item} className="mt-6 max-w-[62ch] text-lg leading-relaxed text-fog">
            {profile.bio}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={profile.cv}
              download
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-lens px-7 font-semibold text-ink transition duration-200 hover:bg-snow focus-visible:bg-snow"
            >
              <LuDownload aria-hidden="true" /> Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-line px-7 font-semibold text-snow transition duration-200 hover:border-lens hover:text-lens"
            >
              See my work <LuArrowDown aria-hidden="true" />
            </a>
            <ul className="flex gap-2.5" aria-label="Social profiles">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-lg text-fog transition duration-200 hover:-translate-y-0.5 hover:border-lens hover:bg-lens hover:text-ink"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* The lens: round frame, orbiting rings, tilts toward the cursor */}
        <motion.div
          className="order-first mx-auto lg:order-last"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: start + 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="relative aspect-square w-[min(60vw,25rem)] sm:w-[min(52vw,25rem)] lg:w-[min(36vw,25rem)]"
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
          >
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="49" fill="none" stroke="var(--color-lens)" strokeWidth="0.35" strokeDasharray="1.2 3.2" />
              <circle cx="50" cy="3" r="1.6" fill="var(--color-lens)" />
            </motion.svg>
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-[5%] h-[90%] w-[90%]"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="49" fill="none" stroke="var(--color-sand)" strokeWidth="0.3" strokeDasharray="6 5" opacity="0.55" />
              <circle cx="50" cy="1" r="1.4" fill="var(--color-sand)" />
            </motion.svg>

            <div className="absolute inset-[11%] overflow-hidden rounded-full border border-lens/50 bg-panel shadow-[0_0_90px_-12px_var(--color-lens)]">
              <Image
                src="/hassan.jpg"
                alt="Portrait of Hassan Abid in round blue-lens sunglasses and a black shirt"
                fill
                priority
                sizes="(min-width: 1024px) 22rem, 70vw"
                className="object-cover object-[62%_22%]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
