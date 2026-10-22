"use client";

import { Wordmark } from "@/components/Wordmark";
import { navigation, site } from "@/data/site";
import { cx } from "@/lib/cx";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line-dark bg-ink text-paper">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <p className="border-b border-line-dark px-4 py-2 text-center text-[0.72rem] leading-5 text-balance tracking-wide text-paper/70">
        {site.disclaimerShort}
      </p>
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#discover" className="rounded-sm" aria-label={`${site.studio}, back to the introduction`}>
          <Wordmark />
        </a>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line-dark px-3 text-[0.68rem] font-semibold tracking-[0.16em] uppercase md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Sections"
          className={cx(
            "absolute inset-x-0 top-full border-b border-line-dark bg-ink px-5 py-3 md:static md:flex md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0",
            open ? "grid md:flex" : "hidden md:flex",
          )}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="min-h-11 py-2 text-[0.72rem] font-semibold tracking-[0.16em] uppercase"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
