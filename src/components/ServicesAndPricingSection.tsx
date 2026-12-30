import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Check,
  Compass,
  Fuel,
  Heart,
  Landmark,
  MessageCircle,
  Users,
  UsersRound,
} from 'lucide-react';
import type { SiteContent } from '../data/content';
import { buildWhatsAppUrl } from '../utils/booking';

interface ServicesAndPricingSectionProps {
  content: SiteContent;
}

const serviceIconMap = {
  family: Users,
  friends: UsersRound,
  pilgrimage: Landmark,
  tourist: Compass,
  weddings: Heart,
  corporate: Briefcase,
} as const;

export function ServicesAndPricingSection({
  content,
}: ServicesAndPricingSectionProps) {
  return (
    <>
      <section
        id="services"
        className="relative bg-dk-bg py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-[-6%] h-[360px] w-[360px] rounded-full bg-dk-coral/10 blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
              {content.services.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
              {content.services.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
              {content.services.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.services.items.map((service) => {
              const Icon =
                serviceIconMap[service.id as keyof typeof serviceIconMap] ??
                Users;
              return (
                <article
                  key={service.id}
                  className="group rounded-2xl border border-dk-border bg-dk-surface p-6 sm:p-7 hover:-translate-y-0.5 dk-coral-glow-hover"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-dk-bg-alt border border-dk-coral/30 text-dk-coral-text transition-all duration-200 group-hover:bg-dk-coral group-hover:text-dk-on-coral group-hover:shadow-[0_0_20px_-4px_rgba(255,107,91,0.55)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold text-dk-coral-text/80 tabular-nums">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-dk-text">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-dk-muted leading-relaxed">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className="bg-dk-bg-alt text-dk-text py-16 sm:py-20 lg:py-24 relative overflow-hidden border-y border-dk-coral/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-80px] left-1/4 h-[460px] w-[620px] rounded-full bg-dk-coral/16 blur-[140px]"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
              {content.pricing.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow">
              {content.pricing.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
              {content.pricing.intro}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-dk-coral/35 bg-dk-surface text-dk-text dk-coral-glow grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-dk-bg text-dk-text p-8 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-dk-border">
              <div>
                <p className="text-xs font-semibold text-dk-coral-text tracking-wide">
                  {content.pricing.packageLabel}
                </p>
                <div className="mt-5 flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-5xl sm:text-6xl font-bold tracking-tight text-dk-text tabular-nums dk-coral-text-glow">
                    {content.pricing.price}
                  </span>
                </div>
                <p className="mt-2 text-lg font-semibold text-dk-coral-text tabular-nums dk-coral-text-glow-subtle">
                  {content.pricing.distance}
                </p>
                <p className="mt-3 text-sm text-dk-muted leading-relaxed">
                  {content.pricing.packageCaption}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-dk-border flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-dk-coral px-6 py-3.5 text-sm font-bold text-dk-on-coral transition-all hover:bg-dk-coral-hover dk-coral-btn-glow"
                >
                  {content.pricing.cta}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-dk-border-strong bg-dk-surface/60 px-6 py-3 text-sm font-semibold text-dk-text transition-colors hover:border-dk-coral/60 hover:bg-dk-surface-elevated"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-dk-coral-text" />
                  {content.pricing.whatsappCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-7">
              <div>
                <h3 className="text-lg font-bold text-dk-text">
                  {content.pricing.inclusionsTitle}
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm sm:text-[15px] text-dk-text/90">
                  {content.pricing.conditions.map((condition, idx) => {
                    const isFuel = idx === 3;
                    return (
                      <li key={condition} className="flex items-start gap-3">
                        {isFuel ? (
                          <Fuel className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                        ) : (
                          <Check className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                        )}
                        <span className={isFuel ? 'font-semibold text-dk-text' : ''}>
                          {condition}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-xl border border-dk-coral/45 bg-dk-coral/12 p-5 shadow-[0_0_26px_-10px_rgba(255,107,91,0.35)]">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-dk-text">
                      {content.pricing.fuelNoteTitle}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-dk-text/88 leading-relaxed">
                      {content.pricing.fuelNote}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-dk-muted leading-relaxed">
                {content.pricing.clarification}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
