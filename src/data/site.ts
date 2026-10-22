export const site = {
  studio: "Korava Group",
  wordmark: "Korava",
  campaign: "Hilux: Built for your Shujaa journey",
  title: "Hilux Shujaa — Interactive Automotive Campaign Concept | Korava",
  description:
    "An independent interactive automotive campaign concept by Korava Group. It presents a cinematic Hilux story, business-use contexts, published configuration details, and an illustrative fuel-cost estimate. It is not an official CFAO Mobility Kenya or Toyota website.",
  headline: "Your hustle. Your journey. Your Hilux.",
  support:
    "Explore the Hilux through the work you do, the journeys you make, and the decisions behind choosing your next vehicle.",
  disclaimerShort:
    "Independent Korava Group concept. Not an official CFAO or Toyota website.",
  disclaimer:
    "This is an independent concept proposal by Korava Group. CFAO Mobility Kenya has not commissioned or approved it. It is not an official CFAO or Toyota website, and it does not imply a partnership, endorsement, or access to CFAO systems.",
} as const;

/**
 * Drop a licensed logo in `public` and set this path, for example
 * `/brand/korava.svg`. Null keeps the temporary wordmark.
 */
export const logoSrc: string | null = null;

export const navigation = [
  { href: "#work", label: "Work" },
  { href: "#explore", label: "Explore" },
  { href: "#evaluate", label: "Evaluate" },
  { href: "#ownership", label: "Ownership" },
  { href: "#enquire", label: "Enquire" },
] as const;

export const journey = [
  { href: "#discover", label: "Discover" },
  { href: "#explore", label: "Explore" },
  { href: "#evaluate", label: "Evaluate" },
  { href: "#enquire", label: "Enquire" },
] as const;
