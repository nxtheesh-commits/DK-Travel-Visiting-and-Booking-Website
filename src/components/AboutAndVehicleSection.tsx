import { Check, Expand, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND_ASSETS,
  VEHICLE_SHOWCASE_PHOTOS,
  type GalleryPhoto,
} from '../data/gallery';
import type { SiteContent } from '../data/content';
import { BUSINESS_CONTACT, type Language } from '../utils/booking';

interface AboutAndVehicleSectionProps {
  lang: Language;
  content: SiteContent;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export function AboutAndVehicleSection({
  lang,
  content,
  onSelectPhoto,
}: AboutAndVehicleSectionProps) {
  return (
    <>
      <section
        id="about"
        className="relative bg-dk-bg py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-[-6%] h-[380px] w-[380px] rounded-full bg-dk-coral/12 blur-[120px]"
        />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
                {content.about.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight leading-tight dk-coral-text-glow-subtle">
                {content.about.heading}
              </h2>

              <div className="mt-5 space-y-4 text-[15px] sm:text-base text-dk-muted leading-relaxed max-w-2xl">
                {content.about.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <p className="mt-5 rounded-xl border border-dk-coral/30 bg-dk-surface/85 px-4 py-3 text-xs sm:text-[13px] font-medium text-dk-text max-w-2xl leading-relaxed dk-coral-glow-soft">
                {content.about.note}
              </p>

              <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-dk-text/90">
                {content.about.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-dk-coral-text mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[24px] bg-dk-coral/16 blur-2xl opacity-75"
              />
              <div className="relative rounded-2xl border border-dk-coral/30 bg-dk-surface p-6 sm:p-8 dk-coral-glow-soft">
                <div className="flex items-center justify-center rounded-xl bg-[#F4EDED] border border-[#FF6B5B]/25 p-6 mb-6 shadow-[0_0_24px_-8px_rgba(255,107,91,0.35)]">
                  <img
                    src={BRAND_ASSETS.logoArniMark}
                    alt="DK Travels Arani official emblem"
                    referrerPolicy="no-referrer"
                    className="h-28 sm:h-32 w-auto object-contain"
                  />
                </div>

                <p className="text-xs font-semibold text-dk-coral-text tracking-wide">
                  {content.about.managementCard.label}
                </p>
                <div className="mt-2">
                  <p className="text-xs text-dk-muted">
                    {content.about.managementCard.role}
                  </p>
                  <h3 className="text-2xl font-bold text-dk-text mt-0.5 dk-coral-text-glow-subtle">
                    {content.about.managementCard.name}
                  </h3>
                </div>

                <div className="mt-5 space-y-3 border-t border-dk-border pt-5 text-sm">
                  <div className="flex items-start gap-2.5 text-dk-text/90">
                    <MapPin className="h-4 w-4 shrink-0 text-dk-coral-text mt-0.5" />
                    <span>{content.about.managementCard.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-dk-coral-text" />
                    <a
                      href={BUSINESS_CONTACT.phoneHref}
                      className="font-semibold text-dk-text hover:text-dk-coral-text transition-colors tabular-nums"
                    >
                      {BUSINESS_CONTACT.phoneDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-dk-coral-text" />
                    <a
                      href={BUSINESS_CONTACT.emailHref}
                      className="text-dk-text/90 hover:text-dk-coral-text transition-colors break-all"
                    >
                      {BUSINESS_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="vehicle"
        className="relative bg-dk-bg-alt py-16 sm:py-20 lg:py-24 border-y border-dk-border overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-[-8%] h-[420px] w-[420px] rounded-full bg-dk-coral/10 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
                {content.vehicle.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
                {content.vehicle.heading}
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
                {content.vehicle.intro}
              </p>
            </div>
            <p className="text-xs text-dk-muted shrink-0">
              {content.vehicle.inspectHint}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VEHICLE_SHOWCASE_PHOTOS.map((photo, idx) => {
                const isWide = idx < 2;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onSelectPhoto(photo)}
                    className={`group relative overflow-hidden rounded-xl border border-dk-coral/25 bg-dk-bg text-left cursor-pointer dk-coral-glow-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral ${
                      isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F192E]/92 via-[#0F192E]/45 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                      <div>
                        <p className="text-sm font-semibold text-[#F4EDED]">
                          {photo.title[lang]}
                        </p>
                        <p className="mt-0.5 text-xs text-[#C9C0C0] line-clamp-1">
                          {photo.caption[lang]}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14213D]/70 border border-[#FF6B5B]/35 text-[#F4EDED] backdrop-blur-sm transition-colors group-hover:bg-[#FF6B5B] group-hover:text-[#14213D]">
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl border border-dk-coral/25 bg-dk-surface p-6 dk-coral-glow-soft">
                <h3 className="text-lg font-bold text-dk-text">
                  {content.vehicle.specsHeading}
                </h3>
                <dl className="mt-4 divide-y divide-dk-border text-sm">
                  {content.vehicle.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col gap-0.5 py-3 first:pt-1 last:pb-1"
                    >
                      <dt className="text-xs font-medium text-dk-muted">
                        {spec.label}
                      </dt>
                      <dd className="font-semibold text-dk-text tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-dk-muted leading-relaxed border-t border-dk-border pt-3">
                  {content.vehicle.specsNote}
                </p>
              </div>

              <div className="rounded-2xl border border-dk-coral/25 bg-dk-surface p-6 dk-coral-glow-soft">
                <h3 className="text-base font-bold text-dk-text">
                  {content.vehicle.featuresHeading}
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-dk-text/90">
                  {content.vehicle.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-dk-coral-text mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
