"use client";

import { SectionIntro } from "@/components/SectionIntro";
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

const fields: Array<{ name: FuelField; label: string; hint: string }> = [
  {
    name: "distanceKm",
    label: "Estimated monthly distance",
    hint: "Kilometres you expect to travel in a month.",
  },
  {
    name: "litresPer100Km",
    label: "Estimated fuel consumption",
    hint: "Litres per 100 kilometres. This is your estimate, not a grade figure.",
  },
  {
    name: "pricePerLitreKes",
    label: "Estimated fuel price",
    hint: "Kenyan shillings per litre. This is not a live pump price.",
  },
];

const fieldIds: Record<FuelField, string> = {
  distanceKm: "distance-km",
  litresPer100Km: "litres-per-100",
  pricePerLitreKes: "price-per-litre",
};

export function OwnershipCalculator() {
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
    const nextResult = calculateFuelCost(validation.values);
    setResult(nextResult);
    track({ name: "ownership_calculator_completed", section: "evaluate" });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultRef.current?.scrollIntoView({
      block: "nearest",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <section id="evaluate" className="scroll-mt-36 bg-paper py-20 text-ink md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <SectionIntro stage="Evaluate" title="Estimate the fuel, then decide.">
          <p>
            The calculation uses only the three estimates below. CFAO publishes consumption figures for specific grades in the previous section. Those figures are not applied here, because one published pair does not agree, and real use depends on the journey.
          </p>
        </SectionIntro>
        <form className="border border-line bg-paper-deep p-5 sm:p-8" onSubmit={onSubmit} noValidate>
          <p className="text-sm leading-6 text-muted">
            The numbers already in the fields are illustrative assumptions. They are not a verified Hilux specification, and 180 shillings is not a live fuel price.
          </p>
          <div className="mt-6 grid gap-5">
            {fields.map((field) => {
              const error = errors[field.name];
              const errorId = `${fieldIds[field.name]}-error`;
              const hintId = `${fieldIds[field.name]}-hint`;
              return (
                <div key={field.name}>
                  <label htmlFor={fieldIds[field.name]} className="text-sm font-semibold">
                    {field.label}
                  </label>
                  <p id={hintId} className="mt-1 text-sm text-muted">
                    {field.hint}
                  </p>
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
                    <p id={errorId} className="mt-2 text-sm text-ink" role="alert">
                      {error}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
          <button type="submit" className="btn btn-ink mt-6 w-full sm:w-auto">
            Calculate
          </button>
          <div ref={resultRef} className="mt-8 border-t border-line pt-6" aria-live="polite">
            {result ? (
              <dl className="grid gap-5">
                <div>
                  <dt className="type-label text-muted">Monthly fuel consumption</dt>
                  <dd className="mt-2 font-display text-4xl tracking-tight">{formatLitres(result.monthlyLitres)}</dd>
                </div>
                <div>
                  <dt className="type-label text-muted">Estimated monthly fuel cost</dt>
                  <dd className="mt-2 font-display text-4xl tracking-tight">{formatKes(result.monthlyCostKes)}</dd>
                </div>
                <div>
                  <dt className="type-label text-muted">Estimated annual fuel cost</dt>
                  <dd className="mt-2 font-display text-4xl tracking-tight" data-annual-cost={result.annualCostKes}>
                    {formatKes(result.annualCostKes)}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="text-sm leading-6 text-muted">
                A result appears here after a valid calculation. Changing a field clears the previous result.
              </p>
            )}
          </div>
          <p className="mt-6 text-sm leading-6 text-muted">
            Monthly fuel consumption is the monthly distance multiplied by litres per 100 kilometres, divided by 100. The monthly cost multiplies that by the fuel price. The annual cost is the monthly cost times 12. This is an estimate from the figures entered here. It is not a guarantee of real-world consumption, and it is not a saving.
          </p>
        </form>
      </div>
    </section>
  );
}
