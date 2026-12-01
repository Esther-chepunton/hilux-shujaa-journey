import type { Metadata } from "next";
import Link from "next/link";
import { sectionDisclaimer } from "@/data/hilux";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About this concept — Hilux Shujaa",
  description:
    "The Hilux Shujaa site is a Korava Group campaign concept. This page explains what its enquiry buttons would do in a live campaign.",
};

export default function NoticePage() {
  return (
    <main id="main" className="notice">
      <article className="notice-card">
        <p className="notice-kicker">Korava Group</p>
        <h1>This is a campaign concept</h1>
        <p>
          Hilux Shujaa was created by Korava Group to show how the Hilux could be marketed online:
          a story first, then the facts, then a clear next step.
        </p>
        <h2 id="quote">Request a quote</h2>
        <p>
          In a live campaign this button opens the seller&rsquo;s quotation form, already filled in
          with the journey and grade chosen on the page, so nobody has to explain themselves twice.
        </p>
        <h2 id="test-drive">Book a test drive</h2>
        <p>
          In a live campaign this opens a test-drive booking for the nearest branch, with the same
          choices carried across.
        </p>
        <h2>Before you rely on any figure</h2>
        <p>{site.disclaimer}</p>
        <p>{sectionDisclaimer}</p>
        <p>This concept does not collect personal information.</p>
        <Link className="btn btn-ink notice-back" href="/#know">
          Back to the Hilux
        </Link>
      </article>
    </main>
  );
}
