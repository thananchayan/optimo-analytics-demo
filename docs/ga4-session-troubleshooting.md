# GA4 missing session data troubleshooting

## Problem and historical data

Traffic Acquisition previously reported missing `session_start` data and `(not set)` session source/medium. Existing unattributed rows cannot be repaired. The current implementation is designed to correct future collection.

## Single early initialization

`frontend/src/index.html` synchronously loads local `ga4-bootstrap.js` before Angular scripts. The bootstrap queues exactly one sequence:

1. Create `dataLayer`.
2. Define `gtag`.
3. Set one Consent Mode default.
4. Call `gtag('js', new Date())`.
5. Call one `gtag('config', measurementId, { send_page_view: false })`.
6. Request the asynchronous Google script.
7. Allow Angular to bootstrap.

`AnalyticsService.initialize()` only verifies that this document bootstrap completed, marks Angular analytics ready, and installs one router subscription. Events cannot be sent through the service before that point.

## Consent

The local demo grants analytics storage and denies advertising storage, advertising user data, and advertising personalization. It has no consent-choice UI and sends no update.

If a choice is added later:

- call `default` only during initial document setup;
- persist the user's actual choice;
- call `gtag('consent', 'update', ...)` when that choice is applied or changed;
- never grant advertising consent just to remove a reporting warning.

## Session ownership

The application never sends or overwrites:

- `session_start`
- `session_id`
- `ga_session_id`
- `client_id`

GA4 owns these values. The Angular flow uses same-origin Router navigation without hard reloads or redirects. Clearing cart-related `sessionStorage` on Booking Success does not clear GA cookies.

## Quick verification

1. Close all Private/InPrivate windows.
2. Open a fresh one.
3. Land directly on a UTM URL as the first page.
4. Confirm the initial `page_view.page_location` contains the UTM query.
5. Complete the journey in the same tab.
6. Confirm DebugView shows one automatic `session_start` followed by the complete funnel and purchase.
7. Confirm Network `g/collect` requests succeed.
8. Wait for future Traffic Acquisition processing; do not expect historical `(not set)` rows to change.

See `ga4-revenue-attribution-test.md` for the full controlled test.

