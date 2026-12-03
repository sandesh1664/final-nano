import { UaeFlag } from '@/components/ui/UaeFlag';

/** UAE-inspired announcement bar at the very top of every page. */
export function AnnouncementBar() {
  return (
    <div className="relative z-[51] overflow-hidden border-b border-gold/15 bg-navy-950 text-ivory">
      <div className="container-page flex h-9 items-center justify-center gap-3 sm:h-10 sm:gap-4">
        <UaeFlag className="h-3 w-6 shrink-0 rounded-[1px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] sm:h-3.5 sm:w-7" />
        <span aria-hidden="true" className="h-3.5 w-px shrink-0 animate-shimmer bg-gold" />
        {/* < 640px: short line · 640–1023px: compact with cities · ≥ 1024px: full statement */}
        <p className="flex min-w-0 items-center gap-3 text-[0.64rem] font-medium tracking-[0.2em] whitespace-nowrap uppercase sm:gap-4 sm:text-[0.68rem] sm:tracking-[0.22em] lg:text-[0.7rem] lg:tracking-[0.26em]">
          <span className="lg:hidden">Proudly serving the UAE</span>
          <span className="hidden lg:inline">Proudly serving the United Arab Emirates</span>
          <span aria-hidden="true" className="hidden h-px w-6 bg-gradient-to-r from-gold/0 via-gold to-gold/0 sm:inline-block lg:w-8" />
          <span className="hidden text-gold-light sm:inline">
            Dubai <span className="text-gold/60">|</span> Abu Dhabi <span className="text-gold/60">|</span> Sharjah
          </span>
        </p>
      </div>
    </div>
  );
}
