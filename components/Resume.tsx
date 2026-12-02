"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { about, education, experience, skills } from "@/lib/data";
import SectionTitle from "./SectionTitle";

const tabs = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About Me" },
] as const;
type TabId = (typeof tabs)[number]["id"];

type Entry = { period: string; title: string; org: string; text: string; place?: string };

function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="relative ml-3 border-l border-line pl-8">
      <motion.span
        className="absolute -left-px top-0 h-full w-px origin-top bg-gradient-to-b from-lens to-transparent"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        aria-hidden="true"
      />
      {items.map((e, i) => (
        <motion.li
          key={e.title + e.period}
          className="relative pb-10 last:pb-0"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.12 * i, duration: 0.5 }}
        >
          <span className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full border-2 border-lens bg-ink" aria-hidden="true" />
          <p className="text-sm text-sand">
            {e.period}
            {e.place ? ` · ${e.place}` : ""}
          </p>
          <h3 className="mt-1 text-2xl font-semibold">{e.title}</h3>
          <p className="text-fog">{e.org}</p>
          <p className="mt-3 max-w-[62ch] text-fog">{e.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export default function Resume() {
  const [tab, setTab] = useState<TabId>("experience");
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Arrow-key navigation between tabs (WAI-ARIA tabs pattern)
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    refs.current[tabs[next].id]?.focus();
  };

  return (
    <section id="about" className="px-5 py-24 sm:px-8 lg:px-[7%]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Resume"
          intro="My professional journey building responsive web architecture."
        />

        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          <div
            role="tablist"
            aria-label="Resume sections"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
          >
            {tabs.map((t, i) => {
              const selected = tab === t.id;
              return (
                <button
                  key={t.id}
                  ref={(el) => {
                    refs.current[t.id] = el;
                  }}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(t.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative min-h-12 shrink-0 cursor-pointer rounded-xl px-6 py-3 text-left font-display text-lg font-semibold transition-colors duration-200 ${
                    selected ? "text-ink" : "text-fog hover:text-snow"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="resume-tab"
                      className="absolute inset-0 rounded-xl bg-lens"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="min-h-[24rem] rounded-3xl border border-line bg-panel/70 p-6 backdrop-blur-sm sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                role="tabpanel"
                id={`panel-${tab}`}
                aria-labelledby={`tab-${tab}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                {tab === "experience" && (
                  <>
                    <h3 className="mb-8 font-display text-3xl font-bold">Work Experience</h3>
                    <Timeline items={experience} />
                  </>
                )}
                {tab === "education" && (
                  <>
                    <h3 className="mb-8 font-display text-3xl font-bold">My Education</h3>
                    <Timeline items={education} />
                  </>
                )}
                {tab === "skills" && (
                  <>
                    <h3 className="font-display text-3xl font-bold">My Skills</h3>
                    <p className="mb-8 mt-2 text-fog">
                      Technologies and tools I use to bring designs to life.
                    </p>
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {skills.map(({ name, icon: Icon }, i) => (
                        <motion.li
                          key={name}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.04 * i, type: "spring", stiffness: 260, damping: 20 }}
                          whileHover={{ y: -4 }}
                          className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-ink/60 px-3 py-6 transition-colors duration-200 hover:border-lens"
                        >
                          <Icon className="text-4xl text-fog transition-colors duration-200 group-hover:text-lens" aria-hidden="true" />
                          <span className="text-center font-medium">{name}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}
                {tab === "about" && (
                  <>
                    <h3 className="font-display text-3xl font-bold">About Me</h3>
                    <p className="mb-8 mt-2 text-fog">
                      Personal details, professional background, and availability.
                    </p>
                    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                      {about.map(([k, v], i) => (
                        <motion.div
                          key={k}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.03 * i }}
                          className="border-b border-line pb-3"
                        >
                          <dt className="text-sm text-sand">{k}</dt>
                          <dd className="mt-0.5 break-words text-lg">{v}</dd>
                        </motion.div>
                      ))}
                    </dl>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
