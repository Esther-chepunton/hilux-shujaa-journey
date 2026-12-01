"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#journeys", label: "Journeys" },
  { href: "#grades", label: "Grades" },
  { href: "#fuel", label: "Fuel" },
  { href: "#enquire", label: "Enquire" },
];

/** Transparent over the opening, solid once the road begins. */
export function TopBar() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="tb" data-solid={solid ? "true" : "false"}>
      <a className="tb-mark" href="#top">
        Korava
        <span>Hilux campaign concept</span>
      </a>
      <nav className="tb-links" aria-label="Sections">
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
