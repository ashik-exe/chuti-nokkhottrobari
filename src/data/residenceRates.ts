/**
 * Reference tariffs taken from the resort's published listings.
 * Every number here is flagged as a historic reference in the UI — the
 * reservations desk confirms the live seasonal rate.
 */
export type ResidenceRate = {
  price: string;
  priceBn: string;
  unit: string;
  unitBn: string;
  approx?: boolean;
};

export const residenceRates: Record<string, ResidenceRate> = {
  'deluxe-cottage': {
    price: '৳8,999',
    priceBn: '৳৮,৯৯৯',
    unit: 'couple / night',
    unitBn: 'দম্পতি / রাত',
    approx: true,
  },
  'premium-suite': {
    price: 'On request',
    priceBn: 'অনুরোধে',
    unit: 'family suite',
    unitBn: 'ফ্যামিলি স্যুট',
  },
  'family-suite': {
    price: 'On request',
    priceBn: 'অনুরোধে',
    unit: 'family suite',
    unitBn: 'ফ্যামিলি স্যুট',
  },
  'couple-regular-hotel': {
    price: '৳6,999',
    priceBn: '৳৬,৯৯৯',
    unit: 'couple / night',
    unitBn: 'দম্পতি / রাত',
    approx: true,
  },
  'deluxe-couple-hotel': {
    price: 'On request',
    priceBn: 'অনুরোধে',
    unit: '80 sqm suite',
    unitBn: '৮০ বর্গমিটার স্যুট',
  },
  'twin-regular-hotel': {
    price: 'On request',
    priceBn: 'অনুরোধে',
    unit: 'twin room',
    unitBn: 'টুইন রুম',
  },
  'family-bungalow-residence': {
    price: 'On request',
    priceBn: 'অনুরোধে',
    unit: 'whole bungalow',
    unitBn: 'সম্পূর্ণ বাংলো',
  },
  'conference-hall-events': {
    price: '৳30,000',
    priceBn: '৳৩০,০০০',
    unit: 'per shift, hall only',
    unitBn: 'প্রতি শিফট, শুধু হল',
    approx: true,
  },
};
