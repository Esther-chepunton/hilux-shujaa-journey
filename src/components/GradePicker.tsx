"use client";

/* eslint-disable @next/next/no-img-element -- grade cutouts swap behind an animated dust curtain. */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { DustField, type DustEmitter } from "@/components/DustField";
import {
  compareFields,
  hiluxVariants,
  rowsFor,
  specById,
  specGroups,
  VERIFY,
  type HiluxVariant,
} from "@/data/hilux";

const shown = (value: string) => (value === VERIFY ? "Not published" : value);

/* Every cutout has a different margin around the truck. Using the recorded outline,
   size and place each image so the truck itself fills the same share of the stage. */
const STAGE_RATIO = 16 / 7.2; // width / height, keep in step with .gp-stage
function frame(v: HiluxVariant) {
  const { x0, x1, y1 } = v.shot;
  const fill = 0.62; // truck width as a share of the stage
  const w = fill / ((x1 - x0) / 669); // image width, share of stage width
  const left = 0.5 - ((x0 + x1) / 2 / 669) * w; // centre the truck, not the image
  const imgH = w * (373 / 669) * STAGE_RATIO; // image height, share of stage height
  const bottom = 0.05 - ((373 - y1) / 373) * imgH; // tyres on the same ground line
  return { width: `${w * 100}%`, left: `${left * 100}%`, bottom: `${bottom * 100}%` };
}

function leadingNumber(value: string) {
  const m = value.match(/^([\d.]+)/);
  return m ? Number(m[1]) : null;
}

/** The four figures that change between grades, ready to count. */
function figures(v: HiluxVariant) {
  const fact = (id: string) => v.facts.find((f) => f.id === id)?.value ?? VERIFY;
  return [
    { id: "power", label: "Power", value: leadingNumber(specById(v, "power").value), unit: "hp", decimals: 0 },
    { id: "torque", label: "Torque", value: leadingNumber(specById(v, "torque").value), unit: "Nm", decimals: 0 },
    { id: "engine", label: "Turbo diesel", value: leadingNumber(fact("fact-engine")), unit: "L", decimals: 1 },
    { id: "drive", label: fact("fact-transmission"), text: fact("fact-drivetrain") },
  ] as const;
}

/**
 * Pick a grade. The stage stays put; a wall of dust blows across it and the new
 * grade is standing there when it clears. The figures count to their new values.
 */
export function GradePicker() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const power = useRef(0.04);
  const emitter = useRef<DustEmitter>({ x: 0.5, y: 0.78, w: 0.4 });
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  const variant = hiluxVariants[index];
  const figs = figures(variant);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      gsap.from(q(".gp-reveal"), {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    },
    { scope: root },
  );

  // count each figure from where it was to the new grade's value
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      q("[data-count]").forEach((node) => {
        const el = node as HTMLElement;
        const to = Number(el.dataset.count);
        const decimals = Number(el.dataset.decimals || 0);
        const from = Number(el.dataset.shown ?? 0);
        const proxy = { v: from };
        gsap.to(proxy, {
          v: to,
          duration: reduce ? 0 : 1.1,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = proxy.v.toFixed(decimals);
          },
          onComplete: () => {
            el.dataset.shown = String(to);
          },
        });
      });
    },
    { dependencies: [index], scope: root },
  );

  const choose = (i: number) => {
    if (i === index || busy.current) return;
    const q = gsap.utils.selector(root);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(i);
      return;
    }
    busy.current = true;
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      .set(q(".gp-curtain"), { autoAlpha: 1, x: 0 })
      .fromTo(q(".gp-curtain"), { xPercent: -110 }, { xPercent: 110, duration: 1.15, ease: "power2.inOut" })
      .set(q(".gp-curtain"), { autoAlpha: 0 })
      .fromTo(power, { current: 1.5 }, { current: 0.04, duration: 1.6, ease: "power2.out" }, 0)
      .to(q(".gp-truck"), { autoAlpha: 0, scale: 0.97, duration: 0.3, ease: "power1.in" }, 0.15)
      .call(() => setIndex(i), undefined, 0.5)
      .fromTo(q(".gp-truck"), { autoAlpha: 0, scale: 1.03 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "power2.out" }, 0.62)
      .fromTo(q(".gp-ghost"), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: "power2.out" }, 0.6);
  };

  return (
    <section ref={root} id="grades" className="gp" aria-labelledby="gp-title">
      <header className="gp-head">
        <h2 id="gp-title" className="gp-title gp-reveal">
          Pick your Hilux.
        </h2>
        <p className="gp-lede gp-reveal">Five published grades. Same backbone, different jobs.</p>
      </header>

      <div className="gp-stage gp-reveal">
        <p className="gp-ghost" aria-hidden="true">
          {variant.tab}
        </p>
        <DustField power={power} emitter={emitter} wind={140} tint={GP_TINT} className="gp-dust" />
        <span className="gp-shadow" aria-hidden="true" />
        <img
          className="gp-truck"
          style={frame(variant)}
          src={variant.image}
          alt={`${variant.name}, concept illustration`}
          width={669}
          height={373}
          draggable={false}
        />
        <span className="gp-curtain" aria-hidden="true" />
      </div>

      <div className="gp-grades gp-reveal" role="radiogroup" aria-label="Hilux grade">
        {hiluxVariants.map((v, i) => (
          <button
            key={v.id}
            type="button"
            role="radio"
            aria-checked={i === index}
            className="gp-grade"
            onClick={() => choose(i)}
          >
            {v.tab}
          </button>
        ))}
      </div>

      <dl className="gp-figs gp-reveal" aria-live="polite">
        {figs.map((f) => (
          <div key={f.id} className="gp-fig">
            <dd>
              {"text" in f ? (
                <span className="gp-fig-text">{shown(f.text)}</span>
              ) : f.value === null ? (
                <span className="gp-fig-text">Not published</span>
              ) : (
                <>
                  <span data-count={f.value} data-decimals={f.decimals}>
                    {f.value.toFixed(f.decimals)}
                  </span>
                  <small>{f.unit}</small>
                </>
              )}
            </dd>
            <dt>{shown(f.label)}</dt>
          </div>
        ))}
      </dl>

      <p className="gp-more gp-reveal">
        <button type="button" className="gp-specs-btn" onClick={() => dialog.current?.showModal()}>
          Full specifications for the {variant.name}
        </button>
      </p>

      <dialog
        ref={dialog}
        className="gp-dialog"
        aria-labelledby="gp-dialog-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="gp-dialog-card">
          <header className="gp-dialog-head">
            <h3 id="gp-dialog-title">{variant.name}</h3>
            <button type="button" className="gp-close" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </header>
          {specGroups
            .filter((g) => g.id !== "overview")
            .map((g) => (
              <section key={g.id} className="gp-group">
                <h4>{g.label}</h4>
                <dl>
                  {rowsFor(variant, g.id).map((row) => (
                    <div key={row.id}>
                      <dt>{row.label}</dt>
                      <dd>
                        {shown(row.value)}
                        {row.note ? <small>{row.note}</small> : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          <section className="gp-group">
            <h4>All grades side by side</h4>
            <div className="gp-table-scroll">
              <table className="gp-table">
                <thead>
                  <tr>
                    <th scope="col">Specification</th>
                    {hiluxVariants.map((v) => (
                      <th key={v.id} scope="col">
                        {v.tab}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareFields.map((field) => (
                    <tr key={field.id}>
                      <th scope="row">{field.label}</th>
                      {hiluxVariants.map((v) => (
                        <td key={v.id}>{shown(specById(v, field.id).value)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </dialog>
    </section>
  );
}

const GP_TINT: [number, number, number] = [186, 150, 108];
