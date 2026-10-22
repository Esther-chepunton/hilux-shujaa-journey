"use client";

import {
  calculateFuelCost,
  illustrativeAssumptions,
  validateFuelInputs,
  type FuelErrors,
  type FuelField,
  type FuelInputValues,
  type FuelResult,
} from "@/lib/fuelCost";
import { formatKes, formatLitres } from "@/lib/format";
import { track } from "@/lib/analytics";
import { useRef, useState, type FormEvent } from "react";

const fields: Array<{ name: FuelField; label: string; hint: string; unit: string }> = [
  {
    name: "distanceKm",
    label: "Monthly distance",
    hint: "Kilometres you expect to drive in a month.",
    unit: "km",
  },
  {
    name: "litresPer100Km",
    label: "Fuel consumption",
    hint: "Litres per 100 kilometres. This is your estimate, not a published grade figure.",
    unit: "L/100 km",
  },
  {
    name: "pricePerLitreKes",
    label: "Fuel price",
    hint: "Kenyan shillings per litre. This is not a live pump price.",
    unit: "KES per litre",
  },
];

const fieldIds: Record<FuelField, string> = {
  distanceKm: "distance-km",
  litresPer100Km: "litres-per-100",
  pricePerLitreKes: "price-per-litre",
};

export function FuelEstimate() {
  const [inputs, setInputs] = useState<FuelInputValues>({ ...illustrativeAssumptions });
  const [errors, setErrors] = useState<FuelErrors>({});
  const [result, setResult] = useState<FuelResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<Partial<Record<FuelField, HTMLInputElement | null>>>({});

  function update(field: FuelField, value: string) {
    setInputs((current) => ({ ...current, [field]: value }));
    setResult(null);
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateFuelInputs(inputs);
    setErrors(validation.errors);
    if (!validation.values) {
      setResult(null);
      const firstInvalid = fields.find((field) => validation.errors[field.name]);
      if (firstInvalid) inputRefs.current[firstInvalid.name]?.focus();
      return;
    }
    setResult(calculateFuelCost(validation.values));
    track({ name: "ownership_calculator_completed", section: "evaluate" });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultRef.current?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <section id="estimate" className="estimate" aria-labelledby="estimate-title">
      <div className="estimate-wrap estimate-grid">
        <div>
          <p className="know-eyebrow">Estimate</p>
          <h2 id="estimate-title">Fuel cost, illustrated</h2>
          <p className="estimate-copy">
            This estimates fuel only. It is not the cost of owning a Hilux, and it is not a saving.
            Published consumption figures stay in the section above. They are not applied here,
            because one published pair does not agree, and real use depends on the journey.
          </p>
          <p className="estimate-note">
            Monthly fuel cost = (monthly distance in kilometres ÷ 100) × litres per 100 kilometres ×
            price per litre. Annual fuel cost = monthly fuel cost × 12.
          </p>
        </div>
        <form className="estimate-form" onSubmit={onSubmit} noValidate>
          <p>
            The numbers already in the fields are illustrative assumptions: 1,200 km, 8.5 L/100 km,
            and 180 shillings. They are not a Hilux specification, and 180 shillings is not a live
            fuel price.
          </p>
          <div className="estimate-fields">
            {fields.map((field) => {
              const error = errors[field.name];
              const errorId = `${fieldIds[field.name]}-error`;
              const hintId = `${fieldIds[field.name]}-hint`;
              return (
                <div key={field.name}>
                  <label htmlFor={fieldIds[field.name]}>
                    {field.label}
                    <span className="sr-only">, {field.unit}</span>
                  </label>
                  <p id={hintId}>{field.hint}</p>
                  <input
                    ref={(node) => {
                      inputRefs.current[field.name] = node;
                    }}
                    id={fieldIds[field.name]}
                    name={field.name}
                    className="field"
                    inputMode="decimal"
                    autoComplete="off"
                    value={inputs[field.name]}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                    onChange={(event) => update(field.name, event.target.value)}
                  />
                  {error ? (
                    <p id={errorId} className="estimate-error" role="alert">
                      {error}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          <button type="submit" className="btn btn-ink estimate-submit">
            Calculate estimate
          </button>
          <div ref={resultRef} className="estimate-results" aria-live="polite">
            {result ? (
              <>
                <p className="know-eyebrow">Estimate</p>
                <dl>
                  <div>
                    <dt>Monthly fuel used</dt>
                    <dd>{formatLitres(result.monthlyLitres)}</dd>
                  </div>
                  <div>
                    <dt>Estimated monthly fuel cost</dt>
                    <dd>{formatKes(result.monthlyCostKes)}</dd>
                  </div>
                  <div>
                    <dt>Estimated annual fuel cost</dt>
                    <dd>{formatKes(result.annualCostKes)}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <p>A result appears here after a valid calculation. Changing a field clears it.</p>
            )}
          </div>
          <p className="estimate-formula">
            Empty fields, values below zero, and values above the illustration limits are not
            calculated. The limits are 20,000 km, 40 litres per 100 km, and 2,000 shillings per
            litre. The result is an estimate from the figures entered here. It is not a promise of
            real-world consumption.
          </p>
        </form>
      </div>
    </section>
  );
}
