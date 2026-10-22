import { cx } from "@/lib/cx";
import type { ReactNode } from "react";

export function SectionIntro({
  stage,
  title,
  children,
  tone = "light",
}: {
  stage: string;
  title: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div className="max-w-3xl">
      <p className="type-label">{stage}</p>
      <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4.4rem)] leading-[0.98] tracking-tight text-balance">
        {title}
      </h2>
      <div
        className={cx(
          "mt-6 max-w-2xl text-lg leading-relaxed",
          tone === "dark" ? "text-paper/75" : "text-muted",
        )}
      >
        {children}
      </div>
    </div>
  );
}
