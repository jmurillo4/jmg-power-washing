// Shared business info and site content. Used by the marketing components,
// the estimate form, the quote-request validation, and the chat assistant's
// system prompt -- update it here and everything stays in sync.

export const BUSINESS_NAME = "JMG Power Washing Services";

export const PHONE_DISPLAY = "(540) 710-3607";
export const PHONE_HREF = "tel:+15407103607";

// Shown by the estimate form and chat when /api/quote-request returns 429.
export const RATE_LIMITED_MESSAGE = `Too many requests, please call us at ${PHONE_DISPLAY}.`;

export const EMAIL = "jmgpowerwashingservices@gmail.com";

export const SERVICES = [
  {
    title: "House & Siding Washing",
    copy:
      "Vinyl, brick, stucco, and wood siding lose their shine to mildew and pollen year over year. A soft wash lifts it all off without stripping paint or forcing water behind your siding.",
  },
  {
    title: "Driveway & Concrete",
    copy:
      "Oil stains, tire marks, and ground-in dirt come off concrete, asphalt, and pavers with the right pressure and the right chemical — restored to an even, bright finish.",
  },
  {
    title: "Decks, Patios & Fences",
    copy:
      "Wood, composite, stone, and vinyl all need a different touch. We clean each surface at the pressure it can actually handle, so nothing gets damaged in the process.",
  },
  {
    title: "Roof & Gutter Washing",
    copy:
      "Those black streaks are algae, not dirt, and pressure alone won't fix them. A low-pressure soft wash clears roofs and gutters safely, without voiding your shingle warranty.",
  },
  {
    title: "Commercial Properties",
    copy:
      "Storefronts, sidewalks, and parking areas make the first impression for your business. We work around your hours to keep the property looking sharp for customers.",
  },
] as const;

export type ServiceTitle = (typeof SERVICES)[number]["title"];

// The values a quote request's `service` field may take.
export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "Not Sure / Multiple",
] as const;

export const SERVICE_AREAS = [
  "Front Royal",
  "Winchester",
  "Strasburg",
  "Warren County",
  "Shenandoah County",
];

export const FAQS = [
  {
    q: "What surfaces can JMG clean?",
    a: "Driveways, sidewalks, patios, decks, fences, siding, roofs, and gutters. Our equipment adjusts to safely handle concrete, wood, composite, vinyl, brick, and stucco.",
  },
  {
    q: "Do you offer a satisfaction guarantee?",
    a: "Yes. If you're not happy with the result, tell us and we'll come back to make it right at no extra charge.",
  },
  {
    q: "How long does a typical job take?",
    a: "Most residential jobs take between 1 and 4 hours depending on the size and number of surfaces. We'll give you a time estimate along with your price quote.",
  },
  {
    q: "Do I need to be home during the service?",
    a: "Not necessarily. As long as we have access to the areas being cleaned and an outdoor water spigot, we can complete the work while you're away.",
  },
  {
    q: "Are your cleaning solutions safe for plants and pets?",
    a: "Yes, we use eco-friendly detergents that are safe for lawns, landscaping, pets, and kids once dry.",
  },
  {
    q: "How do I get a free estimate?",
    a: "Fill out the request form below or give us a call. Tell us what you'd like cleaned and roughly how big it is, and we'll get back to you with a straightforward price.",
  },
];
