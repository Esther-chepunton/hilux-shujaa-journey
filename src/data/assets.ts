/**
 * Image manifest.
 *
 * Set `src` to a file in `public`, for example `/images/hero.webp`.
 * Leave `src` as null to keep the labelled placeholder.
 * Do not point `src` at a remote URL. A remote file needs a confirmed
 * licence and a matching `images.remotePatterns` entry before it is used.
 */
export type CampaignAsset = {
  key: string;
  src: string | null;
  width: number;
  height: number;
  alt: string;
  label: string;
  shot: string;
};

const assetManifest = {
  hero: {
    key: "hero",
    src: null,
    width: 1600,
    height: 900,
    alt: "Wide photograph of a Toyota Hilux, reserved for licensed campaign photography.",
    label: "Hero",
    shot: "16:9. Hilux dominant in frame, Kenyan light, room on the left for the headline. No official Toyota or CFAO campaign artwork unless a licence is confirmed.",
  },
  businessAgriculture: {
    key: "businessAgriculture",
    src: null,
    width: 1200,
    height: 800,
    alt: "Photograph suggesting agricultural use, reserved for a licensed Hilux scene.",
    label: "Agriculture",
    shot: "3:2. Hilux near fields or a farm track. Do not show a load that implies a verified payload.",
  },
  businessConstruction: {
    key: "businessConstruction",
    src: null,
    width: 1200,
    height: 800,
    alt: "Photograph suggesting construction or trade use, reserved for a licensed Hilux scene.",
    label: "Construction and trade",
    shot: "3:2. Hilux at a worksite or with trade tools. Do not imply a certified carrying capacity.",
  },
  businessDistribution: {
    key: "businessDistribution",
    src: null,
    width: 1200,
    height: 800,
    alt: "Photograph suggesting distribution work, reserved for a licensed Hilux scene.",
    label: "Business and distribution",
    shot: "3:2. Hilux on a delivery or town-to-town route. No invented livery or volume claims.",
  },
  businessUtility: {
    key: "businessUtility",
    src: null,
    width: 1200,
    height: 800,
    alt: "Photograph suggesting mixed everyday use, reserved for a licensed Hilux scene.",
    label: "General utility",
    shot: "3:2. Hilux in mixed daily use, people and goods without a stated load rating.",
  },
  vehicle28: {
    key: "vehicle28",
    src: null,
    width: 1600,
    height: 900,
    alt: "Side or three-quarter view of the Hilux 2.8L grade, reserved for licensed photography.",
    label: "Hilux 2.8L",
    shot: "16:9. Clean three-quarter view of the 2.8L grade on a neutral ground.",
  },
  vehicleGrs: {
    key: "vehicleGrs",
    src: null,
    width: 1600,
    height: 900,
    alt: "Side or three-quarter view of the GRS Hilux V2, reserved for licensed photography.",
    label: "GRS Hilux V2",
    shot: "16:9. GRS Hilux V2, if that grade is the vehicle in frame. Do not label another grade as GRS.",
  },
  vehicle2x4: {
    key: "vehicle2x4",
    src: null,
    width: 1600,
    height: 900,
    alt: "Side or three-quarter view of the Hilux 2x4, reserved for licensed photography.",
    label: "Hilux 2x4",
    shot: "16:9. Hilux 2x4 grade. Keep the cab and wheel style consistent with that grade.",
  },
  vehicleSingleCab: {
    key: "vehicleSingleCab",
    src: null,
    width: 1600,
    height: 900,
    alt: "Side or three-quarter view of the Hilux 4x4 Single Cab, reserved for licensed photography.",
    label: "4x4 Single Cab",
    shot: "16:9. Single Cab body, so the cab is visibly distinct from the Double Cab.",
  },
  vehicleDoubleCab: {
    key: "vehicleDoubleCab",
    src: null,
    width: 1600,
    height: 900,
    alt: "Side or three-quarter view of the Hilux 4x4 Double Cab, reserved for licensed photography.",
    label: "4x4 Double Cab",
    shot: "16:9. Double Cab body, visibly a four-door cab.",
  },
  accessoryCanopy: {
    key: "accessoryCanopy",
    src: null,
    width: 1200,
    height: 900,
    alt: "Illustrative canopy study. Not a confirmed official accessory.",
    label: "Canopy, illustrative",
    shot: "4:3. A canopy on a pickup bed, labelled as a concept study until an official accessory image is licensed.",
  },
  accessoryBedLiner: {
    key: "accessoryBedLiner",
    src: null,
    width: 1200,
    height: 900,
    alt: "Illustrative bed-liner study. Not a confirmed official accessory.",
    label: "Bed liner, illustrative",
    shot: "4:3. Pickup bed with a liner. Concept study only.",
  },
  accessoryTowBar: {
    key: "accessoryTowBar",
    src: null,
    width: 1200,
    height: 900,
    alt: "Illustrative tow-bar study. Not a confirmed official accessory.",
    label: "Tow bar, illustrative",
    shot: "4:3. Rear of a pickup with a tow bar. Do not state a towing capacity.",
  },
  ownership: {
    key: "ownership",
    src: null,
    width: 1200,
    height: 1500,
    alt: "Photograph about living with a Hilux over time, reserved for licensed photography.",
    label: "Ownership",
    shot: "4:5. A quieter portrait of the vehicle in use over time: service, travel, or a parked Hilux. No promotional offer in the frame.",
  },
  backgroundEnquire: {
    key: "backgroundEnquire",
    src: null,
    width: 1600,
    height: 900,
    alt: "Supporting background for the closing section, reserved for licensed photography.",
    label: "Closing background",
    shot: "16:9. A restrained background. The closing section stays typographic until this file is added.",
  },
} as const satisfies Record<string, CampaignAsset>;

export const assets: { [Key in keyof typeof assetManifest]: CampaignAsset } = assetManifest;

export type AssetKey = keyof typeof assetManifest;
