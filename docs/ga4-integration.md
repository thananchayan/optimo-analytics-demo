# GA4 Integration

## Overview

The Angular application uses the Google tag (`gtag.js`) directly with GA4 Measurement ID `G-957Y1WF2E5`. It does not use Google Tag Manager or a third-party Angular analytics package.

## Configuration

The Measurement ID is stored in both Angular environment files under `ga4MeasurementId`:

- `frontend/src/environments/environment.ts`
- `frontend/src/environments/environment.development.ts`

The development configuration enables GA4 debug mode so local events can be inspected with GA4 DebugView.

## How it works

`AnalyticsService` performs the equivalent of the Google-provided tag snippet:

1. Creates `window.dataLayer` and `window.gtag`.
2. Loads `https://www.googletagmanager.com/gtag/js` asynchronously with the configured Measurement ID.
3. Initializes the Google tag once during Angular application startup.
4. Listens for completed Angular Router navigations.
5. Sends one `page_view` event for each distinct SPA route.

Automatic page-view sending is disabled in the initial `config` command because Angular route changes are tracked manually. This prevents duplicate initial page views.

## Analytics service API

Components should depend on `AnalyticsService` rather than call `window.gtag` directly. The service exposes:

- `trackPageView(url, pageTitle?)` for page navigation tracking.
- `trackEvent(eventName, parameters?)` as the reusable boundary for future events.

At present, only `trackPageView` is used. `trackEvent` is available for later funnel instrumentation, but no product-specific events are configured in this step.

## Current scope

This step tracks page views only. Booking funnel events such as `view_item`, `add_to_cart`, `begin_checkout`, and `purchase` are not included yet and can be added deliberately in a later analytics event-tracking step.
