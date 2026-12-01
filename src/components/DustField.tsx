"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

/**
 * Dust kicked up by the wheels. A cheap canvas particle system:
 * one pre-rendered soft sprite, drawn many times with varying size and alpha.
 *
 * `power` is a live 0–1(+) value the parent can change every frame (speed, a gust).
 * `emitter` is where dust is born, in fractions of the canvas.
 */
export type DustEmitter = { x: number; y: number; w: number };

type Props = {
  power: MutableRefObject<number>;
  emitter: MutableRefObject<DustEmitter>;
  /** Horizontal drift in px/s at power 1. Negative blows left. */
  wind?: number;
  tint?: [number, number, number];
  className?: string;
};

type Mote = { x: number; y: number; vx: number; vy: number; r: number; grow: number; life: number; age: number; a: number };

function makeSprite(tint: [number, number, number]) {
  const size = 128;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  const [r, gr, b] = tint;
  grad.addColorStop(0, `rgba(${r},${gr},${b},0.4)`);
  grad.addColorStop(0.45, `rgba(${r},${gr},${b},0.14)`);
  grad.addColorStop(1, `rgba(${r},${gr},${b},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

const SAND: [number, number, number] = [214, 178, 132];

export function DustField({ power, emitter, wind = -60, tint = SAND, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprite = makeSprite(tint);
    const motes: Mote[] = [];
    const MAX = window.innerWidth < 768 ? 90 : 180;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let carry = 0;
    let visible = true;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };

    const spawn = (p: number) => {
      const e = emitter.current;
      const r = (8 + Math.random() * 26) * (0.6 + p * 0.5) * (W / 1600 + 0.4);
      motes.push({
        x: (e.x + (Math.random() - 0.5) * e.w) * W,
        y: e.y * H + (Math.random() - 0.5) * 10,
        vx: wind * (0.4 + Math.random() * 0.9) * (0.5 + p),
        vy: -(14 + Math.random() * 40) * (0.5 + p * 0.8),
        r,
        grow: 14 + Math.random() * 24,
        life: 1.6 + Math.random() * 2.2,
        age: 0,
        a: 0.25 + Math.random() * 0.4,
      });
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = Math.max(0, power.current);

      carry += dt * p * 55;
      while (carry >= 1 && motes.length < MAX) {
        spawn(p);
        carry -= 1;
      }
      if (carry > 1) carry = 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = motes.length - 1; i >= 0; i -= 1) {
        const m = motes[i];
        m.age += dt;
        if (m.age >= m.life) {
          motes.splice(i, 1);
          continue;
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.vy *= 1 - 0.6 * dt; // settles as it rises
        m.r += m.grow * dt;
        const t = m.age / m.life;
        const alpha = m.a * Math.sin(Math.PI * t); // fade in, fade out
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      }
      ctx.globalAlpha = 1;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [power, emitter, wind, tint]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
