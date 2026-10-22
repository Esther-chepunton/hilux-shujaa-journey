"use client";

import { AssetFrame } from "@/components/AssetFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { businessUses } from "@/data/businessUses";
import { cx } from "@/lib/cx";
import { track } from "@/lib/analytics";
import { nextTabIndex } from "@/lib/tabs";
import { useId, useState } from "react";

export function BusinessUseSection() {
  const [activeId, setActiveId] = useState(businessUses[0].id);
  const baseId = useId();
  const active = businessUses.find((item) => item.id === activeId) ?? businessUses[0];

  function select(id: string) {
    setActiveId(id);
    track({ name: "business_use_selected", section: "discover", id });
  }

  return (
    <section id="work" className="scroll-mt-36 bg-paper py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionIntro stage="Discover" title="Built around your work.">
          <p>
            Choose a kind of work to see the context beside it. The notes stay neutral: they describe the pattern of use, and they do not claim that a Hilux grade can carry a particular load.
          </p>
        </SectionIntro>
        <div
          role="tablist"
          aria-label="Business use. Arrow keys move between categories."
          className="mt-12 grid gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {businessUses.map((item, index) => {
            const selected = item.id === active.id;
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
                onClick={() => select(item.id)}
                onKeyDown={(event) => {
                  const next = nextTabIndex(index, businessUses.length, event.key);
                  if (next === null) return;
                  event.preventDefault();
                  const nextItem = businessUses[next];
                  select(nextItem.id);
                  document.getElementById(`${baseId}-tab-${nextItem.id}`)?.focus();
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14"
        >
          <AssetFrame
            assetKey={active.assetKey}
            tone="light"
            sizes="(min-width: 1024px) 52vw, 100vw"
          />
          <div>
            <h3 className="font-display text-4xl leading-none tracking-tight">{active.title}</h3>
            <p className="mt-5 text-lg leading-relaxed text-muted">{active.body}</p>
            <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm leading-6">
              {active.notes.map((note) => (
                <li key={note} className="grid grid-cols-[auto_1fr] gap-3">
                  <span aria-hidden="true" className="mt-2 h-px w-4 bg-accent" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
