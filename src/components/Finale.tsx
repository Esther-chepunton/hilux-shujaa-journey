"use client";

/* eslint-disable @next/next/no-img-element -- the closing truck rolls in with GSAP. */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";
import { DustField, type DustEmitter } from "@/components/DustField";
import { sectionDisclaimer } from "@/data/hilux";
import { site } from "@/data/site";

/**
 * The close: golden hour, the truck rolls up and stops, two clear next steps.
 * In this concept the buttons open a notice about how they would hand over.
 */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  const power = useRef(0);
  const emitter = useRef<DustEmitter>({ x: 0.62, y: 0.86, w: 0.2 });

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", once: true } })
        .from(q(".fn-truck"), { xPercent: 70, duration: 1.8, ease: "power3.out" }, 0)
        .fromTo(power, { current: 1.3 }, { current: 0.1, duration: 2.2, ease: "power2.out" }, 0)
        .to(q(".fn-truck"), { y: 5, duration: 0.15, ease: "power1.in" }, 1.55)
        .to(q(".fn-truck"), { y: 0, duration: 0.6, ease: "elastic.out(1, 0.45)" }, 1.7)
        .from(q(".fn-reveal"), { y: 30, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.4);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="enquire" className="fn" aria-labelledby="fn-title">
      <div className="fn-sky" aria-hidden="true">
        <img src="/images/general.jpg" alt="" loading="lazy" draggable={false} />
      </div>
      <DustField power={power} emitter={emitter} wind={110} className="fn-dust" />

      <div className="fn-copy">
        <h2 id="fn-title" className="fn-title fn-reveal">
          Wherever you&rsquo;re going.
        </h2>
        <p className="fn-lede fn-reveal">Whatever your journey is, it deserves a Hilux. Ready when you are.</p>
        <div className="fn-actions fn-reveal">
          <Link className="fn-btn fn-btn-solid" href="/notice#quote">
            Request a quote
          </Link>
          <Link className="fn-btn" href="/notice#test-drive">
            Book a test drive
          </Link>
        </div>
      </div>

      <div className="fn-car">
        <span className="fn-shadow" aria-hidden="true" />
        <img
          className="fn-truck"
          src="/images/herocar.png"
          alt="Concept illustration of a dusty black Hilux double cab."
          loading="lazy"
          draggable={false}
        />
      </div>

      <footer className="fn-foot">
        <p className="fn-mark">Korava</p>
        <p>{site.disclaimer}</p>
        <p>{sectionDisclaimer}</p>
        <p>Vehicle images are concept illustrations, not an exact record of a published configuration. No personal information is collected.</p>
      </footer>
    </section>
  );
}
