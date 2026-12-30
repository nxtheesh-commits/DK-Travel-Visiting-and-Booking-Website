import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from 'lucide-react';
import { BRAND_ASSETS } from '../data/gallery';
import type { SiteContent } from '../data/content';
import { BUSINESS_CONTACT, buildWhatsAppUrl } from '../utils/booking';
import type { ThemeMode } from '../App';

interface ProcessContactFooterProps {
  theme: ThemeMode;
  content: SiteContent;
}

const ARANI_MAP_EMBED_URL =
  'https://maps.google.com/maps?q=M77F%2B5X8,+Saidapet,+Arani,+Tamil+Nadu+632301&t=&z=16&ie=UTF8&iwloc=&output=embed';
const ARANI_MAP_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=M77F%2B5X8%2C+Saidapet%2C+Arani%2C+Tamil+Nadu+632301';

export function ProcessContactFooter({ theme, content }: ProcessContactFooterProps) {
  const whatsappUrl = buildWhatsAppUrl();

  const quickLinks = [
    { href: '#home', label: content.nav.home },
    { href: '#about', label: content.nav.about },
    { href: '#vehicle', label: content.nav.vehicle },
    { href: '#services', label: content.nav.services },
    { href: '#pricing', label: content.nav.pricing },
    { href: '#gallery', label: content.nav.gallery },
    { href: '#contact', label: content.nav.contact },
  ];

  return (
    <>
      <section className="bg-dk-bg-alt py-16 sm:py-20 lg:py-24 border-b border-dk-border">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
              {content.process.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
              {content.process.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
              {content.process.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {content.process.steps.map((step) => (
              <div
                key={step.number}
                className="relative border-t-2 border-dk-coral/35 pt-6 transition-colors hover:border-dk-coral"
              >
                <span className="text-3xl font-bold text-dk-coral-text tabular-nums dk-coral-text-glow-subtle">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-dk-text">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-dk-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative bg-dk-bg py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[-6%] h-[380px] w-[380px] rounded-full bg-dk-coral/12 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2.5 dk-coral-text-glow-subtle">
              {content.contact.kicker}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
              {content.contact.heading}
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-dk-muted leading-relaxed">
              {content.contact.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl border border-dk-coral/25 bg-dk-surface p-6 sm:p-8 flex flex-col justify-between gap-8 dk-coral-glow-soft">
              <div>
                <h3 className="text-2xl font-bold text-dk-text dk-coral-text-glow-subtle">
                  {content.contact.businessName}
                </h3>
                <p className="mt-1 text-sm font-medium text-dk-coral-text">
                  {content.brand.tagline}
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                    <div>
                      <dt className="text-xs font-medium text-dk-muted">
                        {content.contact.managerLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-dk-text">
                        {BUSINESS_CONTACT.manager}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                    <div>
                      <dt className="text-xs font-medium text-dk-muted">
                        {content.contact.locationLabel}
                      </dt>
                      <dd className="mt-0.5 font-semibold text-dk-text">
                        {content.brand.locationFull}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                    <div>
                      <dt className="text-xs font-medium text-dk-muted">
                        {content.contact.phoneLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.phoneHref}
                          className="font-semibold text-dk-text hover:text-dk-coral-text transition-colors tabular-nums"
                        >
                          {BUSINESS_CONTACT.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 shrink-0 text-dk-coral-text mt-0.5" />
                    <div>
                      <dt className="text-xs font-medium text-dk-muted">
                        {content.contact.emailLabel}
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={BUSINESS_CONTACT.emailHref}
                          className="font-semibold text-dk-text hover:text-dk-coral-text transition-colors break-all"
                        >
                          {BUSINESS_CONTACT.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-3 border-t border-dk-border pt-6">
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-dk-coral px-5 py-3 text-sm font-bold text-dk-on-coral transition-all hover:bg-dk-coral-hover dk-coral-btn-glow"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{content.contact.callCta}</span>
                  <span className="tabular-nums">· {BUSINESS_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dk-coral/45 bg-dk-bg-alt px-5 py-3 text-sm font-semibold text-dk-text transition-all hover:bg-dk-coral/15 hover:border-dk-coral"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-dk-coral-text" />
                  {content.contact.whatsappCta}
                </a>
                <a
                  href={BUSINESS_CONTACT.emailHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-dk-border-strong bg-dk-input/70 px-5 py-3 text-sm font-semibold text-dk-text transition-colors hover:border-dk-coral/55"
                >
                  <Mail className="h-4 w-4 shrink-0 text-dk-coral-text" />
                  {content.contact.emailCta}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl border border-dk-coral/30 bg-dk-surface dk-coral-glow-soft">
              <div className="flex items-center justify-between gap-4 border-b border-dk-border px-5 py-3.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-dk-text">
                  <MapPin className="h-4 w-4 text-dk-coral-text shrink-0" />
                  <span>{content.contact.mapLabel}</span>
                </div>
                <a
                  href={ARANI_MAP_EXTERNAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-dk-coral-text hover:underline whitespace-nowrap shrink-0"
                >
                  {content.contact.mapOpenLink}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] bg-dk-bg-alt">
                <iframe
                  title="DK Travels location map — M77F+5X8, Saidapet, Arani, Tamil Nadu 632301"
                  src={ARANI_MAP_EMBED_URL}
                  className="h-full w-full border-0 min-h-[340px] sm:min-h-[400px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dk-bg-alt text-dk-text pt-14 pb-10 border-t border-dk-coral/20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-dk-border">
            <div className="lg:col-span-4">
              <a href="#home" className="inline-block">
                <img
                  src={
                    theme === 'dark'
                      ? BRAND_ASSETS.logoBannerDark
                      : BRAND_ASSETS.logoBannerTransparent
                  }
                  alt="DK Travels"
                  referrerPolicy="no-referrer"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </a>
              <p className="mt-4 text-sm text-dk-muted leading-relaxed max-w-sm">
                {content.footer.description}
              </p>
              <p className="mt-3 text-xs font-semibold text-dk-coral-text">
                {content.brand.tagline}
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-dk-text mb-4">
                {content.footer.quickLinksTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-dk-muted">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-dk-coral-text"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold text-dk-text mb-4">
                {content.footer.servicesTitle}
              </h3>
              <ul className="space-y-2.5 text-sm text-dk-muted">
                {content.services.items.map((service) => (
                  <li key={service.id}>
                    <a
                      href="#services"
                      className="transition-colors hover:text-dk-coral-text"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-sm font-bold text-dk-text mb-4">
                {content.footer.contactTitle}
              </h3>
              <div className="space-y-2.5 text-sm text-dk-muted">
                <p className="font-semibold text-dk-text">
                  {BUSINESS_CONTACT.manager}
                </p>
                <p>{content.brand.locationFull}</p>
                <p>
                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    className="transition-colors hover:text-dk-coral-text tabular-nums"
                  >
                    {BUSINESS_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={BUSINESS_CONTACT.emailHref}
                    className="transition-colors hover:text-dk-coral-text break-all"
                  >
                    {BUSINESS_CONTACT.email}
                  </a>
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-lg border border-dk-coral/45 bg-dk-surface px-4 py-2 text-xs font-semibold text-dk-text transition-all hover:bg-dk-coral hover:text-dk-on-coral"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  {content.footer.whatsappLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-dk-muted/85">
            <p>{content.footer.copyright}</p>
            <p>{content.brand.locationShort}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
