import type { Metadata } from "next";
import Link from "next/link";
import { sectionDisclaimer } from "@/data/hilux";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Enquiry notice — Hilux Shujaa",
  description:
    "Contact details for this Hilux concept have not been authorised. This page explains what the prototype can and cannot do.",
};

export default function NoticePage() {
  return (
    <main id="main" className="notice">
      <article className="notice-card">
        <p className="notice-kicker">Korava Group</p>
        <h1>Contact details are not available</h1>
        <p>
          WhatsApp, a quotation, and a test drive are not connected from this concept. The phone
          numbers and enquiry addresses prepared for those buttons have not been authorised, so
          they are not shown here and these actions do not open a chat, a form, or a dealer line.
        </p>
        <h2>What to know before you enquire</h2>
        <p>{site.disclaimer}</p>
        <p>{sectionDisclaimer}</p>
        <p>
          Pricing, availability, a quotation, and a test drive have to be confirmed with CFAO
          Mobility Kenya through a channel they authorise. This prototype does not collect personal
          information.
        </p>
        <Link className="btn btn-ink notice-back" href="/#know">
          Back to the Hilux
        </Link>
      </article>
    </main>
  );
}
