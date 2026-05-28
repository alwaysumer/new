"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MobileNav } from "./MobileNav";

const links = [
  { href: "#experiences", label: "Experiences" },
  { href: "#destinations", label: "Destinations" },
  { href: "#journal", label: "Journal" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] sm:px-6 sm:pt-4"
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-2xl border border-white/15 bg-white/[0.08] px-4 backdrop-blur-2xl shadow-[0_12px_40px_rgba(2,8,23,0.38)]">
        <Link
          href="/"
          className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/95 transition hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
        >
          ALWAYS SUMMER
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/75 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {link.label}
            </Link>
          ))}
          <button className="rounded-full bg-cyan-300/90 px-5 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/90 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
            Book Session
          </button>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-xl border border-white/20 bg-white/10 p-2.5 text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 md:hidden"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="mt-1 block h-0.5 w-5 bg-current" />
        </button>
      </div>

      <MobileNav open={open} onClose={() => setOpen(false)} links={links} />
    </motion.header>
  );
}
