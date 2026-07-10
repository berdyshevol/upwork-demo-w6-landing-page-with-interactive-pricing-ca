export type PricingTier = {
  minLocations: number;
  maxLocations: number;
  pricePerLocation: number; // base monthly rate per location before discount
  discountPercent: number; // volume discount at this tier
};

export type MemberBand = {
  id: string;
  label: string;
  addOnPerLocation: number; // added to the base rate per location
};

export const pricingTiers: PricingTier[] = [
  { minLocations: 1, maxLocations: 4, pricePerLocation: 99, discountPercent: 0 },
  { minLocations: 5, maxLocations: 14, pricePerLocation: 99, discountPercent: 10 },
  { minLocations: 15, maxLocations: 29, pricePerLocation: 99, discountPercent: 18 },
  { minLocations: 30, maxLocations: 50, pricePerLocation: 99, discountPercent: 25 },
];

export const memberBands: MemberBand[] = [
  { id: "under-100", label: "Under 100 members", addOnPerLocation: 0 },
  { id: "100-300", label: "100–300 members", addOnPerLocation: 30 },
  { id: "300-plus", label: "300+ members", addOnPerLocation: 70 },
];

export const MIN_LOCATIONS = 1;
export const MAX_LOCATIONS = 50;
export const FREE_MONTHS_ON_ANNUAL = 2;

export type Quote = {
  locations: number;
  perLocation: number; // base + member-band add-on, before volume discount
  grossMonthly: number; // before volume discount
  discountPercent: number;
  netMonthly: number; // after volume discount
  annualTotal: number; // 12 months minus 2 free = 10 × netMonthly
  annualEffectiveMonthly: number; // annualTotal spread over 12 months
};

export function tierForLocations(locations: number): PricingTier {
  return (
    pricingTiers.find(
      (t) => locations >= t.minLocations && locations <= t.maxLocations
    ) ?? pricingTiers[pricingTiers.length - 1]
  );
}

export function calculateQuote(locations: number, band: MemberBand): Quote {
  const tier = tierForLocations(locations);
  const perLocation = tier.pricePerLocation + band.addOnPerLocation;
  const grossMonthly = locations * perLocation;
  // Integer math first so half-dollar results stay exact before rounding.
  const netMonthly = (grossMonthly * (100 - tier.discountPercent)) / 100;
  const annualTotal = netMonthly * (12 - FREE_MONTHS_ON_ANNUAL);
  return {
    locations,
    perLocation,
    grossMonthly,
    discountPercent: tier.discountPercent,
    netMonthly,
    annualTotal,
    annualEffectiveMonthly: annualTotal / 12,
  };
}

export function formatUSD(amount: number): string {
  return "$" + Math.round(amount).toLocaleString("en-US");
}
