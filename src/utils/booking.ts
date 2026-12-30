export type Language = 'en' | 'ta';

export type TripType = 'one-way' | 'round-trip' | 'multiple-destinations';

export interface BookingEnquiryForm {
  customerName: string;
  mobileNumber: string;
  pickupLocation: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  passengers: number;
  tripType: TripType;
  additionalRequirements: string;
}

export type BookingFieldErrorKey =
  | 'customerName'
  | 'mobileNumber'
  | 'pickupLocation'
  | 'destination'
  | 'departureDate'
  | 'returnDate'
  | 'passengers';

export type BookingValidationErrors = Partial<Record<BookingFieldErrorKey, string>>;

export const BUSINESS_CONTACT = {
  phoneDisplay: '+91 9486436350',
  phoneHref: 'tel:+919486436350',
  whatsappNumber: '919486436350',
  email: 'rajkumarsaidai1973@gmail.com',
  emailHref: 'mailto:rajkumarsaidai1973@gmail.com',
  manager: 'Rajkumar S.',
  defaultWhatsappMessage:
    'Hello DK Travels! I would like to enquire about booking your Force Traveller. Please share the availability and pricing details.',
} as const;

export const INITIAL_BOOKING_FORM: BookingEnquiryForm = {
  customerName: '',
  mobileNumber: '',
  pickupLocation: 'Arani',
  destination: '',
  departureDate: '',
  returnDate: '',
  passengers: 8,
  tripType: 'round-trip',
  additionalRequirements: '',
};

/**
 * Normalizes an Indian mobile number input by stripping whitespace, dashes,
 * parentheses, and an optional leading +91 or 0 prefix.
 */
export function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Returns true if the input represents a plausible 10-digit Indian mobile number.
 */
export function isValidIndianMobile(input: string): boolean {
  const normalized = normalizeIndianMobile(input);
  return /^[6-9]\d{9}$/.test(normalized);
}

/**
 * Clamps passenger count strictly within the Force Traveller 12-passenger range.
 */
export function clampPassengers(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(12, Math.max(1, Math.round(value)));
}

/**
 * Validates all enquiry fields without inventing defaults or auto-confirming bookings.
 */
export function validateBookingEnquiry(
  form: BookingEnquiryForm,
  lang: Language
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};
  const isTa = lang === 'ta';

  if (form.customerName.trim().length < 2) {
    errors.customerName = isTa
      ? 'உங்கள் முழுப் பெயரை உள்ளிடவும்.'
      : 'Please enter your full name.';
  }

  if (!isValidIndianMobile(form.mobileNumber)) {
    errors.mobileNumber = isTa
      ? 'சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.'
      : 'Please enter a valid 10-digit mobile number.';
  }

  if (form.pickupLocation.trim().length < 2) {
    errors.pickupLocation = isTa
      ? 'புறப்படும் இடத்தை உள்ளிடவும்.'
      : 'Please enter a pickup location.';
  }

  if (form.destination.trim().length < 2) {
    errors.destination = isTa
      ? 'சேரும் இடத்தை உள்ளிடவும்.'
      : 'Please enter your destination.';
  }

  if (!form.departureDate) {
    errors.departureDate = isTa
      ? 'புறப்படும் தேதியைத் தேர்ந்தெடுக்கவும்.'
      : 'Please select a departure date.';
  }

  if (form.tripType !== 'one-way' && form.returnDate) {
    if (form.departureDate && form.returnDate < form.departureDate) {
      errors.returnDate = isTa
        ? 'திரும்பும் தேதி புறப்படும் தேதிக்குப் பிறகு இருக்க வேண்டும்.'
        : 'Return date cannot be earlier than departure date.';
    }
  } else if (form.tripType === 'round-trip' && !form.returnDate) {
    errors.returnDate = isTa
      ? 'இருவழிப் பயணத்திற்கு திரும்பும் தேதியைத் தேர்ந்தெடுக்கவும்.'
      : 'Please select a return date for a round trip.';
  }

  if (
    !Number.isFinite(form.passengers) ||
    form.passengers < 1 ||
    form.passengers > 12
  ) {
    errors.passengers = isTa
      ? 'பயணிகள் எண்ணிக்கை 1 முதல் 12 வரை இருக்க வேண்டும்.'
      : 'Passengers must be between 1 and 12.';
  }

  return errors;
}

export function formatTripTypeLabel(tripType: TripType, lang: Language): string {
  const labels: Record<TripType, { en: string; ta: string }> = {
    'one-way': { en: 'One-Way', ta: 'ஒருவழிப் பயணம்' },
    'round-trip': { en: 'Round Trip', ta: 'இருவழிப் பயணம்' },
    'multiple-destinations': {
      en: 'Multiple Destinations',
      ta: 'பல இடங்கள் பயணம்',
    },
  };
  return labels[tripType][lang];
}

/**
 * Builds a clean WhatsApp enquiry URL either with the default general message
 * or a structured summary of the submitted booking enquiry form.
 */
export function buildWhatsAppUrl(message?: string): string {
  const text = (message ?? BUSINESS_CONTACT.defaultWhatsappMessage).trim();
  return `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function formatEnquiryWhatsAppMessage(
  form: BookingEnquiryForm,
  lang: Language
): string {
  const mobile = normalizeIndianMobile(form.mobileNumber) || form.mobileNumber.trim();
  const tripLabel = formatTripTypeLabel(form.tripType, lang);
  const lines = [
    lang === 'ta'
      ? 'வணக்கம் DK Travels! Force Traveller பயண முன்பதிவு விவரங்களை அறிய விரும்புகிறேன்:'
      : 'Hello DK Travels! I would like to enquire about booking your Force Traveller:',
    '',
    `Name: ${form.customerName.trim()}`,
    `Mobile: +91 ${mobile}`,
    `Pickup: ${form.pickupLocation.trim()}`,
    `Destination: ${form.destination.trim()}`,
    `Trip Type: ${tripLabel}`,
    `Departure Date: ${form.departureDate}`,
  ];

  if (form.returnDate) {
    lines.push(`Return Date: ${form.returnDate}`);
  }

  lines.push(`Passengers: ${clampPassengers(form.passengers)}`);

  if (form.additionalRequirements.trim()) {
    lines.push(`Notes: ${form.additionalRequirements.trim()}`);
  }

  lines.push('', 'Please share availability and pricing details. Thank you.');
  return lines.join('\n');
}

export function buildEnquiryMailtoUrl(form: BookingEnquiryForm, lang: Language): string {
  const subject = `DK Travels Enquiry: ${form.pickupLocation.trim()} to ${form.destination.trim()} (${form.departureDate})`;
  const body = formatEnquiryWhatsAppMessage(form, lang);
  return `mailto:${BUSINESS_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
