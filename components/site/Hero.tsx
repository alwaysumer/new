"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowTopY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const glowBottomY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const textY = useTransform(scrollYProgress, [0, 1], [16, -8]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative mx-auto mt-4 w-full max-w-7xl px-4 pb-14 sm:mt-6 sm:px-6 lg:pb-20"
    >
      <div className="relative min-h-[72vh] overflow-hidden rounded-3xl border border-white/15 px-6 py-14 shadow-[0_24px_60px_rgba(2,8,23,0.5)] sm:min-h-[78vh] sm:px-10 sm:py-24">
        <video
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/Images/IMG_1461.jpg"
        >
          <source src="/Videos/Высокий_сезон_1_сезон_-_3_серия.mp4" type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,0.72),rgba(8,47,73,0.45)_50%,rgba(2,6,23,0.84))]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light [background-image:radial-gradient(rgba(255,255,255,0.35)_0.6px,transparent_0.6px)] [background-size:3px_3px]"
        />
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            style={{ y: glowTopY }}
            className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-cyan-300/15 blur-3xl"
          />
          <motion.div
            style={{ y: glowBottomY }}
            className="absolute -left-14 bottom-6 h-44 w-44 rounded-full bg-sky-500/10 blur-3xl"
          />
        </div>

        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.02, duration: 0.45 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-white/85 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Wind Concierge
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            className="mt-5 text-xs uppercase tracking-[0.24em] text-cyan-200/90"
          >
            Luxury Kitesurf Lifestyle
          </motion.p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.65 }}
            className="mt-4 max-w-3xl text-balance text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-6xl"
          >
            Chase Wind. Own the Horizon.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.65 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-200/90 sm:text-lg"
          >
            Curated high-performance kitesurf escapes crafted for modern explorers, private
            coaching, and cinematic ocean moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.55 }}
            className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row"
          >
            <button className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/90 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              Reserve Experience
            </button>
            <button className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              Watch Film
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
