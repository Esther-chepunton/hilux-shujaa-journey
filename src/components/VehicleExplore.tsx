"use client";

import { AssetFrame } from "@/components/AssetFrame";
import { OutboundLink } from "@/components/OutboundLink";
import { SectionIntro } from "@/components/SectionIntro";
import { accessories, accessoryDisclaimer } from "@/data/accessories";
import { vehicleGrades, vehicleSource } from "@/data/vehicles";
import { cx } from "@/lib/cx";
import { track } from "@/lib/analytics";
import { nextTabIndex } from "@/lib/tabs";
import { useId, useState } from "react";

const specRows = [
  ["Engine", "engine"],
  ["Power", "power"],
  ["Torque", "torque"],
  ["Transmission", "transmission"],
  ["Fuel use, as published", "consumption"],
  ["Tank", "tank"],
  ["Drivetrain", "drivetrain"],
  ["Dimensions", "dimensions"],
  ["Wheelbase", "wheelbase"],
] as const;

export function VehicleExplore() {
  const [gradeId, setGradeId] = useState(vehicleGrades[0].id);
  const [accessoryIds, setAccessoryIds] = useState<string[]>([]);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const baseId = useId();
  const grade = vehicleGrades.find((item) => item.id === gradeId) ?? vehicleGrades[0];
  const preview = accessories.find((item) => item.id === previewId) ?? null;

  function selectGrade(id: string) {
    setGradeId(id);
    track({ name: "vehicle_configuration_selected", section: "explore", id });
  }

  function toggleAccessory(id: string) {
    const selected = accessoryIds.includes(id);
    const next = selected ? accessoryIds.filter((item) => item !== id) : [...accessoryIds, id];
    setAccessoryIds(next);
    setPreviewId(selected ? (next.at(-1) ?? null) : id);
  }

  return (
    <section id="explore" className="scroll-mt-36 bg-paper-deep py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionIntro stage="Explore" title="Explore your Hilux.">
          <p>
            These are the grades listed on the CFAO Mobility Kenya Hilux page reviewed on {vehicleSource.reviewed}. The list is partial. Figures are repeated from that page, not completed or corrected here.
          </p>
        </SectionIntro>

        <div id="configuration" className="scroll-mt-36 mt-12 grid gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Published Hilux grades. Arrow keys move between grades."
            aria-orientation="vertical"
            className="grid content-start gap-2 lg:col-span-4"
          >
            {vehicleGrades.map((item, index) => {
              const selected = item.id === grade.id;
              return (
                <button
                  key={item.id}
                  id={`${baseId}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className={cx("choice w-full", selected && "choice-active")}
                  onClick={() => selectGrade(item.id)}
                  onKeyDown={(event) => {
                    const next = nextTabIndex(index, vehicleGrades.length, event.key);
                    if (next === null) return;
                    event.preventDefault();
                    const nextItem = vehicleGrades[next];
                    selectGrade(nextItem.id);
                    document.getElementById(`${baseId}-tab-${nextItem.id}`)?.focus();
                  }}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${grade.id}`}
            className="lg:col-span-8"
          >
            <AssetFrame
              assetKey={grade.assetKey}
              tone="light"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
            <h3 className="mt-6 font-display text-4xl leading-none tracking-tight">{grade.name}</h3>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{grade.summary}</p>
          </div>
        </div>

        <dl className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          {specRows.map(([label, key]) => (
            <div key={key} className="bg-paper px-4 py-4">
              <dt className="type-label text-muted">{label}</dt>
              <dd className="mt-2 text-base leading-6">
                {key === "consumption" ? (
                  <>
                    {grade.consumptionLitresPer100Km}
                    <span className="text-muted"> · </span>
                    {grade.consumptionKmPerLitre}
                    {grade.consumptionNote ? (
                      <span className="mt-2 block text-sm leading-6 text-ink">{grade.consumptionNote}</span>
                    ) : null}
                  </>
                ) : (
                  grade[key]
                )}
              </dd>
            </div>
          ))}
          <div className="bg-paper px-4 py-4 sm:col-span-2">
            <dt className="type-label text-muted">Safety, as published</dt>
            <dd className="mt-2 text-base leading-6">{grade.safety}</dd>
          </div>
          <div className="bg-paper px-4 py-4 sm:col-span-2">
            <dt className="type-label text-muted">Equipment, as published</dt>
            <dd className="mt-2 text-base leading-6">{grade.equipment}</dd>
          </div>
        </dl>

        <div className="mt-14">
          <h3 className="font-display text-3xl tracking-tight">Published comparison</h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Swipe sideways on a small screen. The highlighted row is the grade selected above.
          </p>
          <div className="mt-5 grid grid-cols-1 border border-line">
            <div className="overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of Hilux grades published by CFAO Mobility Kenya
              </caption>
              <thead className="bg-ink text-paper">
                <tr>
                  {["Grade", "Engine", "Power", "Transmission", "Published fuel use", "Tank"].map((heading) => (
                    <th key={heading} scope="col" className="px-3 py-3 font-medium">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vehicleGrades.map((item) => {
                  const selected = item.id === grade.id;
                  return (
                    <tr key={item.id} className={selected ? "bg-paper" : "bg-paper-deep/40"}>
                      <th scope="row" className="px-3 py-3 font-semibold">
                        {item.name}
                        {selected ? <span className="sr-only">, selected</span> : null}
                      </th>
                      <td className="px-3 py-3">{item.engine}</td>
                      <td className="px-3 py-3">{item.power}</td>
                      <td className="px-3 py-3">{item.transmission}</td>
                      <td className="px-3 py-3">
                        {item.consumptionLitresPer100Km}
                        {" · "}
                        {item.consumptionKmPerLitre}
                        {item.consumptionConsistent ? "" : " · figures disagree"}
                      </td>
                      <td className="px-3 py-3">{item.tank}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
            {vehicleSource.partial} {vehicleSource.dimensionNote} {vehicleSource.abbreviationNote} Source:{" "}
            <OutboundLink
              href={vehicleSource.url}
              event="official_vehicle_information_clicked"
              section="explore"
              className="underline decoration-line underline-offset-4"
            >
              {vehicleSource.publisher} Hilux page
            </OutboundLink>
            , reviewed {vehicleSource.reviewed}.
          </p>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <h3 className="font-display text-3xl tracking-tight">Illustrative accessories</h3>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{accessoryDisclaimer}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="group" aria-label="Illustrative accessories">
            {accessories.map((item) => {
              const pressed = accessoryIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={pressed}
                  className={cx("choice w-full sm:w-auto", pressed && "choice-active")}
                  onClick={() => toggleAccessory(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            {preview ? (
              <AssetFrame assetKey={preview.assetKey} tone="light" sizes="(min-width: 1024px) 40vw, 100vw" />
            ) : (
              <div className="grid min-h-48 place-items-center border border-dashed border-line px-6 py-10 text-center text-sm leading-6 text-muted">
                Select an illustration to preview it. Nothing is added to a vehicle until an official option is confirmed.
              </div>
            )}
            <div>
              {preview ? (
                <>
                  <h4 className="font-display text-3xl tracking-tight">{preview.label}</h4>
                  <p className="mt-4 text-base leading-7 text-muted">{preview.body}</p>
                </>
              ) : (
                <p className="text-base leading-7 text-muted">
                  Published equipment for the selected grade is listed above. These toggles are separate, and they are not a configurator.
                </p>
              )}
              {accessoryIds.length > 0 ? (
                <p className="mt-6 text-sm leading-6">
                  Illustrations selected: {accessories.filter((item) => accessoryIds.includes(item.id)).map((item) => item.label).join(", ")}.
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
