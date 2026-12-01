"use client";

/* eslint-disable @next/next/no-img-element -- layered cutouts animated with GSAP transforms. */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { DustField, type DustEmitter } from "@/components/DustField";

const WORD = "THE SHUJAA";

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });
}

/**
 * The opening: dawn breaks over the road and the truck drives up it towards you,
 * dragging dust behind it. Scrolling away, it keeps coming and passes the camera.
 */
export function Arrival() {
  const root = useRef<HTMLElement>(null);
  const power = useRef(0);
  const emitter = useRef<DustEmitter>({ x: 0.5, y: 0.55, w: 0.02 });

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const truck = q(".arr-truck")[0] as HTMLElement;

      // the dust follows the truck's rear wheels wherever the tween puts it
      const trackDust = () => {
        const r = truck.getBoundingClientRect();
        const box = el.getBoundingClientRect();
        emitter.current = {
          x: (r.left + r.width * 0.32 - box.left) / box.width,
          y: (r.top + r.height * 0.86 - box.top) / box.height,
          w: (r.width / box.width) * 0.55,
        };
      };

      if (reduce) {
        el.dataset.state = "arrived";
        return;
      }

      gsap.set(q(".arr-letter"), { yPercent: 115 });
      gsap.set(q("[data-arr-text]"), { autoAlpha: 0, y: 16 });
      gsap.set(truck, { xPercent: 4, yPercent: -78, scale: 0.16, autoAlpha: 0 });
      gsap.set(q(".arr-shadow"), { scale: 0.16, autoAlpha: 0, yPercent: -900 });

      let tl: gsap.core.Timeline | null = null;
      void Promise.race([
        Promise.all([preload("/images/herobakground.jpg"), preload("/images/herocar.png")]),
        new Promise((r) => setTimeout(r, 1500)),
      ]).then(() => {
        el.dataset.state = "rolling";
        tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl
          // pre-dawn to first light
          .to(q(".arr-night"), { autoAlpha: 0, duration: 2.6, ease: "power1.inOut" }, 0)
          .fromTo(q(".arr-sun"), { yPercent: 70, scale: 0.6, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, duration: 2.8, ease: "power2.out" }, 0)
          .fromTo(q(".arr-plate"), { scale: 1.12 }, { scale: 1, duration: 3.2, ease: "power2.out" }, 0)
          // the drive: from the bend in the road to right in front of you
          .to(truck, { autoAlpha: 1, duration: 0.4 }, 0.5)
          .to(truck, { xPercent: 0, yPercent: 0, scale: 1, duration: 2.6, ease: "power3.out", onUpdate: trackDust }, 0.5)
          .to(q(".arr-shadow"), { scale: 1, autoAlpha: 1, yPercent: 0, duration: 2.6, ease: "power3.out" }, 0.5)
          .to(power, { current: 1.4, duration: 0.6, ease: "power1.out" }, 0.5)
          .to(power, { current: 0.25, duration: 1.6, ease: "power2.inOut" }, 2.2)
          // the suspension settles
          .to(truck, { y: 6, duration: 0.18, ease: "power1.in" }, 3.0)
          .to(truck, { y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" }, 3.18)
          // the name lands, one letter at a time
          .to(q(".arr-letter"), { yPercent: 0, duration: 0.7, stagger: 0.045, ease: "back.out(1.6)" }, 2.7)
          .to(q("[data-arr-text]"), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 3.2)
          .call(() => {
            el.dataset.state = "arrived";
          });
      });

      // scrolling away: the truck keeps coming and passes the camera; the sky lags behind
      const out = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      out
        .to(q(".arr-plate"), { yPercent: 12, ease: "none" }, 0)
        .to(q(".arr-title"), { yPercent: -60, autoAlpha: 0, ease: "none" }, 0)
        .to(q(".arr-foot"), { autoAlpha: 0, ease: "none" }, 0)
        .to(q(".arr-car"), { scale: 1.45, yPercent: 22, ease: "none" }, 0)
        .to(power, { current: 0.9, ease: "none" }, 0);

      return () => {
        tl?.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="arr" data-state="waiting" aria-label="The Shujaa">
      <div className="arr-sky" aria-hidden="true">
        <img className="arr-plate" src="/images/herobakground.jpg" alt="" draggable={false} />
        <span className="arr-sun" />
        <span className="arr-night" />
      </div>

      <DustField power={power} emitter={emitter} wind={-90} className="arr-dust" />

      <div className="arr-car">
        <span className="arr-shadow" aria-hidden="true" />
        <img
          className="arr-truck"
          src="/images/herocar.png"
          alt="Concept illustration of a dusty black Hilux double cab, front three-quarter view."
          width={669}
          height={373}
          draggable={false}
        />
      </div>

      <div className="arr-title">
        <h1 className="arr-word" aria-label="The Shujaa">
          {WORD.split("").map((ch, i) => (
            <span key={i} className="arr-mask" aria-hidden="true">
              <span className="arr-letter">{ch === " " ? " " : ch}</span>
            </span>
          ))}
        </h1>
      </div>

      <div className="arr-foot">
        <p className="arr-lede" data-arr-text>
          Every shujaa has somewhere to be. Early mornings, rough roads, big plans.
        </p>
        <a className="arr-cue" href="#journeys" data-arr-text>
          Ride along <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
