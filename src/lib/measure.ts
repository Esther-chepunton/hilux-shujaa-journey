/**
 * Measurement structure only. Not connected to CFAO analytics.
 */
export function track(eventName: string, data?: Record<string, string>) {
  console.log(eventName, data);
}
