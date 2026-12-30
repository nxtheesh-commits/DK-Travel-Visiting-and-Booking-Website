import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  clampPassengers,
  formatEnquiryWhatsAppMessage,
  isValidIndianMobile,
  normalizeIndianMobile,
  validateBookingEnquiry,
  type BookingEnquiryForm,
} from './booking';

const validRoundTrip: BookingEnquiryForm = {
  customerName: 'Karthik Rajan',
  mobileNumber: '+91 94864-36350',
  pickupLocation: 'Arani',
  destination: 'Tirupati',
  departureDate: '2027-01-15',
  returnDate: '2027-01-16',
  passengers: 10,
  tripType: 'round-trip',
  additionalRequirements: 'Early morning pickup at 5 AM',
};

test('normalizeIndianMobile strips +91, 0 prefix, spaces, and punctuation', () => {
  assert.equal(normalizeIndianMobile('+91 94864-36350'), '9486436350');
  assert.equal(normalizeIndianMobile('09486436350'), '9486436350');
  assert.equal(normalizeIndianMobile('94864 36350'), '9486436350');
});

test('isValidIndianMobile enforces 10-digit numbers starting with 6-9', () => {
  assert.equal(isValidIndianMobile('9486436350'), true);
  assert.equal(isValidIndianMobile('+91 98420 68275'), true);
  assert.equal(isValidIndianMobile('1234567890'), false);
  assert.equal(isValidIndianMobile('94864'), false);
  assert.equal(isValidIndianMobile(''), false);
});

test('clampPassengers restricts count to 1..12 range', () => {
  assert.equal(clampPassengers(0), 1);
  assert.equal(clampPassengers(-3), 1);
  assert.equal(clampPassengers(8), 8);
  assert.equal(clampPassengers(15), 12);
  assert.equal(clampPassengers(Number.NaN), 1);
});

test('validateBookingEnquiry accepts a valid round trip enquiry', () => {
  const errors = validateBookingEnquiry(validRoundTrip, 'en');
  assert.deepEqual(errors, {});
});

test('validateBookingEnquiry flags empty fields, bad phone, and reversed dates', () => {
  const invalid: BookingEnquiryForm = {
    customerName: ' ',
    mobileNumber: '555-123',
    pickupLocation: '',
    destination: 'A',
    departureDate: '2027-02-10',
    returnDate: '2027-02-08',
    passengers: 14,
    tripType: 'round-trip',
    additionalRequirements: '',
  };
  const errors = validateBookingEnquiry(invalid, 'en');
  assert.ok(errors.customerName);
  assert.ok(errors.mobileNumber);
  assert.ok(errors.pickupLocation);
  assert.ok(errors.destination);
  assert.ok(errors.returnDate);
  assert.ok(errors.passengers);
});

test('validateBookingEnquiry allows one-way trip without return date and returns Tamil errors', () => {
  const oneWay: BookingEnquiryForm = {
    ...validRoundTrip,
    tripType: 'one-way',
    returnDate: '',
  };
  assert.deepEqual(validateBookingEnquiry(oneWay, 'en'), {});

  const taErrors = validateBookingEnquiry({ ...oneWay, destination: '' }, 'ta');
  assert.ok(taErrors.destination?.includes('சேரும் இடத்தை'));
});

test('buildWhatsAppUrl encodes default and custom messages cleanly', () => {
  const defaultUrl = buildWhatsAppUrl();
  assert.ok(defaultUrl.startsWith('https://wa.me/919486436350?text='));
  assert.ok(decodeURIComponent(defaultUrl).includes('Hello DK Travels!'));

  const message = formatEnquiryWhatsAppMessage(validRoundTrip, 'en');
  const customUrl = buildWhatsAppUrl(message);
  assert.ok(decodeURIComponent(customUrl).includes('Karthik Rajan'));
  assert.ok(decodeURIComponent(customUrl).includes('Tirupati'));
  assert.ok(decodeURIComponent(customUrl).includes('Passengers: 10'));
});
