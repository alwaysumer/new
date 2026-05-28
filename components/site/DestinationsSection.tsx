"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { LuxuryCard } from "./LuxuryCard";

const destinations = [
  {
    name: "Le Morne",
    country: "Mauritius",
    description: "Crystal lagoons, private beach villas, and dawn wind sessions with concierge support.",
    season: "Nov - Apr",
    wind: "18-28 knots",
    image: "/Images/IMG_1680.JPG",
  },
  {
    name: "Tarifa",
    country: "Spain",
    description: "Mediterranean glamour blended with Atlantic power winds and premium sunset yacht circles.",
    season: "May - Sep",
    wind: "16-30 knots",
    image: "/Images/IMG_7101.WEBP",
  },
  {
    name: "El Gouna",
    country: "Egypt",
    description: "Designer marinas, warm-water progression spots, and cinematic downwind routes.",
    season: "Mar - Nov",
    wind: "15-24 knots",
    image: "/Images/IMG_1630.JPG",
  },
];

export function DestinationsSection() {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">Premium Destinations</p>
        <h2 id="destinations-heading" className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
          Curated spots for elite wind seasons
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-200/80 sm:text-base">
          Carefully selected ocean playgrounds with top wind windows, private instructors, and
          premium stay standards.
        </p>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:gap-5 lg:mt-10 lg:grid-cols-3">
        {destinations.map((item, index) => (
          <LuxuryCard key={item.name} delay={0.07 * index} className="p-5 sm:p-6">
            <div className="relative mb-5 h-32 overflow-hidden rounded-xl border border-white/10 sm:h-36">
              <Image
                src={item.image}
                alt={`${item.name} kitesurf destination`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
                quality={80}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
            </div>
            <p className="text-sm text-cyan-100/85">{item.country}</p>
            <h3 className="mt-2 text-2xl font-medium text-white">{item.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-200/85">{item.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-slate-950/35 p-3 text-xs text-slate-200/85">
              <p>
                <span className="block text-slate-400">Season</span>
                <span className="mt-1 block font-medium text-white/90">{item.season}</span>
              </p>
              <p>
                <span className="block text-slate-400">Wind</span>
                <span className="mt-1 block font-medium text-white/90">{item.wind}</span>
              </p>
            </div>
            <button className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition group-hover:text-cyan-100">
              Explore Retreat
              <span className="transition group-hover:translate-x-1">{"->"}</span>
            </button>
          </LuxuryCard>
        ))}
      </div>
    </section>
  );
}
