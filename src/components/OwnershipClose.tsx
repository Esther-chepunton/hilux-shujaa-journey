import { bookServiceUrl, ownersClubFaqUrl, ownersClubUrl } from "@/data/actions";
import { hiluxLinks, quoteNote, sectionDisclaimer } from "@/data/hilux";
import { site } from "@/data/site";

const paths = [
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

const actions = [
  hiluxLinks.quote,
  hiluxLinks.testDrive,
  hiluxLinks.official,
];

export function OwnershipClose() {
  return (
    <section id="ownership" className="close" aria-labelledby="ownership-title">
      <div className="close-wrap">
        <p className="know-eyebrow">Ownership</p>
        <h2 id="ownership-title">After the choice</h2>
        <p className="close-copy">
          Servicing and parts shape the years after delivery. CFAO Mobility Kenya publishes a Hilux
          Owners Club for people who own a Hilux. The club’s terms, and any offers attached to it,
          are set by CFAO and can change. This concept does not list benefits or present a promotion
          as current.
        </p>
        <ul className="close-links">
          {paths.map((path) => (
            <li key={path.href}>
              <a href={path.href} target="_blank" rel="noopener noreferrer">
                {path.label}
                <span className="sr-only"> Opens in a new tab.</span>
              </a>
            </li>
          ))}
        </ul>

        <h2 id="enquire-title" className="close-enquire">
          Enquire with CFAO
        </h2>
        <p className="close-copy">
          Availability and pricing come from CFAO Mobility Kenya. These links leave this concept and
          open CFAO’s own pages. This prototype does not collect a name, a number, or a message, and
          it does not submit an enquiry.
        </p>
        <p className="close-limit">{quoteNote}</p>
        <div className="close-actions">
          {actions.map((action) => (
            <a
              key={action.href}
              className="btn btn-secondary"
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {action.label}
              <span className="sr-only"> Opens in a new tab.</span>
            </a>
          ))}
        </div>
        <p className="close-limit">
          A WhatsApp line has not been authorised for this concept, so this page does not open a
          chat.
        </p>

        <footer className="close-foot">
          <p>{site.disclaimer}</p>
          <p>{sectionDisclaimer}</p>
          <p>
            Vehicle scenes in the opening, and the grade portraits below the hero, are concept
            illustrations. They are not official Toyota or CFAO photographs, and they are not an
            exact record of a published configuration.
          </p>
          <p>No personal information is collected here.</p>
        </footer>
      </div>
    </section>
  );
}
