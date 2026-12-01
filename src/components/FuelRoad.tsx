"use client";

/* eslint-disable @next/next/no-img-element -- small cutout moved along the road with GSAP. */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useId, useRef, useState } from "react";
import { calculateFuelCost, fuelLimits } from "@/lib/fuelCost";

const ROAD_MAX = 5000; // km shown on the road strip

const sliders = [
  { id: "distanceKm", label: "How far you drive in a month", min: 100, max: ROAD_MAX, step: 50, unit: "km", initial: 1200 },
  { id: "litresPer100Km", label: "Fuel the truck uses", min: 5, max: 20, step: 0.1, unit: "L per 100 km", initial: 8.5 },
  { id: "pricePerLitreKes", label: "Price of diesel", min: 100, max: 300, step: 1, unit: "KES a litre", initial: 180 },
] as const;

type Field = (typeof sliders)[number]["id"];

const kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 1 });

/**
 * Three sliders, one answer, updated as you drag. The truck drives along a
 * road marked in kilometres to the distance you chose. Fuel only.
 */
export function FuelRoad() {
  const root = useRef<HTMLElement>(null);
  const uid = useId();
  const [values, setValues] = useState<Record<Field, number>>({
    distanceKm: 1200,
    litresPer100Km: 8.5,
    pricePerLitreKes: 180,
  });
  // stays inside the limits the calculator was written for
  const safe = {
    distanceKm: Math.min(values.distanceKm, fuelLimits.distanceKm.max),
    litresPer100Km: Math.min(values.litresPer100Km, fuelLimits.litresPer100Km.max),
    pricePerLitreKes: Math.min(values.pricePerLitreKes, fuelLimits.pricePerLitreKes.max),
  };
  const result = calculateFuelCost(safe);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      gsap.from(q(".fr-reveal"), {
        y: 36,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    },
    { scope: root },
  );

  // the answer and the truck follow the sliders
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const d = reduce ? 0 : 0.6;
      q("[data-kes]").forEach((node) => {
        const el = node as HTMLElement;
        const proxy = { v: Number(el.dataset.from ?? 0) };
        const to = Number(el.dataset.kes);
        gsap.to(proxy, {
          v: to,
          duration: d,
          ease: "power2.out",
          overwrite: true,
          onUpdate: () => {
            el.textContent = kes.format(proxy.v);
          },
          onComplete: () => {
            el.dataset.from = String(to);
          },
        });
      });
      gsap.to(q(".fr-truck"), {
        left: `${(safe.distanceKm / ROAD_MAX) * 100}%`,
        duration: reduce ? 0 : 0.8,
        ease: "power3.out",
        overwrite: true,
      });
    },
    { dependencies: [result.monthlyCostKes, safe.distanceKm], scope: root },
  );

  return (
    <section ref={root} id="fuel" className="fr" aria-labelledby="fr-title">
      <div className="fr-grid">
        <div className="fr-intro">
          <h2 id="fr-title" className="fr-title fr-reveal">
            What will the diesel cost?
          </h2>
          <p className="fr-lede fr-reveal">
            Drag the three sliders. The answer is fuel only, worked out from your own figures, not
            a promise of real-world consumption.
          </p>
          <div className="fr-sliders">
            {sliders.map((s) => {
              const id = `${uid}-${s.id}`;
              const v = values[s.id];
              const pct = ((v - s.min) / (s.max - s.min)) * 100;
              return (
                <div key={s.id} className="fr-slider fr-reveal">
                  <label htmlFor={id}>
                    <span>{s.label}</span>
                    <output htmlFor={id}>
                      {s.step < 1 ? one.format(v) : kes.format(v)} <small>{s.unit}</small>
                    </output>
                  </label>
                  <input
                    id={id}
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={v}
                    style={{ ["--fill" as string]: `${pct}%` }}
                    onChange={(e) => setValues((prev) => ({ ...prev, [s.id]: Number(e.target.value) }))}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="fr-answer fr-reveal" aria-live="polite">
          <p className="fr-answer-label">Diesel each month</p>
          <p className="fr-answer-big">
            <small>KES</small>
            <span data-kes={Math.round(result.monthlyCostKes)}>{kes.format(result.monthlyCostKes)}</span>
          </p>
          <dl className="fr-answer-rows">
            <div>
              <dt>Each year</dt>
              <dd>
                KES <span data-kes={Math.round(result.annualCostKes)}>{kes.format(result.annualCostKes)}</span>
              </dd>
            </div>
            <div>
              <dt>Litres a month</dt>
              <dd>{one.format(result.monthlyLitres)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="fr-road fr-reveal" aria-hidden="true">
        <div className="fr-road-line">
          {[0, 1000, 2000, 3000, 4000, 5000].map((km) => (
            <span key={km} className="fr-km" style={{ left: `${(km / ROAD_MAX) * 100}%` }}>
              {kes.format(km)} km
            </span>
          ))}
          <img className="fr-truck" src="/images/generaltruck.png" alt="" draggable={false} />
        </div>
      </div>
    </section>
  );
}
