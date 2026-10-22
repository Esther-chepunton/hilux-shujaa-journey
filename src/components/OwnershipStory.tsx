import { AssetFrame } from "@/components/AssetFrame";
import { SectionIntro } from "@/components/SectionIntro";
import { bookServiceUrl, ownersClubFaqUrl, ownersClubUrl } from "@/data/actions";

const links = [
  {
    href: ownersClubFaqUrl,
    label: "Read the CFAO questions about the Hilux Owners Club",
  },
  {
    href: ownersClubUrl,
    label: "Open the Hilux Owners Club site",
  },
  {
    href: bookServiceUrl,
    label: "Open the CFAO book-a-service page",
  },
];

export function OwnershipStory() {
  return (
    <section id="ownership" className="scroll-mt-36 bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <AssetFrame assetKey="ownership" tone="dark" sizes="(min-width: 1024px) 36vw, 100vw" />
        <div>
          <SectionIntro stage="Evaluate" title="The years after the choice." tone="dark">
            <p>
              Choosing a vehicle is also a decision about how it will be maintained. Servicing, parts, and time in a workshop shape the years after delivery. CFAO Mobility Kenya publishes a Hilux Owners Club for people who own a Hilux. The club’s terms, and any offers attached to it, are set by CFAO and can change. This concept does not list benefits or present a promotion as current.
            </p>
          </SectionIntro>
          <ul className="mt-8 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-b border-line-dark py-2 text-base leading-7"
                >
                  {link.label}
                  <span className="sr-only"> Opens in a new tab.</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-6 text-paper/65">
            CFAO publishes 0800 723 222 as a toll-free customer-service number. Questions about eligibility belong with CFAO, not with this prototype.
          </p>
        </div>
      </div>
    </section>
  );
}
