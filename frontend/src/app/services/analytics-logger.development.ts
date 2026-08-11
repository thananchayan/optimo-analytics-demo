export function logAnalyticsEvent(
  eventName: string,
  parameters: Record<string, unknown>
): void {
  console.info(`[GA4] ${eventName}`, parameters);
}

export function logAnalyticsStatus(message: string): void {
  console.info(`[GA4] ${message}`);
}
