function readPublic(name: string) {
  const value = process.env[name]?.trim();
  return value ? value : null;
}

export type HeroFactIcon = "potatoes" | "maida" | "preservatives" | "cookware";

export type SocialLink = {
  label: string;
  href: string;
};

const serviceAreas = ["Hinjewadi", "Wakad", "Baner"] as const;

const techParks = [
  "Rajiv Gandhi Infotech Park",
  "Embassy Tech Zone",
  "Quadron Business Park",
  "Blue Ridge",
] as const;

function joinAreas(areas: readonly string[]) {
  if (areas.length <= 1) return areas[0] ?? "";
  return `${areas.slice(0, -1).join(", ")} and ${areas.at(-1)}`;
}

const serviceAreaLine = joinAreas(serviceAreas);
const serviceAreaShort = "Hinjewadi, Wakad and Baner";
const techParkLine = joinAreas(techParks);

/**
 * Owner-supplied facts. Leave the env var empty until it is real.
 * The site hides each one rather than printing a placeholder.
 */
const fssai = readPublic("NEXT_PUBLIC_FSSAI");
const kitchenLocality = readPublic("NEXT_PUBLIC_KITCHEN_LOCALITY");
const breakfastBy = readPublic("NEXT_PUBLIC_BREAKFAST_BY");
const lunchBy = readPublic("NEXT_PUBLIC_LUNCH_BY");
const dinnerBy = readPublic("NEXT_PUBLIC_DINNER_BY");
const skipCutoff = readPublic("NEXT_PUBLIC_SKIP_CUTOFF");

// Breakfast is parked (see offeredMeals in data/plans.ts). Keep the env var;
// leave it out of the printed window until breakfast is offered again.
const windowBits = [
  lunchBy ? `lunch by ${lunchBy}` : null,
  dinnerBy ? `dinner by ${dinnerBy}` : null,
].filter((bit): bit is string => Boolean(bit));

function joinWindows(bits: string[]) {
  if (bits.length <= 1) return bits[0] ?? "";
  return `${bits.slice(0, -1).join(", ")} and ${bits.at(-1)}`;
}

const handover =
  windowBits.length > 0
    ? `Handed over at your office gate, security desk, or your door, with ${joinWindows(windowBits)}.`
    : "Handed over at your office gate, security desk, or your door. We confirm the lunch and dinner window before you start.";

/**
 * A skip before the cutoff is carried to the end of the plan.
 * That sentence stays hidden until NEXT_PUBLIC_SKIP_CUTOFF is set.
 * Pause and cancellation stay confirmed with the person.
 */
const skipNote = skipCutoff
  ? `Message us on WhatsApp before ${skipCutoff} to skip a meal. That meal is carried to the end of the plan. Pause and cancellation are confirmed with you before the first meal.`
  : "Skip, pause and cancellation are confirmed with you before the first meal.";

export const siteConfig = {
  name: "Native Meals",
  /** Homepage browser tab, Open Graph and Twitter title. Other routes set their own. */
  metaTitle: `Everyday food. Balanced better. ${serviceAreaShort}`,
  tagline: "Everyday food. Balanced better. Hinjewadi, Wakad and Baner, Pune",
  description:
    "Everyday food that is tasty, familiar and healthy. A complete meal, prepared carefully, in Hinjewadi, Wakad and Baner, Pune. Lunch and dinner with calories and macros on each plate, cooked fresh and handed over at your office gate or your door.",
  /**
   * TODO: Set NEXT_PUBLIC_SITE_URL to the real domain before launch.
   * Used for metadata, Open Graph and the sitemap.
   */
  url: readPublic("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000",
  /** Search Console HTML-tag content. Omitted from the page until the env var is set. */
  googleSiteVerification: readPublic("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
  city: "Pune",
  serviceAreas: [...serviceAreas],
  /** Full list, for the service-area section and FAQs. */
  serviceAreaLine,
  /** Short form for headlines, the footer and search descriptions. */
  serviceAreaShort,
  techParks: [...techParks],
  techParkLine,
  /** Full line including the city, for sentences that need both. */
  launchArea: `${serviceAreaLine}, Pune`,
  address:
    "Satyam Shivam Apartment, near NKGSB Bank, Shankar Kalat Nagar, Wakad, Pimpri-Chinchwad, Maharashtra 411057",
  contact: {
    /** TODO: Set NEXT_PUBLIC_PHONE, for example +91 98XXXX XXXX. */
    phone: readPublic("NEXT_PUBLIC_PHONE"),
    /**
     * TODO: Set NEXT_PUBLIC_WHATSAPP_NUMBER with country code, digits only
     * or with a plus, for example 9198XXXXXXX.
     */
    whatsapp: readPublic("NEXT_PUBLIC_WHATSAPP_NUMBER"),
    /** TODO: Set NEXT_PUBLIC_EMAIL. */
    email: readPublic("NEXT_PUBLIC_EMAIL"),
  },
  /** FSSAI licence number. Hidden until NEXT_PUBLIC_FSSAI is set. */
  fssai,
  /** Kitchen neighbourhood. Hidden until NEXT_PUBLIC_KITCHEN_LOCALITY is set. */
  kitchenLocality,
  delivery: {
    breakfastBy,
    lunchBy,
    dinnerBy,
    skipCutoff,
    skipNote,
    handover,
  },
  socials: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/nativemeals.in/",
    },
  ] satisfies SocialLink[],
  messages: {
    general:
      "Hi Native Meals, I want everyday food on a plan. I am looking at a 3-day trial.",
    trial:
      "Hi Native Meals, I want to start with a 3-day trial. My office or locality is ",
    service:
      "Hi Native Meals, can you deliver to my office gate? My locality is ",
    plans: "Hi Native Meals, I want a Monday to Friday lunch plan in Hinjewadi, Wakad or Baner.",
  },
  nav: [
    { href: "/#this-week", label: "This week's menu" },
    { href: "/meal-plans", label: "Meal Plans" },
    { href: "/about", label: "Our Story" },
  ],
  footerNav: [
    { href: "/#this-week", label: "This week's menu" },
    { href: "/meal-plans", label: "Meal Plans" },
    { href: "/about", label: "Our Story" },
    { href: "/faqs", label: "FAQs" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms" },
  ],
  /** Short names of the kitchen rules, shown in the hero. How we make it explains each one. */
  heroFacts: [
    { icon: "potatoes" as const, label: "No potatoes" },
    { icon: "maida" as const, label: "No maida" },
    { icon: "preservatives" as const, label: "No preservatives" },
    { icon: "cookware" as const, label: "No non-stick" },
  ] satisfies { icon: HeroFactIcon; label: string }[],
  /** Confirmed by the kitchen. Add a rule only once it holds for every meal. */
  kitchenRules: [
    {
      title: "No potatoes",
      body: "Not as filler and not on the side. No dish on the menu uses them.",
    },
    {
      title: "No maida",
      body: "Rotis are millet or multigrain flour, never refined flour.",
    },
    {
      title: "No preservatives",
      body: "Nothing is added to make food keep longer. Every meal is cooked fresh in our own kitchen.",
    },
    {
      title: "No non-stick",
      body: "No aluminium. Every pot and pan is steel.",
    },
  ] satisfies { title: string; body: string }[],
  /**
   * Optional founder note for the About page. Leave null until there is a
   * real story to tell. Do not invent one.
   */
  founderNote: null as null | { heading: string; body: string },
  weeklyMenu: {
    /**
     * Shown under the weekly menu. Leave empty until it is true.
     * Example, once confirmed: "Sunday is our kitchen's day off."
     */
    footnote: "",
  },
  /** Shows a sample-week note until the live menu sheet is connected. */
  showSampleNotes: true,
};

export type SiteConfig = typeof siteConfig;
