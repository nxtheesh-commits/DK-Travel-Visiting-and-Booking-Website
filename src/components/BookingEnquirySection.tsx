import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  PencilLine,
  Phone,
  Send,
} from 'lucide-react';
import type { SiteContent } from '../data/content';
import {
  BUSINESS_CONTACT,
  INITIAL_BOOKING_FORM,
  buildEnquiryMailtoUrl,
  buildWhatsAppUrl,
  clampPassengers,
  formatEnquiryWhatsAppMessage,
  formatTripTypeLabel,
  normalizeIndianMobile,
  validateBookingEnquiry,
  type BookingEnquiryForm,
  type BookingValidationErrors,
  type Language,
  type TripType,
} from '../utils/booking';

interface BookingEnquirySectionProps {
  lang: Language;
  content: SiteContent;
}

export function BookingEnquirySection({
  lang,
  content,
}: BookingEnquirySectionProps) {
  const [form, setForm] = useState<BookingEnquiryForm>(INITIAL_BOOKING_FORM);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedForm, setSubmittedForm] = useState<BookingEnquiryForm | null>(
    null
  );

  const today = new Date().toISOString().split('T')[0];

  const updateField = <K extends keyof BookingEnquiryForm>(
    key: K,
    value: BookingEnquiryForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof BookingValidationErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof BookingValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateBookingEnquiry(form, lang);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmittedForm({
      ...form,
      customerName: form.customerName.trim(),
      mobileNumber: normalizeIndianMobile(form.mobileNumber),
      pickupLocation: form.pickupLocation.trim(),
      destination: form.destination.trim(),
      passengers: clampPassengers(form.passengers),
      additionalRequirements: form.additionalRequirements.trim(),
    });
  };

  const inputBaseClass = (hasError?: boolean) =>
    `w-full rounded-lg border bg-dk-input px-3.5 py-2.5 text-sm text-dk-text placeholder:text-dk-muted/65 transition-colors duration-150 focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-dk-coral focus:border-dk-coral focus:ring-dk-coral/30'
        : 'border-dk-border-strong focus:border-dk-coral focus:ring-dk-coral/25'
    }`;

  return (
    <section
      id="booking"
      className="relative bg-dk-bg-alt py-14 sm:py-16 lg:py-20 border-b border-dk-border overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[380px] w-[820px] rounded-full bg-dk-coral/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-dk-coral/25 bg-dk-surface p-6 sm:p-8 lg:p-10 dk-coral-glow-soft">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-dk-border pb-6">
            <div>
              <p className="text-xs font-semibold text-dk-coral-text tracking-wide mb-2 dk-coral-text-glow-subtle">
                {content.booking.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-dk-text tracking-tight dk-coral-text-glow-subtle">
                {content.booking.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-dk-muted max-w-2xl leading-relaxed">
                {content.booking.subheading}
              </p>
            </div>
            <div className="text-xs sm:text-[13px] font-semibold text-dk-coral-text whitespace-nowrap shrink-0 tabular-nums">
              <span>{BUSINESS_CONTACT.phoneDisplay}</span>
            </div>
          </div>

          {submittedForm ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 dk-section-reveal"
            >
              <div className="flex items-start gap-3.5 rounded-xl border border-dk-coral/45 bg-dk-coral/12 p-5">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-dk-coral-text mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-dk-text">
                    {content.booking.submitted.heading}
                  </h3>
                  <p className="mt-1 text-sm text-dk-text/85 leading-relaxed">
                    {content.booking.submitted.message}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 border-y border-dk-border py-6 text-sm">
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.name}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text">
                    {submittedForm.customerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.mobile}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text tabular-nums">
                    +91 {submittedForm.mobileNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.route}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text">
                    {submittedForm.pickupLocation} → {submittedForm.destination}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.dates}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text tabular-nums">
                    {submittedForm.departureDate}
                    {submittedForm.returnDate ? ` → ${submittedForm.returnDate}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.tripType}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text">
                    {formatTripTypeLabel(submittedForm.tripType, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-dk-muted">
                    {content.booking.submitted.summaryLabels.passengers}
                  </dt>
                  <dd className="mt-1 font-semibold text-dk-text tabular-nums">
                    {submittedForm.passengers}
                  </dd>
                </div>
                {submittedForm.additionalRequirements && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="text-xs font-medium text-dk-muted">
                      {content.booking.submitted.summaryLabels.notes}
                    </dt>
                    <dd className="mt-1 font-medium text-dk-text/90">
                      {submittedForm.additionalRequirements}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    formatEnquiryWhatsAppMessage(submittedForm, lang)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-dk-coral px-5 py-3 text-sm font-bold text-dk-on-coral transition-all hover:bg-dk-coral-hover dk-coral-btn-glow"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  {content.booking.submitted.whatsappCta}
                </a>
                <a
                  href={buildEnquiryMailtoUrl(submittedForm, lang)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-dk-border-strong bg-dk-bg-alt px-5 py-3 text-sm font-semibold text-dk-text transition-colors hover:border-dk-coral/60"
                >
                  <Mail className="h-4 w-4 shrink-0 text-dk-coral-text" />
                  {content.booking.submitted.emailCta}
                </a>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-dk-border-strong bg-dk-bg-alt px-5 py-3 text-sm font-semibold text-dk-text transition-colors hover:border-dk-coral/60 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-dk-coral-text" />
                  {content.booking.submitted.callCta}
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedForm(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-dk-muted transition-colors hover:text-dk-text cursor-pointer"
                >
                  <PencilLine className="h-4 w-4 shrink-0" />
                  {content.booking.submitted.editCta}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-7">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.customerName}
                    <span className="text-dk-coral-text ml-0.5">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => updateField('customerName', e.target.value)}
                    placeholder={content.booking.fields.customerNamePlaceholder}
                    aria-invalid={Boolean(errors.customerName)}
                    aria-describedby={
                      errors.customerName ? 'booking-name-error' : undefined
                    }
                    className={inputBaseClass(Boolean(errors.customerName))}
                  />
                  {errors.customerName && (
                    <p
                      id="booking-name-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.mobileNumber}
                    <span className="text-dk-coral-text ml-0.5">*</span>
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    required
                    inputMode="tel"
                    value={form.mobileNumber}
                    onChange={(e) => updateField('mobileNumber', e.target.value)}
                    placeholder={content.booking.fields.mobileNumberPlaceholder}
                    aria-invalid={Boolean(errors.mobileNumber)}
                    aria-describedby={
                      errors.mobileNumber ? 'booking-mobile-error' : undefined
                    }
                    className={`${inputBaseClass(Boolean(errors.mobileNumber))} tabular-nums`}
                  />
                  {errors.mobileNumber && (
                    <p
                      id="booking-mobile-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-trip-type"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.tripType}
                  </label>
                  <select
                    id="booking-trip-type"
                    value={form.tripType}
                    onChange={(e) =>
                      updateField('tripType', e.target.value as TripType)
                    }
                    className={inputBaseClass(false)}
                  >
                    <option value="one-way">
                      {content.booking.tripTypes['one-way']}
                    </option>
                    <option value="round-trip">
                      {content.booking.tripTypes['round-trip']}
                    </option>
                    <option value="multiple-destinations">
                      {content.booking.tripTypes['multiple-destinations']}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-pickup"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.pickupLocation}
                    <span className="text-dk-coral-text ml-0.5">*</span>
                  </label>
                  <input
                    id="booking-pickup"
                    type="text"
                    required
                    value={form.pickupLocation}
                    onChange={(e) =>
                      updateField('pickupLocation', e.target.value)
                    }
                    placeholder={content.booking.fields.pickupLocationPlaceholder}
                    aria-invalid={Boolean(errors.pickupLocation)}
                    aria-describedby={
                      errors.pickupLocation ? 'booking-pickup-error' : undefined
                    }
                    className={inputBaseClass(Boolean(errors.pickupLocation))}
                  />
                  {errors.pickupLocation && (
                    <p
                      id="booking-pickup-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.pickupLocation}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-destination"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.destination}
                    <span className="text-dk-coral-text ml-0.5">*</span>
                  </label>
                  <input
                    id="booking-destination"
                    type="text"
                    required
                    value={form.destination}
                    onChange={(e) => updateField('destination', e.target.value)}
                    placeholder={content.booking.fields.destinationPlaceholder}
                    aria-invalid={Boolean(errors.destination)}
                    aria-describedby={
                      errors.destination ? 'booking-destination-error' : undefined
                    }
                    className={inputBaseClass(Boolean(errors.destination))}
                  />
                  {errors.destination && (
                    <p
                      id="booking-destination-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.destination}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-passengers"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.passengers}
                  </label>
                  <select
                    id="booking-passengers"
                    value={form.passengers}
                    onChange={(e) =>
                      updateField('passengers', Number(e.target.value))
                    }
                    className={`${inputBaseClass(Boolean(errors.passengers))} tabular-nums`}
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map(
                      (count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      )
                    )}
                  </select>
                  {errors.passengers && (
                    <p className="mt-1.5 text-xs font-medium text-dk-error">
                      {errors.passengers}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-departure"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.departureDate}
                    <span className="text-dk-coral-text ml-0.5">*</span>
                  </label>
                  <input
                    id="booking-departure"
                    type="date"
                    required
                    min={today}
                    value={form.departureDate}
                    onChange={(e) =>
                      updateField('departureDate', e.target.value)
                    }
                    aria-invalid={Boolean(errors.departureDate)}
                    aria-describedby={
                      errors.departureDate
                        ? 'booking-departure-error'
                        : undefined
                    }
                    className={`${inputBaseClass(Boolean(errors.departureDate))} tabular-nums`}
                  />
                  {errors.departureDate && (
                    <p
                      id="booking-departure-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.departureDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-return"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.returnDate}
                    {form.tripType === 'round-trip' && (
                      <span className="text-dk-coral-text ml-0.5">*</span>
                    )}
                  </label>
                  <input
                    id="booking-return"
                    type="date"
                    min={form.departureDate || today}
                    value={form.returnDate}
                    onChange={(e) => updateField('returnDate', e.target.value)}
                    disabled={form.tripType === 'one-way'}
                    aria-invalid={Boolean(errors.returnDate)}
                    aria-describedby={
                      errors.returnDate ? 'booking-return-error' : undefined
                    }
                    className={`${inputBaseClass(Boolean(errors.returnDate))} tabular-nums disabled:opacity-45 disabled:cursor-not-allowed`}
                  />
                  {errors.returnDate && (
                    <p
                      id="booking-return-error"
                      className="mt-1.5 text-xs font-medium text-dk-error"
                    >
                      {errors.returnDate}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs sm:text-[13px] font-semibold text-dk-text mb-1.5"
                  >
                    {content.booking.fields.additionalRequirements}
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={form.additionalRequirements}
                    onChange={(e) =>
                      updateField('additionalRequirements', e.target.value)
                    }
                    placeholder={
                      content.booking.fields.additionalRequirementsPlaceholder
                    }
                    className={inputBaseClass(false)}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-dk-border pt-6">
                <p className="text-xs sm:text-[13px] text-dk-muted max-w-2xl leading-relaxed">
                  {content.booking.disclaimer}
                </p>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-dk-coral px-7 py-3.5 text-sm font-bold text-dk-on-coral transition-all duration-150 hover:bg-dk-coral-hover dk-coral-btn-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dk-coral cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  {content.booking.submitCta}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
