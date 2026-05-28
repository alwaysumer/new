"use client";

import { motion } from "framer-motion";
import { LuxuryCard } from "./LuxuryCard";

const experiences = [
  {
    title: "Private Progression",
    description: "One-to-one coaching plans tuned to your level, style, and seasonal goals.",
  },
  {
    title: "Aerial & Yacht Support",
    description: "Helicopter scouting and chase-boat coordination for cinematic downwind sessions.",
  },
  {
    title: "Wellness Recovery",
    description: "Oceanfront villas, mobility therapy, and curated nutrition between wind windows.",
  },
  {
    title: "Media Concierge",
    description: "Daily content capture with premium edits tailored for personal archive or brand use.",
  },
];

export function ExperiencesSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="grid gap-5 rounded-3xl border border-white/15 bg-white/[0.03] p-5 backdrop-blur-xl sm:grid-cols-2 sm:gap-6 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Experiences</p>
          <h2 id="experiences-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
            High-touch programs crafted around your style
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-200/85 sm:text-base">
            Every journey is customized by conditions, ambitions, and lifestyle preferences. Think
            private instruction, seamless logistics, and luxury hospitality.
          </p>
          <button className="mt-6 rounded-full border border-cyan-200/35 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:-translate-y-0.5 hover:border-cyan-100/60 hover:bg-white/[0.09]">
            Build My Program
          </button>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2">
          {experiences.map((item, index) => (
            <LuxuryCard key={item.title} delay={0.07 * index} className="bg-slate-950/45 p-4">
              <p className="text-base font-medium text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200/85">{item.description}</p>
            </LuxuryCard>
          ))}
        </div>
      </div>
    </section>
  );
}
