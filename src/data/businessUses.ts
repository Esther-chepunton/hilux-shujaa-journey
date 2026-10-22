import type { AssetKey } from "@/data/assets";

export type BusinessUse = {
  id: string;
  label: string;
  title: string;
  body: string;
  notes: string[];
  assetKey: AssetKey;
};

export const businessUses: BusinessUse[] = [
  {
    id: "agriculture",
    label: "Agriculture",
    title: "Between the field and the market.",
    body: "Agricultural days often mix early starts, uneven ground, and trips that carry people and supplies between a farm, a store, and town. This view is a way to picture that pattern. It does not rate the Hilux for a crop, a route, or a load.",
    notes: [
      "No payload, towing, or ground-clearance figure is attached to this scenario.",
      "Suitability for a particular task has to come from current official specifications and from how the vehicle will actually be used.",
      "Cab style, if several people travel together, can be compared in the configuration section.",
    ],
    assetKey: "businessAgriculture",
  },
  {
    id: "construction",
    label: "Construction and Trade",
    title: "Tools, sites, and the road between them.",
    body: "Construction and trade work often means moving between sites with tools and materials, then back onto ordinary roads. The Hilux is frequently considered for that kind of week. This concept does not assign a carrying capacity to the work.",
    notes: [
      "A worksite photograph would illustrate the context only.",
      "Published equipment differs by grade. It is listed later as CFAO publishes it, without a claim that any grade is the trade specification.",
      "Confirm load, towing, and body requirements with CFAO before treating a grade as fit for a job.",
    ],
    assetKey: "businessConstruction",
  },
  {
    id: "distribution",
    label: "Business and Distribution",
    title: "A repeating route, not a promised saving.",
    body: "Distribution work is often a repeating distance: depot, customer, and back. Distance is one of the inputs in the fuel estimate later on. Nothing here converts that routine into a fuel saving or a cost of ownership.",
    notes: [
      "The calculator uses only the figures a visitor enters.",
      "Published consumption figures, where CFAO lists them, stay with the grade and are not applied to this scenario automatically.",
      "No operating-cost claim is made for business use.",
    ],
    assetKey: "businessDistribution",
  },
  {
    id: "utility",
    label: "General Utility",
    title: "Work, family, and the trips in between.",
    body: "Many pickups are asked to do more than one job: a weekday load, a weekend journey, and seats for more than the driver. General utility is that mix. It is not a recommendation of one cab over another.",
    notes: [
      "Single Cab and Double Cab are both published grades and can be compared below.",
      "Passenger needs and load needs can point in different directions. The published descriptions do not resolve that choice.",
      "A test drive, on CFAO’s own page, is the practical way to judge the vehicle.",
    ],
    assetKey: "businessUtility",
  },
];
