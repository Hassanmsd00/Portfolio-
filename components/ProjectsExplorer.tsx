"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import {
  LuArrowLeft,
  LuArrowUpRight,
  LuDatabase,
  LuLayoutDashboard,
  LuSearch,
  LuServer,
  LuShoppingBag,
  LuSmartphone,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import type { ShowcaseItem } from "@/lib/data";

const icons = {
  layout: LuLayoutDashboard,
  bag: LuShoppingBag,
  mobile: LuSmartphone,
  server: LuServer,
  data: LuDatabase,
} as const;

type Filter = { label: string; match: string[] };

export default function ProjectsExplorer({
  title,
  searchLabel,
  filters,
  items,
  layout,
}: {
  title: string;
  searchLabel: string;
  filters: Filter[];
  items: ShowcaseItem[];
  layout: "grid" | "rows";
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(-1); // -1 = All

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const hay = [it.title, it.description, it.badge, ...it.tags].join(" ").toLowerCase();
      const byText = !q || hay.includes(q);
      const terms = filter === -1 ? null : filters[filter].match.map((m) => m.toLowerCase());
      const byFilter =
        !terms || [it.badge, ...it.tags].some((t) => terms.includes(t.toLowerCase()));
      return byText && byFilter;
    });
  }, [items, query, filter, filters]);

  const chip = (active: boolean) =>
    `min-h-11 cursor-pointer rounded-full px-5 text-sm font-semibold transition-colors duration-200 ${
      active ? "bg-lens text-ink" : "border border-line text-fog hover:border-lens hover:text-snow"
    }`;

  return (
    <div className="relative z-10 min-h-screen">
      <header className="sticky top-0 z-50 border-b border-line bg-ink/75 px-5 py-5 backdrop-blur-xl sm:px-8 lg:px-[7%]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Link
              href="/"
              className="mb-1 inline-flex min-h-11 items-center gap-2 text-sm text-fog transition-colors hover:text-lens"
            >
              <LuArrowLeft aria-hidden="true" /> Back to Main Portfolio
            </Link>
            <h1 className="font-display text-3xl font-extrabold md:text-4xl">{title}</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label htmlFor="search" className="sr-only">
                {searchLabel}
              </label>
              <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fog" aria-hidden="true" />
              <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchLabel}
                className="min-h-11 w-full rounded-full border border-line bg-ink py-2 pl-10 pr-4 text-sm placeholder:text-fog/70 focus:border-lens focus:outline-none sm:w-64"
              />
            </div>
            <button type="button" className={chip(filter === -1)} aria-pressed={filter === -1} onClick={() => setFilter(-1)}>
              All
            </button>
            {filters.map((f, i) => (
              <button key={f.label} type="button" className={chip(filter === i)} aria-pressed={filter === i} onClick={() => setFilter(i)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="px-5 py-12 sm:px-8 lg:px-[7%]">
        <motion.ul
          layout
          className={`mx-auto max-w-6xl ${
            layout === "grid" ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-8"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {shown.map((it) => {
              const Icon = icons[it.icon];
              return (
                <motion.li
                  key={it.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className={`group overflow-hidden rounded-3xl border border-line bg-panel/80 transition-colors duration-300 hover:border-lens/60 ${
                    layout === "rows" ? "grid gap-0 lg:grid-cols-[0.8fr_1.2fr]" : "flex flex-col"
                  }`}
                >
                  <div className={`relative grid place-items-center bg-ink/70 ${layout === "rows" ? "min-h-64" : "h-52"}`}>
                    <Icon className="text-7xl text-line transition duration-300 group-hover:scale-105 group-hover:text-lens" aria-hidden="true" />
                    <span className="absolute right-3 top-3 rounded-full border border-lens/40 bg-lens/10 px-3 py-1 text-xs font-semibold text-lens">
                      {it.badge}
                    </span>
                    {it.meta && (
                      <dl className="absolute inset-x-4 bottom-4 flex justify-between rounded-xl border border-line bg-panel/90 px-3 py-2 text-xs text-fog">
                        {it.meta.map((m) => (
                          <div key={m.label} className="flex gap-1.5">
                            <dt>{m.label}:</dt>
                            <dd className="font-semibold text-snow">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 lg:p-8">
                    <div>
                      {it.kind && <p className="mb-2 text-sm text-sand">{it.kind}</p>}
                      <h2 className="font-display text-2xl font-bold">{it.title}</h2>
                      <p className="mt-3 max-w-[60ch] text-fog">{it.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {it.tags.map((t) => (
                          <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-fog">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center gap-3 border-t border-line pt-5">
                      {it.live ? (
                        <a href={it.live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-lens px-5 font-semibold text-ink transition-colors hover:bg-snow">
                          Live Demo <LuArrowUpRight aria-hidden="true" />
                        </a>
                      ) : (
                        <span aria-disabled="true" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm text-fog">
                          Demo link coming soon
                        </span>
                      )}
                      {it.repo && (
                        <a href={it.repo} target="_blank" rel="noopener noreferrer" aria-label={`${it.title} repository`} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line text-xl transition-colors hover:border-lens hover:text-lens">
                          <FaGithub aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {shown.length === 0 && (
          <p className="mx-auto mt-6 max-w-6xl text-lg text-fog" role="status">
            No projects match &ldquo;{query}&rdquo;.{" "}
            <button type="button" onClick={() => { setQuery(""); setFilter(-1); }} className="cursor-pointer text-lens underline underline-offset-4">
              Clear search and filters
            </button>
          </p>
        )}
      </main>
    </div>
  );
}
