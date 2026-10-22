"use client";

import type { AnalyticsEventName, AnalyticsSection } from "@/lib/analytics";
import { track } from "@/lib/analytics";
import type { ReactNode } from "react";

export function OutboundLink({
  href,
  event,
  section = "enquire",
  className,
  children,
}: {
  href: string;
  event?: AnalyticsEventName;
  section?: AnalyticsSection;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        if (event) track({ name: event, section });
      }}
    >
      {children}
      <span className="sr-only"> Opens in a new tab.</span>
    </a>
  );
}
