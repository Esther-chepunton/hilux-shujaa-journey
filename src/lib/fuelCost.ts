export const illustrativeAssumptions = {
  distanceKm: "1200",
  litresPer100Km: "8.5",
  pricePerLitreKes: "180",
} as const;

export const fuelLimits = {
  distanceKm: { min: 0, max: 20000, unit: "km" },
  litresPer100Km: { min: 0, max: 40, unit: "L/100 km" },
  pricePerLitreKes: { min: 0, max: 2000, unit: "KES per litre" },
} as const;

export type FuelField = keyof typeof fuelLimits;

export type FuelInputValues = Record<FuelField, string>;

export type FuelNumbers = Record<FuelField, number>;

export type FuelResult = {
  monthlyLitres: number;
  monthlyCostKes: number;
  annualCostKes: number;
};

export type FuelErrors = Partial<Record<FuelField, string>>;

const fieldCopy: Record<FuelField, { empty: string; invalid: string; max: (limit: number) => string }> = {
  distanceKm: {
    empty: "Enter an estimated monthly distance.",
    invalid: "Enter a distance of zero or more. Negative distances are not used.",
    max: (limit) => `Enter a distance up to ${formatCount(limit)} km for this illustration.`,
  },
  litresPer100Km: {
    empty: "Enter an estimated fuel consumption.",
    invalid: "Enter consumption of zero or more. Negative consumption is not used.",
    max: (limit) => `Enter consumption up to ${limit} litres per 100 km for this illustration.`,
  },
  pricePerLitreKes: {
    empty: "Enter an estimated fuel price.",
    invalid: "Enter a fuel price of zero or more. Negative prices are not used.",
    max: (limit) => `Enter a price up to ${formatCount(limit)} KES per litre for this illustration.`,
  },
};

function formatCount(value: number) {
  return new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 }).format(value);
}

function parseField(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function validateFuelInputs(raw: FuelInputValues): { errors: FuelErrors; values?: FuelNumbers } {
  const errors: FuelErrors = {};
  const values = {} as FuelNumbers;

  (Object.keys(fuelLimits) as FuelField[]).forEach((field) => {
    const limits = fuelLimits[field];
    const copy = fieldCopy[field];
    if (raw[field].trim() === "") {
      errors[field] = copy.empty;
      return;
    }
    const value = parseField(raw[field]);
    if (value === null || value < limits.min) {
      errors[field] = copy.invalid;
      return;
    }
    if (value > limits.max) {
      errors[field] = copy.max(limits.max);
      return;
    }
    values[field] = value;
  });

  if (Object.keys(errors).length > 0) return { errors };
  return { errors, values };
}

/**
 * Monthly litres = distance × litres per 100 km ÷ 100
 * Monthly cost = monthly litres × price per litre
 * Annual cost = monthly cost × 12
 */
export function calculateFuelCost(values: FuelNumbers): FuelResult {
  const monthlyLitres = (values.distanceKm * values.litresPer100Km) / 100;
  const monthlyCostKes = monthlyLitres * values.pricePerLitreKes;
  const annualCostKes = monthlyCostKes * 12;
  return { monthlyLitres, monthlyCostKes, annualCostKes };
}
