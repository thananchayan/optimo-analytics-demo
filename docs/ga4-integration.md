# GA4 integration

## Architecture

Optimo Analytics Demo uses `gtag.js` directly. It does not use Google Tag Manager or an Angular analytics package.

The single initialization path is:

```text
index.html
→ ga4-bootstrap.js
→ dataLayer and gtag
→ Consent Mode default
→ gtag('js')
→ one gtag('config') with send_page_view: false
→ request gtag.js
→ Angular bootstrap
→ AnalyticsService sends events
```

`AnalyticsService` does not create the Google script and does not run consent, `js`, or `config` commands.

## Measurement ID

The Measurement ID is stored once in `frontend/src/index.html`:

```html
<meta name="ga4-measurement-id" content="G-957Y1WF2E5">
```

To use another web stream, replace only the `content` value with its `G-XXXXXXXXXX` Measurement ID. `ga4-bootstrap.js` validates and reads that value for both configuration and the Google script URL.

Angular environment replacement cannot directly inject an environment value into a static `index.html` without adding custom build machinery. A single meta value is the simplest configurable option for this demo and avoids duplicating the ID.

## Consent default

The demo has no consent banner or advertising features. Before any measurement command, it sets:

```javascript
{
  analytics_storage: 'granted',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
}
```

This preserves analytics measurement and explicitly denies advertising storage, advertising user data, and advertising personalization. These values describe this learning/demo implementation; review the privacy requirements before publishing it to real users.

The default is called once. If a consent control is added later, changes resulting from the user's choice must use `gtag('consent', 'update', ...)`, not another default call.

## Page views

The base config uses `send_page_view: false`. Angular subscribes once to completed `NavigationEnd` events and sends one manual `page_view` per distinct URL. The event includes:

- `page_title`
- `page_location` from `window.location.href`
- `page_path` from `urlAfterRedirects`

The first landing page therefore retains the complete UTM query string. To prevent duplicate SPA page views, also disable **Page changes based on browser history events** in the web stream's Enhanced Measurement page-view settings.

## AnalyticsService

Components call `AnalyticsService`, never `window.gtag` directly. Its responsibilities are:

- route page views;
- custom venue/facility/event events;
- ecommerce event mapping;
- purchase validation and session-storage duplicate protection;
- development-only `debug_mode` on events.

GA4 continues to create `session_start`, client IDs, and session IDs automatically.
