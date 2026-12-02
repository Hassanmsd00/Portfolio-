"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { LuPlus } from "react-icons/lu";
import { services, whyHireMe } from "@/lib/data";
import SectionTitle from "./SectionTitle";

export default function Services() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="px-5 py-24 sm:px-8 lg:px-[7%]">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionTitle title="My Services" />
          <h3 className="text-xl font-semibold text-snow">Why Hire Me?</h3>
          <p className="mt-3 max-w-[48ch] text-lg text-fog">{whyHireMe}</p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {services.map(({ title, text, icon: Icon }, i) => {
            const isOpen = open === i;
            return (
              <li key={title}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`service-${i}`}
                  className="group flex min-h-[4.5rem] w-full cursor-pointer items-center gap-4 py-4 text-left"
                >
                  <span
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border text-xl transition-colors duration-300 ${
                      isOpen
                        ? "border-lens bg-lens text-ink"
                        : "border-line text-fog group-hover:border-lens group-hover:text-lens"
                    }`}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                  <span
                    className={`flex-1 font-display text-xl font-semibold transition-colors duration-300 sm:text-2xl ${
                      isOpen ? "text-lens" : "text-snow"
                    }`}
                  >
                    {title}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className="text-xl text-fog"
                    aria-hidden="true"
                  >
                    <LuPlus />
                  </motion.span>
                </button>
                {/* Grid-rows trick: smooth open/close without animating height in JS */}
                <div
                  id={`service-${i}`}
                  role="region"
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[56ch] pb-6 pl-[3.75rem] text-lg text-fog">{text}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
