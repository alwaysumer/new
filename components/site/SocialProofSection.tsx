"use client";

import { motion } from "framer-motion";
import { LuxuryCard } from "./LuxuryCard";

const testimonials = [
  {
    quote:
      "The team turned my first advanced season into a cinematic dream. Every day felt precise, calm, and exceptional.",
    author: "Amelia R.",
    role: "Founder, Atelier North",
  },
  {
    quote:
      "From coaching quality to villa details, this was the most premium kitesurf trip I have ever experienced.",
    author: "Daniel K.",
    role: "Investor, Bluecrest Capital",
  },
];

export function SocialProofSection() {
  return (
    <section
      id="journal"
      aria-labelledby="social-proof-heading"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-5 backdrop-blur-xl sm:p-8"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Social Proof</p>
        <h2 id="social-proof-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
          Trusted by discerning riders worldwide
        </h2>
        <div className="mt-5 flex flex-wrap gap-2 text-xs text-cyan-100/85">
          <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5">4.9 / 5 concierge rating</span>
          <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5">120+ private sessions</span>
          <span className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5">28 elite destinations</span>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 lg:grid-cols-2">
          {testimonials.map((item, index) => (
            <LuxuryCard
              key={item.author}
              delay={index * 0.08}
              className="rounded-2xl border-white/10 bg-slate-950/40 p-4 sm:p-5"
            >
              <p className="text-sm leading-relaxed text-slate-100/90 sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-4">
                <p className="text-sm font-medium text-white">{item.author}</p>
                <p className="text-xs text-slate-300/80">{item.role}</p>
              </footer>
            </LuxuryCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
