export function logAnalyticsEvent(
  eventName: string,
  parameters: Record<string, unknown>
): void {
  console.info(`[Analytics]\nEvent: ${eventName}\nParameters:`, parameters);
}
