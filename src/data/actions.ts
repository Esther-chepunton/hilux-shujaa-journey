import type { AnalyticsEventName } from "@/lib/analytics";

export type CampaignAction = {
  id: string;
  title: string;
  body: string;
  href: string;
  action: string;
  event: AnalyticsEventName;
};

export const officialHiluxUrl =
  "https://cfaomobility.co.ke/cfao-mobility-brands/toyota/hilux-2/";

export const ownersClubUrl = "https://www.hoc.cfaomobility.co.ke/";

export const ownersClubFaqUrl = "https://cfaomobility.co.ke/faqs/";

export const bookServiceUrl =
  "https://cfaomobility.co.ke/spare-parts/book-a-service/";

export const nextSteps: CampaignAction[] = [
  {
    id: "official",
    title: "Explore official Hilux information",
    body: "Opens the CFAO Mobility Kenya Hilux page. The grades and figures in this concept were transcribed from that page.",
    href: officialHiluxUrl,
    action: "Open the CFAO Hilux page",
    event: "official_vehicle_information_clicked",
  },
  {
    id: "quotation",
    title: "Request a quotation",
    body: "A dedicated Hilux quotation form was not verified for this concept. This opens the CFAO Mobility Kenya contact page, where an enquiry can be sent.",
    href: "https://cfaomobility.co.ke/contact-us/",
    action: "Open the CFAO contact page",
    event: "quotation_cta_clicked",
  },
  {
    id: "test-drive",
    title: "Book a test drive",
    body: "Opens the CFAO Mobility Kenya test-drive page.",
    href: "https://cfaomobility.co.ke/book-test-drive/",
    action: "Open the CFAO test-drive page",
    event: "test_drive_cta_clicked",
  },
];
