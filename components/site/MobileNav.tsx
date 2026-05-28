"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

type LinkItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  links: LinkItem[];
};

export function MobileNav({ open, onClose, links }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          id="mobile-menu"
          className="mt-2 overflow-hidden rounded-2xl border border-white/20 bg-slate-950/85 backdrop-blur-xl md:hidden"
        >
          <nav
            className="flex flex-col gap-1 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
            aria-label="Mobile Navigation"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="rounded-xl px-4 py-3.5 text-base text-white/90 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {link.label}
              </Link>
            ))}
            <button className="mt-2 min-h-12 rounded-xl bg-cyan-300 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/90 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950">
              Book Session
            </button>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
