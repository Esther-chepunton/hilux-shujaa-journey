export const analyticsEvents = [
  "campaign_view",
  "business_use_selected",
  "vehicle_configuration_selected",
  "ownership_calculator_completed",
  "official_vehicle_information_clicked",
  "quotation_cta_clicked",
  "test_drive_cta_clicked",
] as const;

export type AnalyticsEventName = (typeof analyticsEvents)[number];

export type AnalyticsSection =
  | "discover"
  | "explore"
  | "evaluate"
  | "ownership"
  | "enquire";

export type AnalyticsEvent = {
  name: AnalyticsEventName;
  section?: AnalyticsSection;
  id?: string;
};

export type AnalyticsRecord = {
  name: AnalyticsEventName;
  section?: AnalyticsSection;
  id?: string;
  at: string;
};

const contentId = /^[a-z0-9-]{1,64}$/;

declare global {
  interface Window {
    __KORAVA_ANALYTICS__?: AnalyticsRecord[];
  }
}

/**
 * Local analytics adapter.
 *
 * Records stay in the browser. Nothing is fetched. A record can contain
 * only an event name, a section, and a short content id such as
 * "agriculture" or "single-cab".
 *
 * To connect a provider later, send `record` from `deliver` and nothing
 * else. Do not add calculator inputs, contact fields, or page state.
 */
function deliver(record: AnalyticsRecord) {
  if (typeof window === "undefined") return;
  window.__KORAVA_ANALYTICS__ = window.__KORAVA_ANALYTICS__ ?? [];
  window.__KORAVA_ANALYTICS__.push(record);
  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", record);
  }
}

export function track(event: AnalyticsEvent) {
  const record: AnalyticsRecord = {
    name: event.name,
    at: new Date().toISOString(),
  };
  if (event.section) record.section = event.section;
  if (event.id && contentId.test(event.id)) record.id = event.id;
  deliver(record);
}
