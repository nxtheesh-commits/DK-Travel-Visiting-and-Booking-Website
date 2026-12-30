import { ArrowRight, Car, Route, Snowflake, UserCheck, Users } from 'lucide-react';
import { BRAND_ASSETS } from '../data/gallery';
import type { SiteContent } from '../data/content';
import type { ThemeMode } from '../App';

interface HeroSectionProps {
  theme: ThemeMode;
  content: SiteContent;
}

const highlightIcons = [Snowflake, Users, UserCheck, Route];

export function HeroSection({ theme, content }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-dk-bg text-dk-text overflow-hidden border-b border-dk-coral/20 min-h-[580px] lg:min-h-[680px] flex flex-col justify-between transition-colors duration-250"
    >
      {/* Ambient Coral studio glow behind the background vehicle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[6%] right-[-6%] lg:right-[2%] h-[460px] w-[620px] lg:h-[580px] lg:w-[860px] rounded-full blur-[130px] transition-opacity duration-300 ${
          theme === 'dark' ? 'bg-dk-coral/24' : 'bg-dk-coral/22'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[-8%] left-[-10%] h-[320px] w-[420px] rounded-full blur-[120px] transition-opacity duration-300 ${
          theme === 'dark' ? 'bg-dk-coral/12' : 'bg-dk-coral/14'
        }`}
      />

      {/* Full-bleed background-cleared real Force Traveller cutout positioned behind texts & controls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center lg:justify-end overflow-hidden"
      >
        <img
          src={BRAND_ASSETS.travellerCutout}
          alt=""
          referrerPolicy="no-referrer"
          className={`w-[106%] sm:w-[92%] lg:w-[68%] xl:w-[64%] max-w-[1060px] object-contain object-center lg:object-right-bottom lg:translate-x-[5%] -translate-y-[6%] lg:-translate-y-[10%] select-none dk-hero-vehicle-filter transition-opacity duration-300 ${
            theme === 'dark'
              ? 'opacity-45 sm:opacity-60 lg:opacity-92'
              : 'opacity-40 sm:opacity-55 lg:opacity-95'
          }`}
        />
      </div>

      {/* Measured theme-adaptive scrims so headline typography stays razor-legible over the background vehicle */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-dk-bg ${
          theme === 'dark'
            ? 'via-dk-bg/85 lg:via-dk-bg/72 to-dk-bg/18'
            : 'via-dk-bg/88 lg:via-dk-bg/70 to-dk-bg/10'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-dk-bg ${
          theme === 'dark' ? 'via-dk-bg/80' : 'via-dk-bg/85'
        } to-transparent`}
      />

      {/* Foreground hero copy, CTAs, and vehicle registration callout */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-[13px] font-semibold text-dk-coral-text tracking-wide mb-4 dk-coral-text-glow-subtle">
              {content.hero.kicker}
            </p>

            <h1 className="text-[clamp(2.4rem,4.9vw,4.25rem)] font-bold leading-[1.06] tracking-tight text-dk-text dk-coral-text-glow">
              {content.hero.headline}
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-dk-text/95 leading-snug max-w-xl">
              {content.hero.supportingHeadline}
            </p>

            <p className="mt-4 text-[15px] sm:text-base text-dk-text/80 leading-relaxed max-w-lg">
              {content.hero.intro}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-dk-coral px-6 py-3.5 text-sm font-bold text-dk-on-coral transition-all duration-150 hover:bg-dk-coral-hover dk-coral-btn-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral whitespace-nowrap"
              >
                {content.hero.primaryCta}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
              <a
                href="#vehicle"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-dk-border-strong bg-dk-bg/75 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-dk-text transition-all duration-150 hover:bg-dk-surface hover:border-dk-coral/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral whitespace-nowrap"
              >
                {content.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-dk-text/80">
              <span>{content.brand.tagline}</span>
              <span aria-hidden="true" className="text-dk-coral-text">·</span>
              <span>{content.brand.locationShort}</span>
            </div>
            <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-dk-text/75 tabular-nums">
              <Car className="h-3.5 w-3.5 text-dk-coral-text shrink-0" />
              <span>{content.hero.photoLabel}</span>
              <span aria-hidden="true" className="text-dk-coral-text">·</span>
              <span>12+D</span>
            </div>
          </div>
        </div>

        {/* Highlights strip floating cleanly over the bottom scrim */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-dk-border pt-7 gap-6 lg:gap-8">
          {content.hero.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx] ?? Car;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-dk-surface/90 backdrop-blur-sm border border-dk-coral/35 text-dk-coral-text shadow-[0_0_18px_-4px_rgba(255,107,91,0.32)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-dk-text">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-dk-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
