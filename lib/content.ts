export type Feature = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  gym: string;
  quote: string;
};

export const features: Feature[] = [
  {
    title: "One member base, every club",
    description:
      "Members check in at any of your locations with a single profile. Access rules, freezes, and class passes sync across clubs in real time — no duplicate accounts, no front-desk guesswork.",
  },
  {
    title: "Scheduling that fills classes",
    description:
      "Per-location class calendars with trainer availability, capacity limits, waitlists, and no-show tracking built in. Publish once and members book from any club's schedule.",
  },
  {
    title: "Billing on autopilot",
    description:
      "Recurring dues, proration, and failed-payment recovery run without spreadsheets. Revenue rolls up per location and across the whole chain, ready for month-end in one click.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Marta Kowalski",
    gym: "Iron Works Athletics · 12 locations",
    quote:
      "We moved all 12 clubs onto GymStack over a single weekend. Front-desk check-in time dropped by half within the first month.",
  },
  {
    name: "Devon Price",
    gym: "Summit Strength Co. · 2 locations",
    quote:
      "Failed-payment recovery alone paid for the subscription. Our billing write-offs are down 70% across both locations.",
  },
  {
    name: "Lena Ruiz",
    gym: "Pulse Cycling Studios · 6 locations",
    quote:
      "The volume discount made opening our sixth studio an easy call — our per-location cost actually went down as we grew.",
  },
];
