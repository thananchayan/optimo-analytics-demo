export {};

declare global {
  type GtagParameters = Record<string, unknown>;

  interface Gtag {
    (command: 'js', date: Date): void;
    (command: 'config', targetId: string, parameters?: GtagParameters): void;
    (command: 'event', eventName: string, parameters?: GtagParameters): void;
  }

  interface Window {
    dataLayer: unknown[];
    gtag: Gtag;
  }
}
