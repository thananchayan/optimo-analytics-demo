export {};

declare global {
  type GtagParameters = Record<string, unknown>;
  type GtagConsentState = 'granted' | 'denied';

  interface GtagConsentDefaults {
    analytics_storage: GtagConsentState;
    ad_storage: GtagConsentState;
    ad_user_data: GtagConsentState;
    ad_personalization: GtagConsentState;
  }

  type GtagConsentUpdate = Partial<GtagConsentDefaults>;

  interface Gtag {
    (command: 'js', date: Date): void;
    (command: 'config', targetId: string, parameters?: GtagParameters): void;
    (command: 'event', eventName: string, parameters?: GtagParameters): void;
    (command: 'consent', action: 'default', parameters: GtagConsentDefaults): void;
    (command: 'consent', action: 'update', parameters: GtagConsentUpdate): void;
  }

  interface Window {
    dataLayer: unknown[];
    gtag: Gtag;
    optimoGa4Configured?: boolean;
  }
}
