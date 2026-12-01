"use client";

/* eslint-disable @next/next/no-img-element -- scenes and cutouts are moved with GSAP transforms. */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { DustField, type DustEmitter } from "@/components/DustField";
import { heroUseCases } from "@/data/shujaaHero";

const ROADS = heroUseCases.map((scene, i) => ({
  id: scene.id,
  n: String(i + 1),
  label: scene.label,
  bg: scene.bg.src,
  truck: scene.car.src,
  alt: scene.carAlt,
  ...scene.panel!,
}));

/**
 * Four roads, one truck. On wide screens the section pins and the country rolls past
 * sideways while the truck holds the middle of the frame; the dust thickens with your
 * scroll speed. On phones, or with reduced motion, the roads simply stack.
 */
export function Journeys() {
  const root = useRef<HTMLElement>(null);
  const power = useRef(0.35);
  const emitter = useRef<DustEmitter>({ x: 0.43, y: 0.86, w: 0.12 });
  const [active, setActive] = useState(0);
  const jump = useRef<(i: number) => void>(() => {});

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        el.dataset.mode = "drive";
        const track = q(".jr-track")[0] as HTMLElement;
        const trucks = q(".jr-truck") as HTMLElement[];
        const bob = q(".jr-bob")[0] as HTMLElement;
        const n = ROADS.length;
        let current = 0;
        let speed = 0;

        gsap.set(trucks, { autoAlpha: 0 });
        gsap.set(trucks[0], { autoAlpha: 1 });

        const swap = (i: number) => {
          if (i === current) return;
          const from = trucks[current];
          const to = trucks[i];
          current = i;
          setActive(i);
          // a dip on the suspension and a gust of dust while the load changes
          gsap.timeline()
            .to(bob, { y: 7, duration: 0.16, ease: "power1.in" })
            .to(bob, { y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
          gsap.to(from, { autoAlpha: 0, duration: 0.35, ease: "power1.out" });
          gsap.fromTo(to, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out" });
          gsap.fromTo(power, { current: 1.6 }, { current: 0.6, duration: 1.2, ease: "power2.out" });
        };

        const distance = () => track.scrollWidth - window.innerWidth;
        const drive = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            pin: q(".jr-pin")[0],
            start: "top top",
            end: () => `+=${distance() * 1.15}`,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              swap(Math.round(self.progress * (n - 1)));
              speed = Math.min(1.8, Math.abs(self.getVelocity()) / 1400);
              gsap.set(q(".jr-meter-fill"), { scaleX: self.progress });
            },
          },
        });

        // each scene drifts inside its frame as it passes (layered parallax)
        q(".jr-scene-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -6 },
            {
              xPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: (img as HTMLElement).parentElement!, containerAnimation: drive, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        // the words arrive a beat after their road does
        q(".jr-copy").forEach((copy) => {
          gsap.from(copy, {
            x: 120,
            autoAlpha: 0,
            ease: "power2.out",
            scrollTrigger: { trigger: copy as HTMLElement, containerAnimation: drive, start: "left 92%", end: "left 55%", scrub: true },
          });
        });

        // wheels on gravel: a little bounce and more dust while you're moving
        const tick = () => {
          speed *= 0.94;
          power.current += (0.35 + speed - power.current) * 0.08;
          if (speed > 0.05) gsap.set(bob, { rotation: Math.sin(performance.now() / 70) * 0.25 * speed });
        };
        gsap.ticker.add(tick);

        jump.current = (i: number) => {
          const st = drive.scrollTrigger!;
          window.scrollTo({ top: st.start + (st.end - st.start) * (i / (n - 1)), behavior: "smooth" });
        };

        return () => {
          gsap.ticker.remove(tick);
          el.dataset.mode = "stack";
          jump.current = () => {};
        };
      });

      mm.add("(max-width: 899px), (prefers-reduced-motion: reduce)", () => {
        el.dataset.mode = "stack";
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="journeys" className="jr" data-mode="stack" aria-labelledby="jr-title">
      <div className="jr-pin">
        <header className="jr-head">
          <h2 id="jr-title" className="jr-title">
            Four roads.
            <br />
            One truck.
          </h2>
          <nav className="jr-index" aria-label="Choose a road">
            {ROADS.map((road, i) => (
              <button
                key={road.id}
                type="button"
                className="jr-chip"
                aria-current={active === i ? "true" : undefined}
                onClick={() => jump.current(i)}
              >
                <span className="jr-chip-n">{road.n}</span>
                {road.label}
              </button>
            ))}
            <span className="jr-meter" aria-hidden="true">
              <span className="jr-meter-fill" />
            </span>
          </nav>
        </header>

        <div className="jr-track">
          {ROADS.map((road) => (
            <article key={road.id} className="jr-road" aria-labelledby={`jr-${road.id}`}>
              <div className="jr-scene" aria-hidden="true">
                <img className="jr-scene-img" src={road.bg} alt="" loading="lazy" draggable={false} />
              </div>
              <div className="jr-copy">
                <p className="jr-tag">{road.tag}</p>
                <h3 id={`jr-${road.id}`} className="jr-headline">
                  {road.headline}
                </h3>
                <p className="jr-story">{road.story}</p>
                <p className="jr-moment">{road.moment}</p>
              </div>
              {/* phones and reduced motion: each road carries its own truck */}
              <img className="jr-own-truck" src={road.truck} alt={road.alt} loading="lazy" draggable={false} />
            </article>
          ))}
        </div>

        <DustField power={power} emitter={emitter} wind={-160} className="jr-dust" />

        <div className="jr-stage" aria-hidden="true">
          <div className="jr-bob">
            <span className="jr-shadow" />
            {ROADS.map((road) => (
              <img key={road.id} className="jr-truck" src={road.truck} alt="" draggable={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
