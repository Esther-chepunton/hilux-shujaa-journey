import type { AssetKey } from "@/data/assets";

export const vehicleSource = {
  publisher: "CFAO Mobility Kenya",
  page: "Toyota Hilux",
  url: "https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/",
  reviewed: "19 October 2026",
  partial:
    "These are the grades listed on that page at the time of review. This is not a complete Hilux catalogue, and it is not a promise that every grade is in stock.",
  dimensionNote:
    "Dimensions are shown as published. The page does not label which number is length, width, or height.",
  abbreviationNote:
    "Safety equipment is abbreviated as on the CFAO page. Those abbreviations are not expanded here.",
} as const;

export type VehicleGrade = {
  id: string;
  name: string;
  assetKey: AssetKey;
  summary: string;
  engine: string;
  power: string;
  torque: string;
  transmission: string;
  consumptionLitresPer100Km: string;
  consumptionKmPerLitre: string;
  consumptionConsistent: boolean;
  consumptionNote?: string;
  tank: string;
  drivetrain: string;
  safety: string;
  equipment: string;
  dimensions: string;
  wheelbase: string;
};

const doubleCabConsumptionNote =
  "The same page lists 8.5 L/100 km and 12.5 km/L for this grade. Those two figures do not describe the same consumption. Confirm the current figure with CFAO before relying on either one.";

export const vehicleGrades: VehicleGrade[] = [
  {
    id: "hilux-28",
    name: "Hilux 2.8L",
    assetKey: "vehicle28",
    summary:
      "Published as a 2.8-litre turbo-diesel Double Cab grade with an automatic transmission and 4WD listed among its equipment.",
    engine: "2.8L (2755 cc), 4-cylinder turbo diesel",
    power: "204 HP @ 3000–3400 rpm",
    torque: "500 Nm @ 1600–2800 rpm",
    transmission: "6-speed automatic",
    consumptionLitresPer100Km: "8.5 L/100 km",
    consumptionKmPerLitre: "11.76 km/L",
    consumptionConsistent: true,
    tank: "80 L",
    drivetrain: "4WD, listed with the published equipment",
    safety:
      "Driver and passenger airbags, knee airbag, side curtains, ABS, EBD, VSC, HAC, LSD",
    equipment:
      "Leather seats, auto dual zone, power steering, 8″ audio with 6 speakers, LED daytime running lights, cool box, electric driver seat, alloy wheels, 225/60R18, 4WD",
    dimensions: "5325 × 1815 × 1795 mm",
    wheelbase: "3085 mm",
  },
  {
    id: "grs-v2",
    name: "GRS Hilux V2",
    assetKey: "vehicleGrs",
    summary:
      "Published as a 2.8-litre turbo-diesel grade with higher stated output, a GR interior and suspension, and the equipment of the Hilux 2.8L plus GR-styled wheels.",
    engine: "2.8L (2755 cc), 4-cylinder turbo diesel",
    power: "221 HP @ 3000–3400 rpm",
    torque: "550 Nm @ 1600–2800 rpm",
    transmission: "6-speed automatic",
    consumptionLitresPer100Km: "9 L/100 km",
    consumptionKmPerLitre: "11.11 km/L",
    consumptionConsistent: true,
    tank: "80 L",
    drivetrain:
      "4WD, because the page points this grade at the Hilux 2.8L equipment list",
    safety:
      "Published as the same safety equipment as the Hilux 2.8L: driver and passenger airbags, knee airbag, side curtains, ABS, EBD, VSC, HAC, LSD",
    equipment:
      "GR interior, GR suspension, GR-styled wheels, and the equipment listed for the Hilux 2.8L",
    dimensions: "5325 × 1855 × 1880 mm",
    wheelbase: "3085 mm",
  },
  {
    id: "hilux-2x4",
    name: "Hilux 2x4",
    assetKey: "vehicle2x4",
    summary:
      "Published as a 2.4-litre turbo-diesel grade with a manual transmission. The grade name on the page is 2x4.",
    engine: "2.4L (2393 cc), 4-cylinder turbo diesel",
    power: "138 HP @ 3400 rpm",
    torque: "400 Nm @ 1600–2000 rpm",
    transmission: "6-speed manual",
    consumptionLitresPer100Km: "8.0 L/100 km",
    consumptionKmPerLitre: "12.5 km/L",
    consumptionConsistent: true,
    tank: "80 L",
    drivetrain: "2x4, as named on the page",
    safety: "2 airbags and a knee airbag, ABS, EBD, diff lock",
    equipment:
      "Fabric upholstery, manual air conditioning, AM/FM CD, steel wheels, 225/70R17",
    dimensions: "5325 × 1855 × 1880 mm",
    wheelbase: "3085 mm",
  },
  {
    id: "single-cab",
    name: "Hilux 4x4 Single Cab",
    assetKey: "vehicleSingleCab",
    summary:
      "Published as a 2.4-litre turbo-diesel Single Cab with a manual transmission. The page describes the equipment as similar to the 2x4, with stated additions.",
    engine: "2.4L (2393 cc), 4-cylinder turbo diesel",
    power: "138 HP @ 3400 rpm",
    torque: "400 Nm @ 1600–2000 rpm",
    transmission: "6-speed manual",
    consumptionLitresPer100Km: "8.5 L/100 km",
    consumptionKmPerLitre: "11.76 km/L",
    consumptionConsistent: true,
    tank: "80 L",
    drivetrain: "4WD, listed as an addition to the 2x4 equipment",
    safety: "2 airbags and a knee airbag, ABS, EBD, TRC, HAC, rear diff lock",
    equipment:
      "Described as similar to the Hilux 2x4, with power windows, halogen lights, and 4WD added",
    dimensions: "5325 × 1855 × 1880 mm",
    wheelbase: "3085 mm",
  },
  {
    id: "double-cab",
    name: "Hilux 4x4 Double Cab",
    assetKey: "vehicleDoubleCab",
    summary:
      "Published as a 2.4-litre turbo-diesel Double Cab with a manual transmission. The consumption pair on the page does not agree, so both figures are shown.",
    engine: "2.4L (2393 cc), 4-cylinder turbo diesel",
    power: "148 HP @ 3400 rpm",
    torque: "400 Nm @ 1600–2000 rpm",
    transmission: "6-speed manual",
    consumptionLitresPer100Km: "8.5 L/100 km",
    consumptionKmPerLitre: "12.5 km/L",
    consumptionConsistent: false,
    consumptionNote: doubleCabConsumptionNote,
    tank: "80 L",
    drivetrain: "4WD, listed with the published equipment",
    safety:
      "Driver and passenger airbags, knee airbag, ABS, EBD, VSC, HAC, diff lock, alarm and immobiliser",
    equipment:
      "Described as similar to the grade above it on the page, the 4x4 Single Cab, and lists steel wheels, halogen lights, and 4WD",
    dimensions: "5325 × 1815 × 1795 mm",
    wheelbase: "3085 mm",
  },
];
