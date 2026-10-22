"use client";

import {
  compareFields,
  groupSource,
  hiluxVariants,
  rowsFor,
  specById,
  specGroups,
  useCaseVariant,
  VERIFY,
  type HiluxVariant,
  type SpecGroupId,
  type SpecRow,
} from "@/data/hilux";
import {
  getEnquiryServerSnapshot,
  getEnquirySnapshot,
  patchEnquiry,
  subscribeEnquiry,
} from "@/lib/enquiry";
import { cx } from "@/lib/cx";
import { nextTabIndex } from "@/lib/tabs";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";

function revealTab(id: string) {
  const tab = document.getElementById(id);
  const strip = tab?.parentElement;
  if (!tab || !strip) return;
  const tabBox = tab.getBoundingClientRect();
  const stripBox = strip.getBoundingClientRect();
  if (tabBox.left < stripBox.left) {
    strip.scrollLeft -= stripBox.left - tabBox.left + 8;
  } else if (tabBox.right > stripBox.right) {
    strip.scrollLeft += tabBox.right - stripBox.right + 8;
  }
}

function SpecValue({ value }: { value: string }) {
  if (value === VERIFY) return <span className="know-verify">Not published</span>;
  return <>{value}</>;
}

function SpecList({ rows, className }: { rows: SpecRow[]; className?: string }) {
  return (
    <dl className={className ?? "know-specs"}>
      {rows.map((row) => (
        <div key={row.id} className="know-spec">
          <dt>{row.label}</dt>
          <dd>
            <SpecValue value={row.value} />
            {row.caution ? <span className="know-caution">{row.caution}</span> : null}
            {row.note ? <span className="know-row-note">{row.note}</span> : null}
            {row.href ? (
              <a className="know-inline" href={row.href} target="_blank" rel="noopener noreferrer">
                Official page
                <span className="sr-only"> Opens in a new tab.</span>
              </a>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function useCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const apply = () => setCompact(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return compact;
}

export function HiluxDetails() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const compareRef = useRef<HTMLDialogElement>(null);
  const baseId = useId();
  const compact = useCompact();

  const enquiry = useSyncExternalStore(
    subscribeEnquiry,
    getEnquirySnapshot,
    getEnquiryServerSnapshot,
  );

  const [variantId, setVariantId] = useState(hiluxVariants[0].id);
  const [groupId, setGroupId] = useState<SpecGroupId>("overview");
  const [trackedUse, setTrackedUse] = useState(enquiry.useCase);
  const prevSelection = useRef({ variantId, groupId });

  if (enquiry.useCase !== trackedUse) {
    setTrackedUse(enquiry.useCase);
    const mapped = useCaseVariant[enquiry.useCase];
    if (mapped && hiluxVariants.some((item) => item.id === mapped)) {
      setVariantId(mapped);
    }
  }

  const variant = hiluxVariants.find((item) => item.id === variantId) ?? hiluxVariants[0];
  const group = specGroups.find((item) => item.id === groupId) ?? specGroups[0];
  const panelId = `${baseId}-panel`;

  useEffect(() => {
    patchEnquiry({ variant: variant.name, group: group.label });
  }, [variant.name, group.label]);

  useEffect(() => {
    revealTab(`${baseId}-variant-${variant.id}`);
    revealTab(`${baseId}-group-${group.id}`);
  }, [variant.id, group.id, compact, baseId]);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      gsap.registerPlugin(ScrollTrigger);
      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const reveal = gsap.from(".know-reveal", {
          opacity: 0,
          y: 28,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          paused: true,
          immediateRender: false,
          clearProps: "opacity,transform",
        });
        ScrollTrigger.create({
          trigger: section,
          start: "top 82%",
          once: true,
          onEnter: () => reveal.play(),
        });
        if (ScrollTrigger.isInViewport(section, 0.15)) reveal.play();
      });
      return () => motion.revert();
    },
    { scope: sectionRef },
  );

  useGSAP(
    () => {
      const node = contentRef.current;
      if (!node) return;
      const changed =
        prevSelection.current.variantId !== variantId || prevSelection.current.groupId !== groupId;
      prevSelection.current = { variantId, groupId };
      if (!changed) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.killTweensOf(node);
      gsap.fromTo(
        node,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "opacity,transform",
        },
      );
    },
    { dependencies: [variantId, groupId], scope: sectionRef },
  );

  function variantTabId(id: string) {
    return `${baseId}-variant-${id}`;
  }

  function groupTabId(id: string) {
    return `${baseId}-group-${id}`;
  }

  function pickVariant(id: string) {
    setVariantId(id);
    document.getElementById(variantTabId(id))?.focus();
  }

  function pickGroup(id: SpecGroupId) {
    setGroupId(id);
    document.getElementById(groupTabId(id))?.focus();
  }

  function onVariantKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextTabIndex(index, hiluxVariants.length, event.key);
    if (next === null) return;
    event.preventDefault();
    pickVariant(hiluxVariants[next].id);
  }

  function onGroupKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = nextTabIndex(index, specGroups.length, event.key);
    if (next === null) return;
    event.preventDefault();
    pickGroup(specGroups[next].id);
  }

  function scrollToHero(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("hero")?.scrollIntoView({
      block: "end",
      behavior: reduce ? "auto" : "smooth",
    });
  }

  function openCompare() {
    compareRef.current?.showModal();
  }

  return (
    <section id="know" ref={sectionRef} className="know" aria-labelledby="know-title">
      <div className="know-wrap">
        <header className="know-head know-reveal">
          <p className="know-eyebrow">Hilux</p>
          <h2 id="know-title">Know your Hilux</h2>
          <p className="know-support">Published grades, in one place, then a way to enquire.</p>
          {enquiry.useCase ? (
            <p className="know-chip">
              <span>
                Suggested for: <strong>{enquiry.useCase}</strong>
              </span>
              <a href="#hero" onClick={scrollToHero}>
                Change
              </a>
            </p>
          ) : null}
        </header>

        <div className="know-panel know-reveal">
          <div
            className="know-segments"
            role="tablist"
            aria-label="Hilux variants"
            aria-orientation="horizontal"
          >
            {hiluxVariants.map((item, index) => {
              const selected = item.id === variant.id;
              return (
                <button
                  key={item.id}
                  id={variantTabId(item.id)}
                  type="button"
                  role="tab"
                  className={cx("know-segment", selected && "is-selected")}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setVariantId(item.id)}
                  onKeyDown={(event) => onVariantKey(event, index)}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            className="know-jumps"
            role="tablist"
            aria-label="Specification groups"
            aria-orientation={compact ? "horizontal" : "vertical"}
          >
            {specGroups.map((item, index) => {
              const selected = item.id === group.id;
              return (
                <button
                  key={item.id}
                  id={groupTabId(item.id)}
                  type="button"
                  role="tab"
                  className={cx("know-jump", selected && "is-selected")}
                  aria-selected={selected}
                  aria-controls={panelId}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setGroupId(item.id)}
                  onKeyDown={(event) => onGroupKey(event, index)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            ref={contentRef}
            id={panelId}
            role="tabpanel"
            aria-labelledby={`${variantTabId(variant.id)} ${groupTabId(group.id)}`}
            className="know-content"
            tabIndex={0}
          >
            {group.id === "overview" ? (
              <Overview variant={variant} />
            ) : (
              <div className="know-group">
                <p className="know-kicker">{group.label}</p>
                <h3 className="know-variant-name">{variant.name}</h3>
                <SpecList rows={rowsFor(variant, group.id)} />
              </div>
            )}
            <p className="know-source">{groupSource[group.id]}</p>
          </div>

          <div className="know-panel-foot">
            <button type="button" className="know-compare" aria-haspopup="dialog" onClick={openCompare}>
              Compare variants
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={compareRef}
        className="know-dialog"
        aria-labelledby={`${baseId}-compare-title`}
        onClick={(event) => {
          if (event.target === compareRef.current) compareRef.current?.close();
        }}
      >
        <div className="know-dialog-card">
          <header className="know-dialog-head">
            <div>
              <h3 id={`${baseId}-compare-title`}>Compare variants</h3>
              <p>Grades published on the CFAO Hilux page.</p>
            </div>
            <button type="button" className="know-dialog-close" onClick={() => compareRef.current?.close()}>
              Close
            </button>
          </header>
          <div className="know-table-scroll">
            <table className="know-table">
              <caption className="sr-only">Side-by-side specifications for the published Hilux grades</caption>
              <thead>
                <tr>
                  <th scope="col">Specification</th>
                  {hiluxVariants.map((item) => (
                    <th key={item.id} scope="col" className={cx(item.id === variant.id && "is-selected")}>
                      {item.name}
                      {item.id === variant.id ? <span className="sr-only">, selected</span> : null}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareFields.map((field) => (
                  <tr key={field.id}>
                    <th scope="row">{field.label}</th>
                    {hiluxVariants.map((item) => {
                      const row = specById(item, field.id);
                      return (
                        <td key={item.id} className={cx(item.id === variant.id && "is-selected")}>
                          <SpecValue value={row.value} />
                          {row.caution ? <span className="know-caution">{row.caution}</span> : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </section>
  );
}

const PLATE_W = 669;
const PLATE_H = 373;

/** Trim the transparent plate so the vehicle fills the frame and stays fully in view. */
function carFrame(shot: HiluxVariant["shot"]) {
  const pad = 0.045;
  const bw = shot.x1 - shot.x0;
  const bh = shot.y1 - shot.y0;
  const x0 = Math.max(0, shot.x0 - bw * pad);
  const y0 = Math.max(0, shot.y0 - bh * pad);
  const x1 = Math.min(PLATE_W, shot.x1 + bw * pad);
  const y1 = Math.min(PLATE_H, shot.y1 + bh * pad);
  const top = (y0 / PLATE_H) * 100;
  const right = ((PLATE_W - x1) / PLATE_W) * 100;
  const bottom = ((PLATE_H - y1) / PLATE_H) * 100;
  const left = (x0 / PLATE_W) * 100;
  return {
    view: `inset(${top}% ${right}% ${bottom}% ${left}%)`,
    ratio: (x1 - x0) / (y1 - y0),
  };
}

function Overview({ variant }: { variant: HiluxVariant }) {
  const frame = carFrame(variant.shot);
  return (
    <div className="know-overview">
      <figure className="know-figure">
        <div
          className="know-figure-frame"
          style={
            {
              "--car-view": frame.view,
              aspectRatio: frame.ratio,
            } as CSSProperties
          }
        >
          <Image
            src={variant.image}
            alt={variant.imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 40rem"
            loading="lazy"
            className="know-figure-img"
          />
        </div>
        <figcaption>
          <span>{variant.name}</span>
          <span>
            Cab: <SpecValue value={variant.cab} />
          </span>
          <span className="know-figure-note">
            Concept illustration. Not an official photograph of this grade, and not a confirmed configuration.
          </span>
        </figcaption>
      </figure>
      <div>
        <p className="know-kicker">Overview</p>
        <h3 className="know-variant-name">{variant.name}</h3>
        <SpecList rows={variant.facts} className="know-facts" />
      </div>
      <p className="know-best">
        <span>Best for</span>
        <SpecValue value={variant.bestFor.value} />
        {variant.bestFor.note ? <span className="know-row-note">{variant.bestFor.note}</span> : null}
      </p>
    </div>
  );
}
