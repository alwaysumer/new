"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type LuxuryCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function LuxuryCard({ children, className = "", delay = 0 }: LuxuryCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay }}
      className={`group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/45 hover:bg-white/[0.07] ${className}`}
    >
      <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-cyan-300/10 blur-3xl transition duration-300 group-hover:bg-cyan-300/20" />
      {children}
    </motion.article>
  );
}
