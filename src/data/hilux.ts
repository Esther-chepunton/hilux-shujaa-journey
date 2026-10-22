/**
 * Hilux grades and figures for the details section.
 *
 * Edit values here. The layout reads this file and does not hard-code specs.
 * Use the string "[VERIFY]" when a figure is not on an official CFAO or Toyota page.
 * Do not guess a number to fill a gap.
 *
 * Reviewed against:
 * - Specs: https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/
 * - Warranty and Hilux Owners Club: https://cfaomobility.co.ke/faqs/
 * - Owners club signup: https://www.hoc.cfaomobility.co.ke/
 * - Test drive: https://cfaomobility.co.ke/book-test-drive/
 * - Enquiries: https://cfaomobility.co.ke/contact-us/
 * Reviewed 20 October 2026.
 */

export const VERIFY = "[VERIFY]";

export const specReviewed = "20 October 2026";

export const sectionDisclaimer =
  "Independent concept by Korava Group. Specifications and offers must be confirmed with CFAO Mobility Kenya.";

export const quoteNote =
  "Opens the CFAO contact page. A Hilux-only quotation form was not published on the CFAO site.";

/**
 * [VERIFY NUMBER]
 * Official CFAO Mobility Kenya WhatsApp line.
 * International format, no "+" — for example 2547XXXXXXXX.
 * The placeholder below is not a working line.
 */
export const whatsappNumber = "254XXXXXXXXX";

export const hiluxLinks = {
  quote: {
    label: "Request a Quote",
    href: "https://cfaomobility.co.ke/contact-us/",
  },
  testDrive: {
    label: "Book a Test Drive",
    href: "https://cfaomobility.co.ke/book-test-drive/",
  },
  official: {
    label: "Explore the Official Hilux",
    href: "https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/",
  },
  ownersClub: "https://www.hoc.cfaomobility.co.ke/",
  specs: "https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/",
  warrantyFaq: "https://cfaomobility.co.ke/faqs/",
} as const;

export type SpecRow = {
  id: string;
  label: string;
  value: string;
  note?: string;
  href?: string;
  caution?: string;
};

export const specGroups = [
  { id: "overview", label: "Overview" },
  { id: "engine", label: "Engine & Performance" },
  { id: "dimensions", label: "Dimensions & Capacity" },
  { id: "safety", label: "Safety" },
  { id: "comfort", label: "Comfort & Features" },
  { id: "accessories", label: "Accessories" },
  { id: "warranty", label: "Warranty & Service" },
] as const;

export type SpecGroupId = (typeof specGroups)[number]["id"];

const specSource = `CFAO Mobility Kenya Hilux page, reviewed ${specReviewed}.`;

export const groupSource: Record<SpecGroupId, string> = {
  overview: specSource,
  engine: specSource,
  dimensions: specSource,
  safety: `${specSource} Safety names are abbreviated as printed on that page.`,
  comfort: specSource,
  accessories: `No accessory list was published on the CFAO Hilux page reviewed ${specReviewed}.`,
  warranty: `Toyota by CFAO warranty and Hilux Owners Club, from the CFAO FAQ reviewed ${specReviewed}.`,
};

/**
 * [VERIFY] mapping from a hero use-case label to a grade id.
 * CFAO does not say which grade fits Agriculture, Construction, Business, or General.
 * null keeps the grade the visitor already has selected.
 * Set a grade id (for example "single-cab") once the fit is confirmed.
 */
export const useCaseVariant: Record<string, string | null> = {
  Agriculture: null,
  Construction: null,
  "Construction & Trade": null,
  Business: null,
  "Business & Distribution": null,
  General: null,
  "General Utility": null,
};

const sizeNote =
  "Three figures as printed. The CFAO page does not say which number is length, width, or height.";

const payloadCaution = "Rated capacity. Never exceed it.";

const unpublishedSize = {
  length: VERIFY,
  width: VERIFY,
  height: VERIFY,
  groundClearance: VERIFY,
  bed: VERIFY,
  payload: VERIFY,
  towing: VERIFY,
  seats: VERIFY,
};

function dimensionRows(input: {
  size: string;
  wheelbase: string;
  tank: string;
  length: string;
  width: string;
  height: string;
  groundClearance: string;
  bed: string;
  payload: string;
  towing: string;
  seats: string;
}): SpecRow[] {
  return [
    { id: "published-size", label: "Size, as published", value: input.size, note: sizeNote },
    { id: "length", label: "Length", value: input.length },
    { id: "width", label: "Width", value: input.width },
    { id: "height", label: "Height", value: input.height },
    { id: "wheelbase", label: "Wheelbase", value: input.wheelbase },
    { id: "ground-clearance", label: "Ground clearance", value: input.groundClearance },
    { id: "bed", label: "Bed", value: input.bed },
    {
      id: "payload",
      label: "Payload",
      value: input.payload,
      ...(input.payload === VERIFY ? {} : { caution: payloadCaution }),
    },
    { id: "towing", label: "Towing capacity", value: input.towing },
    { id: "seats", label: "Seats", value: input.seats },
    { id: "tank", label: "Fuel tank", value: input.tank },
  ];
}

const toyotaWarranty: SpecRow[] = [
  {
    id: "warranty",
    label: "Warranty",
    value: "150,000 km or 5 years, whichever comes first",
    note: "Published for vehicles purchased from Toyota by CFAO. The FAQ does not write this as a Hilux-only policy.",
  },
  {
    id: "free-service",
    label: "Free service",
    value: "25,000 km or one year",
    note: "Published with that warranty. This is the complimentary period, not the ongoing service interval.",
  },
  {
    id: "service-interval",
    label: "Service interval",
    value: VERIFY,
    note: "The CFAO FAQ does not publish the recurring Hilux service interval.",
  },
  {
    id: "owners-club",
    label: "Hilux Owners Club",
    value: "Free for Hilux owners",
    href: hiluxLinks.ownersClub,
    note: "Join online, dial *519*44#, or register at a CFAO branch. The FAQ says benefits are seasonal and must be confirmed with CFAO.",
  },
];

const unpublishedAccessories: SpecRow[] = [
  {
    id: "accessories",
    label: "Published options",
    value: VERIFY,
    note: "The CFAO Hilux page does not list accessories for this grade.",
  },
];

const bestForNote = "The CFAO Hilux page does not match this grade to a kind of work.";

export type HiluxVariant = {
  id: string;
  tab: string;
  name: string;
  cab: string;
  /** Public path to the cutout for this grade. */
  image: string;
  imageAlt: string;
  /** Opaque bounds of the vehicle inside the 669×373 cutout. */
  shot: { x0: number; y0: number; x1: number; y1: number };
  bestFor: SpecRow;
  facts: SpecRow[];
  engine: SpecRow[];
  dimensions: SpecRow[];
  safety: SpecRow[];
  comfort: SpecRow[];
  accessories: SpecRow[];
  warranty: SpecRow[];
};

const seatbelts: SpecRow = {
  id: "seatbelts",
  label: "Seatbelts",
  value: VERIFY,
};

export const hiluxVariants: HiluxVariant[] = [
  {
    id: "hilux-28",
    tab: "2.8L",
    name: "Hilux 2.8L",
    cab: VERIFY,
    image: "/images/_helix_2_8l_9.png",
    imageAlt: "Hilux 2.8L",
    shot: { x0: 135, y0: 63, x1: 565, y1: 324 },
    bestFor: { id: "best-for", label: "Best for", value: VERIFY, note: bestForNote },
    facts: [
      { id: "fact-engine", label: "Engine", value: "2.8L turbo diesel" },
      { id: "fact-power", label: "Power", value: "204 HP" },
      { id: "fact-transmission", label: "Transmission", value: "6-speed automatic" },
      { id: "fact-drivetrain", label: "Drivetrain", value: "4WD" },
    ],
    engine: [
      { id: "engine", label: "Engine", value: "2.8L (2755 cc), 4-cylinder turbo diesel" },
      { id: "power", label: "Power", value: "204 HP @ 3000–3400 rpm" },
      { id: "torque", label: "Torque", value: "500 Nm @ 1600–2800 rpm" },
      { id: "transmission", label: "Transmission", value: "6-speed automatic" },
      { id: "drivetrain", label: "Drivetrain", value: "4WD" },
      { id: "fuel", label: "Fuel type", value: "Diesel" },
      { id: "consumption", label: "Fuel consumption", value: "8.5 L/100 km (11.76 km/L)" },
    ],
    dimensions: dimensionRows({
      size: "5325 × 1815 × 1795 mm",
      wheelbase: "3085 mm",
      tank: "80 L",
      ...unpublishedSize,
    }),
    safety: [
      {
        id: "airbags",
        label: "Airbags",
        value: "Driver and passenger, knee, side curtains",
      },
      { id: "braking", label: "Braking", value: "ABS, EBD" },
      { id: "stability", label: "Stability and traction", value: "VSC, HAC, LSD" },
      seatbelts,
    ],
    comfort: [
      { id: "infotainment", label: "Infotainment", value: "8″ audio with 6 speakers" },
      { id: "aircon", label: "Air conditioning", value: "Auto dual zone" },
      { id: "connectivity", label: "Connectivity", value: VERIFY },
      { id: "seating", label: "Seating", value: "Leather seats, electric driver seat" },
      { id: "storage", label: "Storage", value: "Cool box" },
      {
        id: "also-listed",
        label: "Also listed",
        value: "Power steering, LED daytime running lights, alloy wheels, 225/60R18",
      },
    ],
    accessories: unpublishedAccessories,
    warranty: toyotaWarranty,
  },
  {
    id: "grs-v2",
    tab: "GRS V2",
    name: "GRS Hilux V2",
    cab: VERIFY,
    image: "/images/GRS_Hilux_V2_7.png",
    imageAlt: "GRS Hilux V2",
    shot: { x0: 125, y0: 60, x1: 579, y1: 346 },
    bestFor: { id: "best-for", label: "Best for", value: VERIFY, note: bestForNote },
    facts: [
      { id: "fact-engine", label: "Engine", value: "2.8L turbo diesel" },
      { id: "fact-power", label: "Power", value: "221 HP" },
      { id: "fact-transmission", label: "Transmission", value: "6-speed automatic" },
      { id: "fact-drivetrain", label: "Drivetrain", value: "4WD" },
    ],
    engine: [
      { id: "engine", label: "Engine", value: "2.8L (2755 cc), 4-cylinder turbo diesel" },
      { id: "power", label: "Power", value: "221 HP @ 3000–3400 rpm" },
      { id: "torque", label: "Torque", value: "550 Nm @ 1600–2800 rpm" },
      { id: "transmission", label: "Transmission", value: "6-speed automatic" },
      {
        id: "drivetrain",
        label: "Drivetrain",
        value: "4WD",
        note: "The page includes the Hilux 2.8L features for this grade, and that list names 4WD.",
      },
      { id: "fuel", label: "Fuel type", value: "Diesel" },
      { id: "consumption", label: "Fuel consumption", value: "9 L/100 km (11.11 km/L)" },
    ],
    dimensions: dimensionRows({
      size: "5325 × 1855 × 1880 mm",
      wheelbase: "3085 mm",
      tank: "80 L",
      ...unpublishedSize,
    }),
    safety: [
      {
        id: "airbags",
        label: "Airbags",
        value: "Driver and passenger, knee, side curtains",
        note: "The page says this grade has the same safety equipment as the Hilux 2.8L.",
      },
      { id: "braking", label: "Braking", value: "ABS, EBD" },
      { id: "stability", label: "Stability and traction", value: "VSC, HAC, LSD" },
      seatbelts,
    ],
    comfort: [
      {
        id: "infotainment",
        label: "Infotainment",
        value: "8″ audio with 6 speakers",
        note: "Included because the page gives this grade the Hilux 2.8L features.",
      },
      {
        id: "aircon",
        label: "Air conditioning",
        value: "Auto dual zone",
        note: "Included because the page gives this grade the Hilux 2.8L features.",
      },
      { id: "connectivity", label: "Connectivity", value: VERIFY },
      {
        id: "seating",
        label: "Seating",
        value: "GR interior, leather seats, electric driver seat",
        note: "GR interior is named for this grade. Leather seats and the electric driver seat come from the Hilux 2.8L features.",
      },
      {
        id: "storage",
        label: "Storage",
        value: "Cool box",
        note: "Included because the page gives this grade the Hilux 2.8L features.",
      },
      {
        id: "also-listed",
        label: "Also listed",
        value: "GR suspension, GR-styled wheels, plus the Hilux 2.8L features",
      },
    ],
    accessories: unpublishedAccessories,
    warranty: toyotaWarranty,
  },
  {
    id: "hilux-2x4",
    tab: "2x4",
    name: "Hilux 2X4",
    cab: VERIFY,
    image: "/images/Hilux_2X4_6.png",
    imageAlt: "Hilux 2X4",
    shot: { x0: 59, y0: 75, x1: 571, y1: 372 },
    bestFor: { id: "best-for", label: "Best for", value: VERIFY, note: bestForNote },
    facts: [
      { id: "fact-engine", label: "Engine", value: "2.4L turbo diesel" },
      { id: "fact-power", label: "Power", value: "138 HP" },
      { id: "fact-transmission", label: "Transmission", value: "6-speed manual" },
      { id: "fact-drivetrain", label: "Drivetrain", value: "2x4" },
    ],
    engine: [
      { id: "engine", label: "Engine", value: "2.4L (2393 cc), 4-cylinder turbo diesel" },
      { id: "power", label: "Power", value: "138 HP @ 3400 rpm" },
      { id: "torque", label: "Torque", value: "400 Nm @ 1600–2000 rpm" },
      { id: "transmission", label: "Transmission", value: "6-speed manual" },
      {
        id: "drivetrain",
        label: "Drivetrain",
        value: "2x4",
        note: "Taken from the grade name Hilux 2X4 on the CFAO page.",
      },
      { id: "fuel", label: "Fuel type", value: "Diesel" },
      { id: "consumption", label: "Fuel consumption", value: "8.0 L/100 km (12.5 km/L)" },
    ],
    dimensions: dimensionRows({
      size: "5325 × 1855 × 1880 mm",
      wheelbase: "3085 mm",
      tank: "80 L",
      ...unpublishedSize,
    }),
    safety: [
      { id: "airbags", label: "Airbags", value: "2 airbags and a knee airbag" },
      { id: "braking", label: "Braking", value: "ABS, EBD" },
      { id: "stability", label: "Stability and traction", value: "Diff lock" },
      seatbelts,
    ],
    comfort: [
      { id: "infotainment", label: "Infotainment", value: "AM/FM CD" },
      { id: "aircon", label: "Air conditioning", value: "Manual air conditioning" },
      { id: "connectivity", label: "Connectivity", value: VERIFY },
      { id: "seating", label: "Seating", value: "Fabric upholstery" },
      { id: "storage", label: "Storage", value: VERIFY },
      { id: "also-listed", label: "Also listed", value: "Steel wheels, 225/70R17" },
    ],
    accessories: unpublishedAccessories,
    warranty: toyotaWarranty,
  },
  {
    id: "single-cab",
    tab: "Single Cab",
    name: "Hilux 4X4 Single Cab",
    cab: "Single Cab",
    image: "/images/Hilux_4X4_Single_Cab.png",
    imageAlt: "Hilux 4X4 Single Cab",
    shot: { x0: 128, y0: 94, x1: 571, y1: 317 },
    bestFor: { id: "best-for", label: "Best for", value: VERIFY, note: bestForNote },
    facts: [
      { id: "fact-engine", label: "Engine", value: "2.4L turbo diesel" },
      { id: "fact-power", label: "Power", value: "138 HP" },
      { id: "fact-transmission", label: "Transmission", value: "6-speed manual" },
      { id: "fact-drivetrain", label: "Drivetrain", value: "4WD" },
    ],
    engine: [
      { id: "engine", label: "Engine", value: "2.4L (2393 cc), 4-cylinder turbo diesel" },
      { id: "power", label: "Power", value: "138 HP @ 3400 rpm" },
      { id: "torque", label: "Torque", value: "400 Nm @ 1600–2000 rpm" },
      { id: "transmission", label: "Transmission", value: "6-speed manual" },
      { id: "drivetrain", label: "Drivetrain", value: "4WD" },
      { id: "fuel", label: "Fuel type", value: "Diesel" },
      { id: "consumption", label: "Fuel consumption", value: "8.5 L/100 km (11.76 km/L)" },
    ],
    dimensions: dimensionRows({
      size: "5325 × 1855 × 1880 mm",
      wheelbase: "3085 mm",
      tank: "80 L",
      ...unpublishedSize,
    }),
    safety: [
      { id: "airbags", label: "Airbags", value: "2 airbags and a knee airbag" },
      { id: "braking", label: "Braking", value: "ABS, EBD" },
      { id: "stability", label: "Stability and traction", value: "TRC, HAC, rear diff lock" },
      seatbelts,
    ],
    comfort: [
      {
        id: "infotainment",
        label: "Infotainment",
        value: "AM/FM CD",
        note: "The page says this grade is similar to the Hilux 2X4, which lists AM/FM CD.",
      },
      {
        id: "aircon",
        label: "Air conditioning",
        value: "Manual air conditioning",
        note: "The page says this grade is similar to the Hilux 2X4, which lists manual air conditioning.",
      },
      { id: "connectivity", label: "Connectivity", value: VERIFY },
      {
        id: "seating",
        label: "Seating",
        value: "Fabric upholstery",
        note: "The page says this grade is similar to the Hilux 2X4, which lists fabric upholstery.",
      },
      { id: "storage", label: "Storage", value: VERIFY },
      { id: "also-listed", label: "Also listed", value: "Power window, halogen lights" },
    ],
    accessories: unpublishedAccessories,
    warranty: toyotaWarranty,
  },
  {
    id: "double-cab",
    tab: "Double Cab",
    name: "Hilux 4X4 Double Cab",
    cab: "Double Cab",
    image: "/images/Hilux_4X4_Double_Cab.png",
    imageAlt: "Hilux 4X4 Double Cab",
    shot: { x0: 148, y0: 101, x1: 559, y1: 319 },
    bestFor: { id: "best-for", label: "Best for", value: VERIFY, note: bestForNote },
    facts: [
      { id: "fact-engine", label: "Engine", value: "2.4L turbo diesel" },
      { id: "fact-power", label: "Power", value: "148 HP" },
      { id: "fact-transmission", label: "Transmission", value: "6-speed manual" },
      { id: "fact-drivetrain", label: "Drivetrain", value: "4WD" },
    ],
    engine: [
      { id: "engine", label: "Engine", value: "2.4L (2393 cc), 4-cylinder turbo diesel" },
      { id: "power", label: "Power", value: "148 HP @ 3400 rpm" },
      { id: "torque", label: "Torque", value: "400 Nm @ 1600–2000 rpm" },
      { id: "transmission", label: "Transmission", value: "6-speed manual" },
      { id: "drivetrain", label: "Drivetrain", value: "4WD" },
      { id: "fuel", label: "Fuel type", value: "Diesel" },
      {
        id: "consumption",
        label: "Fuel consumption",
        value: "8.5 L/100 km and 12.5 km/L",
        note: "Both figures are printed for this grade. They do not describe the same consumption. Confirm which one is current.",
      },
    ],
    dimensions: dimensionRows({
      size: "5325 × 1815 × 1795 mm",
      wheelbase: "3085 mm",
      tank: "80 L",
      ...unpublishedSize,
    }),
    safety: [
      { id: "airbags", label: "Airbags", value: "Driver and passenger, knee" },
      { id: "braking", label: "Braking", value: "ABS, EBD" },
      { id: "stability", label: "Stability and traction", value: "VSC, HAC, diff lock" },
      { id: "security", label: "Security", value: "Alarm and immobiliser" },
      seatbelts,
    ],
    comfort: [
      {
        id: "infotainment",
        label: "Infotainment",
        value: VERIFY,
        note: "Not listed on its own. The page says this grade is similar to the 4X4 Single Cab.",
      },
      {
        id: "aircon",
        label: "Air conditioning",
        value: VERIFY,
        note: "Not listed on its own. The page says this grade is similar to the 4X4 Single Cab.",
      },
      { id: "connectivity", label: "Connectivity", value: VERIFY },
      {
        id: "seating",
        label: "Seating",
        value: VERIFY,
        note: "Not listed on its own. The page says this grade is similar to the 4X4 Single Cab.",
      },
      { id: "storage", label: "Storage", value: VERIFY },
      { id: "also-listed", label: "Also listed", value: "Steel wheels, halogen lights" },
    ],
    accessories: unpublishedAccessories,
    warranty: toyotaWarranty,
  },
];

export const compareFields: { id: string; label: string }[] = [
  { id: "cab", label: "Cab" },
  { id: "engine", label: "Engine" },
  { id: "power", label: "Power" },
  { id: "torque", label: "Torque" },
  { id: "transmission", label: "Transmission" },
  { id: "drivetrain", label: "Drivetrain" },
  { id: "fuel", label: "Fuel type" },
  { id: "consumption", label: "Fuel consumption" },
  { id: "published-size", label: "Size, as published" },
  { id: "ground-clearance", label: "Ground clearance" },
  { id: "payload", label: "Payload" },
  { id: "towing", label: "Towing capacity" },
  { id: "seats", label: "Seats" },
  { id: "tank", label: "Fuel tank" },
  { id: "airbags", label: "Airbags" },
  { id: "braking", label: "Braking" },
  { id: "stability", label: "Stability and traction" },
];

export function rowsFor(variant: HiluxVariant, groupId: SpecGroupId): SpecRow[] {
  switch (groupId) {
    case "engine":
      return variant.engine;
    case "dimensions":
      return variant.dimensions;
    case "safety":
      return variant.safety;
    case "comfort":
      return variant.comfort;
    case "accessories":
      return variant.accessories;
    case "warranty":
      return variant.warranty;
    default:
      return [];
  }
}

function allSpecRows(variant: HiluxVariant): SpecRow[] {
  return [
    ...variant.engine,
    ...variant.dimensions,
    ...variant.safety,
    ...variant.comfort,
    ...variant.accessories,
    ...variant.warranty,
  ];
}

export function specById(variant: HiluxVariant, id: string): SpecRow {
  if (id === "cab") {
    return { id: "cab", label: "Cab", value: variant.cab };
  }
  return (
    allSpecRows(variant).find((row) => row.id === id) ?? {
      id,
      label: id,
      value: VERIFY,
    }
  );
}
