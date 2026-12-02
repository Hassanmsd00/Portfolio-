"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import { profile, projects } from "@/lib/data";
import SectionTitle from "./SectionTitle";

const host = (url: string) => new URL(url).host.replace(/^www\./, "");

export default function Projects() {
  const [sel, setSel] = useState(projects[0].id);
  const current = projects.find((p) => p.id === sel) ?? projects[0];

  return (
    <section id="projects" className="px-5 py-24 sm:px-8 lg:px-[7%]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title="Featured Projects" />

        <div className="mb-8 flex flex-wrap gap-3" aria-label="Browse projects by type">
          <span className="inline-flex min-h-11 items-center rounded-full bg-lens px-5 font-semibold text-ink">
            All
          </span>
          <Link
            href="/frontend"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 font-medium text-fog transition-colors hover:border-lens hover:text-snow"
          >
            Frontend
          </Link>
          <Link
            href="/fullstack"
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 font-medium text-fog transition-colors hover:border-lens hover:text-snow"
          >
            Full Stack
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Selected project */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                aria-live="polite"
              >
                {/* Browser frame showing the live address */}
                <div className="overflow-hidden rounded-2xl border border-line bg-panel">
                  <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <i className="h-2.5 w-2.5 rounded-full bg-line" />
                      <i className="h-2.5 w-2.5 rounded-full bg-line" />
                      <i className="h-2.5 w-2.5 rounded-full bg-line" />
                    </span>
                    <span className="flex-1 truncate rounded-md bg-ink px-3 py-1 text-sm text-fog">
                      {host(current.url)}
                    </span>
                  </div>
                  <div className="relative grid h-56 place-items-center overflow-hidden sm:h-64">
                    <motion.div
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-lens/15 to-transparent"
                      animate={{ x: ["-120%", "420%"] }}
                      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                      aria-hidden="true"
                    />
                    <p className="relative px-6 text-center font-display text-3xl font-bold sm:text-4xl">
                      {current.title}
                    </p>
                  </div>
                </div>

                <p className="mt-6 max-w-[58ch] text-lg text-fog">{current.long}</p>

                {current.tags.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {current.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3.5 py-1 text-sm text-sand">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={current.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-lens px-6 font-semibold text-ink transition-colors hover:bg-snow"
                  >
                    Live Preview <LuArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub repository"
                    className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-line text-xl transition-colors hover:border-lens hover:text-lens"
                  >
                    <FaGithub aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Project list */}
          <ul className="flex flex-col gap-3">
            {projects.map((p) => {
              const active = p.id === sel;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => setSel(p.id)}
                    aria-pressed={active}
                    className={`relative w-full cursor-pointer rounded-2xl border p-5 text-left transition-colors duration-200 ${
                      active ? "border-lens bg-panel-2" : "border-line bg-panel/60 hover:border-lens/60"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-rail"
                        className="absolute inset-y-4 left-0 w-1 rounded-r bg-lens"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="block font-display text-xl font-semibold">{p.title}</span>
                    <span className="mt-1 block text-sm text-sand">{host(p.url)}</span>
                    <span className="mt-2 line-clamp-2 block text-fog">{p.short}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
