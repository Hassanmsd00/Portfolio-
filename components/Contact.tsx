"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LuCircleCheck, LuCircleAlert, LuSend } from "react-icons/lu";
import { profile } from "@/lib/data";
import SectionTitle from "./SectionTitle";

type Status = { state: "idle" | "sending" | "ok" | "error"; message?: string };

const field =
  "w-full rounded-xl border border-line bg-ink/80 px-4 py-3.5 text-lg text-snow placeholder:text-fog/60 transition-colors duration-200 hover:border-fog/40 focus:border-lens focus:outline-none";

export default function Contact() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      form.reset();
      setStatus({ state: "ok", message: "Message sent. I'll reply to your email soon." });
    } catch (err) {
      setStatus({
        state: "error",
        message: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 lg:px-[7%]">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Let's Work Together"
          intro="Have an exciting idea or an upcoming project setup? Drop me a message and let's craft something amazing."
        />

        <form
          onSubmit={onSubmit}
          noValidate={false}
          className="grid gap-6 rounded-3xl border border-line bg-panel/70 p-6 backdrop-blur-sm sm:p-10 md:grid-cols-2"
        >
          <div>
            <label htmlFor="name" className="mb-2 block font-medium">
              Full Name
            </label>
            <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              Email Address
            </label>
            <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="subject" className="mb-2 block font-medium">
              Project Subject
            </label>
            <input id="subject" name="subject" type="text" required maxLength={150} className={field} />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="message" className="mb-2 block font-medium">
              Your Message
            </label>
            <textarea id="message" name="message" required rows={6} minLength={10} maxLength={4000} className={`${field} resize-y`} />
          </div>

          {/* Honeypot: real people never see or fill this */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label htmlFor="website">Leave this empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex flex-wrap items-center gap-5 md:col-span-2">
            <motion.button
              type="submit"
              disabled={status.state === "sending"}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-lens px-8 text-lg font-semibold text-ink transition-colors duration-200 hover:bg-snow disabled:cursor-wait disabled:opacity-70"
            >
              {status.state === "sending" ? "Sending…" : "Send Message"}
              <LuSend aria-hidden="true" />
            </motion.button>

            <div role="status" aria-live="polite" className="min-h-6">
              <AnimatePresence mode="wait">
                {status.state === "ok" && (
                  <motion.p
                    key="ok"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-lens"
                  >
                    <LuCircleCheck aria-hidden="true" /> {status.message}
                  </motion.p>
                )}
                {status.state === "error" && (
                  <motion.p
                    key="err"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-wrap items-center gap-2 text-sand"
                  >
                    <LuCircleAlert aria-hidden="true" /> {status.message}{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-snow">
                      Email {profile.email}
                    </a>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
