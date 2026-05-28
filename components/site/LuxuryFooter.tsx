export function LuxuryFooter() {
  return (
    <footer className="mx-auto mt-8 w-full max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-10">
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-6 backdrop-blur-xl sm:px-6 sm:py-7">
        <video
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/Images/alex.jpg"
        >
          <source src="/Videos/Высокий_сезон_1_сезон_-_3_серия.mp4" type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0.75),rgba(2,6,23,0.86))]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white/90">
              Always Summer
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-200/85">
              Premium kitesurf lifestyle journeys designed for performance, elegance, and freedom.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-200/80">
            <a href="#destinations" className="transition hover:text-cyan-100">
              Destinations
            </a>
            <a href="#experiences" className="transition hover:text-cyan-100">
              Experiences
            </a>
            <a href="#journal" className="transition hover:text-cyan-100">
              Journal
            </a>
          </div>
        </div>

        <div className="relative mt-6 border-t border-white/10 pt-4 text-xs text-slate-300/75">
          <p>© {new Date().getFullYear()} Always Summer. Crafted for modern ocean living.</p>
        </div>
      </div>
    </footer>
  );
}
