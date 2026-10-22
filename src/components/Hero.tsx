"use client";

/* eslint-disable @next/next/no-img-element -- Stacked cutouts crossfade with GSAP on opacity and transform. */

import {
  heroClosing,
  heroDefault,
  heroDust,
  heroScenes,
  heroUseCases,
  sceneById,
  type HeroAsset,
  type UseCaseId,
} from "@/data/shujaaHero";
import { setHeroUseCase } from "@/lib/enquiry";
import { cx } from "@/lib/cx";
import { track } from "@/lib/measure";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";

type AssetState = "loading" | "ok" | "missing";

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

function useImage(src: string): AssetState {
  const [state, setState] = useState<AssetState>(src ? "loading" : "missing");
  useEffect(() => {
    if (!src) return;
    let cancel = false;
    const img = new Image();
    img.onload = () => {
      if (!cancel) setState("ok");
    };
    img.onerror = () => {
      if (!cancel) setState("missing");
    };
    img.src = src;
    return () => {
      cancel = true;
    };
  }, [src]);
  return state;
}

function Missing({ role, file }: { role: string; file: string }) {
  return (
    <span className="shujaa-missing">
      <span>{role}</span>
      <strong>{file}</strong>
    </span>
  );
}

function PlateFace({ asset, mobile }: { asset: HeroAsset; mobile?: boolean }) {
  const state = useImage(asset.src);
  const className = mobile ? "shujaa-plate-m" : "shujaa-plate-d";
  if (state === "missing") {
    return (
      <span className={className}>
        <Missing role={mobile ? "Background, 9:16" : "Background, 16:9"} file={asset.label} />
      </span>
    );
  }
  if (state !== "ok") return null;
  return <img className={className} src={asset.src} alt="" draggable={false} />;
}

function CarFace({ asset, alt, hidden }: { asset: HeroAsset; alt: string; hidden: boolean }) {
  const state = useImage(asset.src);
  if (state === "missing") return <Missing role="Vehicle, transparent PNG" file={asset.label} />;
  if (state !== "ok") return null;
  return <img src={asset.src} alt={hidden ? "" : alt} draggable={false} />;
}

function ThumbShot({ bg, car }: { bg: HeroAsset; car: HeroAsset }) {
  const bgState = useImage(bg.src);
  const carState = useImage(car.src);
  return (
    <span className="shujaa-thumb-shot">
      {bgState === "ok" ? <img src={bg.src} alt="" draggable={false} /> : null}
      {bgState === "missing" ? <Missing role="Background" file={bg.label} /> : null}
      {carState === "ok" ? (
        <img className="shujaa-thumb-car" src={car.src} alt="" draggable={false} />
      ) : null}
    </span>
  );
}

function StoryBody({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || open) return;
    const measure = () => setOverflows(node.scrollHeight > node.clientHeight + 2);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open, text]);

  return (
    <>
      <p ref={ref} className={cx("shujaa-body", open && "is-open")}>
        {text}
      </p>
      {overflows || open ? (
        <button type="button" className="shujaa-more" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Show less" : "Read more"}
        </button>
      ) : null}
    </>
  );
}

function LogoLockup() {
  return (
    <p className="shujaa-logo shujaa-reveal">
      <span className="shujaa-logo-mark">Korava</span>
      <span className="shujaa-logo-note">Independent concept</span>
    </p>
  );
}

function scrollToKnow(event: ReactMouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("know")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function sceneKey(id: UseCaseId | null) {
  return id ?? "default";
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<UseCaseId | null>(null);
  const lockedRef = useRef(false);
  const [active, setActive] = useState<UseCaseId | null>(null);
  const [shown, setShown] = useState<UseCaseId | null>(null);
  const dustBack = useImage(heroDust.back.src);
  const dustFront = useImage(heroDust.front.src);
  const shownScene = sceneById(shown);

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      let cancelled = false;
      let intro: gsap.core.Timeline | null = null;
      let breatheTween: gsap.core.Tween | null = null;
      let removeMove: (() => void) | null = null;
      let safety = 0;

      const finishIntro = () => {
        window.clearTimeout(safety);
        if (cancelled) return;
        root.dataset.intro = "done";
        lockedRef.current = false;
      };

      const boot = async () => {
        await Promise.race([
          Promise.all([preload(heroDefault.bg.src), preload(heroDefault.car.src)]),
          new Promise((resolve) => window.setTimeout(resolve, 1200)),
        ]);
        if (cancelled) return;
        root.dataset.ready = "true";
        heroUseCases.forEach((scene) => {
          [scene.bg.src, scene.bgMobile.src, scene.car.src].forEach((src) => {
            const img = new Image();
            img.src = src;
          });
        });

        if (reduce) {
          finishIntro();
          return;
        }

        const bg = root.querySelector<HTMLElement>(".shujaa-bg-scale");
        const ghost = root.querySelector<HTMLElement>(".shujaa-ghost");
        const car = root.querySelector<HTMLElement>("[data-car='default']");
        const breathe = root.querySelector<HTMLElement>(".shujaa-car-breathe");
        const reveals = root.querySelectorAll<HTMLElement>(".shujaa-reveal");
        const dust = root.querySelector<HTMLElement>("[data-dust='back']");

        intro = gsap.timeline({ onComplete: finishIntro });
        safety = window.setTimeout(finishIntro, 2200);
        if (bg) intro.fromTo(bg, { scale: 1.08 }, { scale: 1, duration: 1.4, ease: "power2.out" }, 0);
        if (ghost) intro.fromTo(ghost, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" }, 0.05);
        if (car) {
          intro.fromTo(
            car,
            { scale: 0.7, y: 40, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 1.6, ease: "power3.out" },
            0.12,
          );
        }
        if (dust) intro.fromTo(dust, { opacity: 0 }, { opacity: 0.45, duration: 0.9, ease: "power1.out" }, 0.45);
        if (reveals.length) {
          intro.fromTo(
            reveals,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power2.out" },
            1.15,
          );
        }

        if (breathe) {
          breatheTween = gsap.to(breathe, {
            y: -2,
            duration: 2.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        if (fine) {
          const bgShift = root.querySelector<HTMLElement>(".shujaa-bg-parallax");
          const ghostShift = root.querySelector<HTMLElement>(".shujaa-ghost-parallax");
          const carShift = root.querySelector<HTMLElement>(".shujaa-car-parallax");
          const bgX = gsap.quickTo(bgShift, "x", { duration: 0.8, ease: "power2.out" });
          const bgY = gsap.quickTo(bgShift, "y", { duration: 0.8, ease: "power2.out" });
          const ghostX = gsap.quickTo(ghostShift, "x", { duration: 0.8, ease: "power2.out" });
          const ghostY = gsap.quickTo(ghostShift, "y", { duration: 0.8, ease: "power2.out" });
          const carX = gsap.quickTo(carShift, "x", { duration: 0.8, ease: "power2.out" });
          const carY = gsap.quickTo(carShift, "y", { duration: 0.8, ease: "power2.out" });
          const onMove = (event: MouseEvent) => {
            const nx = (event.clientX / window.innerWidth - 0.5) * 2;
            const ny = (event.clientY / window.innerHeight - 0.5) * 2;
            bgX(-nx * 6);
            bgY(-ny * 6);
            ghostX(-nx * 12);
            ghostY(-ny * 12);
            carX(-nx * 20);
            carY(-ny * 20);
          };
          root.addEventListener("mousemove", onMove);
          const resetShift = () => {
            bgX(0);
            bgY(0);
            ghostX(0);
            ghostY(0);
            carX(0);
            carY(0);
          };
          window.addEventListener("resize", resetShift);
          removeMove = () => {
            root.removeEventListener("mousemove", onMove);
            window.removeEventListener("resize", resetShift);
          };
        }
      };

      void boot();

      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        intro?.kill();
        breatheTween?.kill();
        removeMove?.();
      };
    },
    { scope: heroRef },
  );

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const back = root.querySelector<HTMLElement>("[data-dust='back'] img");
      const front = root.querySelector<HTMLElement>("[data-dust='front'] img");
      const tweens: gsap.core.Tween[] = [];
      if (back) {
        tweens.push(gsap.to(back, { xPercent: -8, duration: 20, ease: "none", repeat: -1, yoyo: true }));
      }
      if (front) {
        tweens.push(gsap.to(front, { xPercent: -5, duration: 28, ease: "none", repeat: -1, yoyo: true }));
      }
      return () => tweens.forEach((tween) => tween.kill());
    },
    { dependencies: [dustBack, dustFront], scope: heroRef },
  );

  function node(kind: "plate" | "car", id: string) {
    return heroRef.current?.querySelector<HTMLElement>(`[data-${kind}="${id}"]`) ?? null;
  }

  function choose(id: UseCaseId) {
    if (lockedRef.current) return;
    const prev = activeRef.current;
    const next = prev === id ? null : id;
    const from = sceneKey(prev);
    const to = sceneKey(next);
    activeRef.current = next;
    setActive(next);
    setHeroUseCase(next ? sceneById(next).enquiry : "");
    track("use_case_selected", { useCase: next ?? "default" });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = heroRef.current;
    const story = storyRef.current;
    if (reduce || !root || !story) {
      const plateOut = node("plate", from);
      const plateIn = node("plate", to);
      const carOut = node("car", from);
      const carIn = node("car", to);
      if (plateOut) gsap.set(plateOut, { opacity: 0 });
      if (plateIn) gsap.set(plateIn, { opacity: 1 });
      if (carOut) gsap.set(carOut, { opacity: 0, y: 0, scale: 1 });
      if (carIn) gsap.set(carIn, { opacity: 1, y: 0, scale: 1 });
      setShown(next);
      return;
    }

    const plateOut = node("plate", from);
    const plateIn = node("plate", to);
    const carOut = node("car", from);
    const carIn = node("car", to);
    const dust = root.querySelector<HTMLElement>("[data-dust='back']");

    lockedRef.current = true;
    root.dataset.busy = "true";
    const timeline = gsap.timeline({
      onComplete: () => {
        lockedRef.current = false;
        root.dataset.busy = "false";
      },
    });
    timeline.to(story, { opacity: 0, duration: 0.2, ease: "power1.out" }, 0);
    if (plateOut) timeline.to(plateOut, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, 0);
    if (plateIn) timeline.to(plateIn, { opacity: 1, duration: 0.6, ease: "power1.inOut" }, 0);
    if (carOut) timeline.to(carOut, { y: 12, opacity: 0, duration: 0.45, ease: "power2.in" }, 0);
    if (carIn) {
      timeline.fromTo(
        carIn,
        { y: -12, scale: 0.98, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
        0,
      );
    }
    if (dust) {
      timeline.fromTo(dust, { opacity: 0.45 }, { opacity: 0.9, duration: 0.22, yoyo: true, repeat: 1, ease: "power1.out" }, 0.12);
    }
    timeline.add(() => setShown(next), 0.2);
    timeline.to(story, { opacity: 1, duration: 0.4, ease: "power1.out" }, 0.5);
  }

  const liveKey = sceneKey(active);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="shujaa"
      data-intro="pending"
      data-busy="false"
      data-ready="false"
      aria-label="The Shujaa Hilux"
    >
      <div className="shujaa-bg-parallax">
        <div className="shujaa-bg-scale">
          {heroScenes.map((scene) => (
            <div
              key={scene.id}
              className={cx("shujaa-plate", scene.id === "default" && "is-live")}
              data-plate={scene.id}
              aria-hidden="true"
            >
              <PlateFace asset={scene.bg} />
              <PlateFace asset={scene.bgMobile} mobile />
            </div>
          ))}
        </div>
      </div>

      <div className="shujaa-shade" aria-hidden="true" />

      <div className="shujaa-ghost-parallax">
        <p className="shujaa-ghost" aria-hidden="true">
          HILUX
        </p>
      </div>

      {dustBack === "ok" ? (
        <div className="shujaa-dust shujaa-dust-back" data-dust="back" aria-hidden="true">
          <img src={heroDust.back.src} alt="" draggable={false} />
        </div>
      ) : null}

      <div className="shujaa-car-parallax">
        <div className="shujaa-car-stage">
        <div className="shujaa-car-breathe">
          {heroScenes.map((scene) => {
            const hidden = scene.id !== liveKey;
            return (
              <div
                key={scene.id}
                className={cx("shujaa-car", scene.id === "default" && "is-live")}
                data-car={scene.id}
                aria-hidden={hidden}
              >
                <CarFace asset={scene.car} alt={scene.carAlt} hidden={hidden} />
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {dustFront === "ok" ? (
        <div className="shujaa-dust shujaa-dust-front" data-dust="front" aria-hidden="true">
          <img src={heroDust.front.src} alt="" draggable={false} />
        </div>
      ) : null}

      <div className="shujaa-ground" aria-hidden="true" />

      <LogoLockup />

      <div className="shujaa-thumbs-anchor">
      <div className="shujaa-thumbs shujaa-reveal" role="group" aria-label="Choose a Hilux journey">
        {heroUseCases.map((scene) => {
          const id = scene.id as UseCaseId;
          const pressed = active === id;
          return (
            <button
              key={scene.id}
              type="button"
              className="shujaa-thumb"
              aria-pressed={pressed}
              aria-label={scene.label}
              onClick={() => choose(id)}
            >
              <ThumbShot bg={scene.bg} car={scene.car} />
              <span className="shujaa-thumb-pill">{scene.label}</span>
            </button>
          );
        })}
      </div>
      </div>

      <div className="shujaa-copy">
        <div className="shujaa-brand">
          <h1 className="shujaa-wordmark shujaa-reveal">THE SHUJAA</h1>
          <p className="shujaa-sub shujaa-reveal">TOYOTA HILUX</p>
        </div>
        <div className="shujaa-tale">
          <div className="shujaa-story shujaa-reveal" ref={storyRef}>
            {shownScene.panel ? (
              <>
                <p className="shujaa-tag">{shownScene.panel.tag}</p>
                <h2 className="shujaa-headline">{shownScene.panel.headline}</h2>
                <StoryBody key={shownScene.id} text={shownScene.panel.story} />
                <p className="shujaa-moment">{shownScene.panel.moment}</p>
                <p className="shujaa-panel-intro">{shownScene.panel.panelIntro}</p>
                <p className="shujaa-scene-close">{shownScene.panel.closing}</p>
              </>
            ) : (
              <p className="shujaa-lede">{shownScene.lede}</p>
            )}
          </div>
          <p className="shujaa-beat shujaa-reveal">{heroClosing.line}</p>
          <a className="shujaa-see shujaa-reveal" href="#know" onClick={scrollToKnow}>
            {heroClosing.button}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
