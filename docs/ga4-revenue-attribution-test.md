# GA4 revenue attribution test

## Objective

Verify that one fresh Facebook-attributed browser session contains the landing page, complete booking funnel, and purchase, and that its revenue is eventually reported under `facebook / social`.

This test validates future data only. Existing `(not set)` revenue remains historical.

## Before testing

1. Start the backend at `http://localhost:5079`.
2. Start Angular from `frontend/` with `npm start`.
3. Confirm no browser extension blocks `googletagmanager.com` or `google-analytics.com`.
4. In GA4 **Admin → Data collection and modification → Data filters**, ensure an active Developer Traffic exclusion is not removing local debug traffic from standard reports. Use Inactive or Testing for this demo test.
5. In the web stream's Enhanced Measurement page-view settings, disable **Page changes based on browser history events** because Angular sends manual SPA page views.

The current development server uses `http://localhost:4200`. Use HTTPS only if local HTTPS has been explicitly configured. Never change scheme, hostname, or port midway through the journey.

## Clean Facebook test

1. Close **all** Private/InPrivate windows so their shared private cookies are discarded.
2. Open one fresh Private/InPrivate window.
3. As the first application URL in that window, open:

```text
http://localhost:4200/?utm_source=facebook&utm_medium=social&utm_campaign=revenue_test_2
```

4. Keep the same tab and origin throughout the test.
5. Open Developer Tools → Network.
6. Enable **Preserve log**.
7. Filter for `g/collect` or `collect`.
8. Complete Venue → Facility → Event → Package → Add to Cart → Checkout → Payment → Purchase.
9. Record the Booking Reference shown on Booking Success. It must equal the purchase `transaction_id`.

## Console checks

At startup, development mode should log:

```text
[GA4] Google tag available
[GA4] Angular analytics initialized
```

The first event log must be a `page_view` whose `page_location` contains all three UTM parameters. Later logs should include the full funnel and one `purchase`.

## Cookie continuity

In Developer Tools, open **Application → Storage → Cookies → http://localhost:4200**.

Inspect, but do not edit or delete:

- `_ga`
- the stream/session cookie whose name begins `_ga_` (often `_ga_957Y1WF2E5` for this Measurement ID)

Record only whether each cookie exists and whether its value remains unchanged or evolves normally during the same tab journey. The client cookie should not disappear or be replaced during Angular route changes. The stream cookie can update its activity/session timestamps while retaining the same Google-managed session identity.

Cart cleanup on Booking Success removes only `optimo-cart` and `optimo-active-booking` from `sessionStorage`; it does not touch GA cookies.

## Network checks

### Initial request

Inspect the first GA4 collection request and confirm:

- successful 2xx response, commonly `204`;
- destination Measurement ID `G-957Y1WF2E5`;
- page location contains `utm_source=facebook`, `utm_medium=social`, and `utm_campaign=revenue_test_2`;
- the request belongs to the same browser tab/origin used for the journey.

### Purchase request

Inspect the request whose event name is `purchase` and confirm:

- successful 2xx response;
- `transaction_id` equals the Booking Reference;
- `currency` is `GBP`;
- `value` equals the backend booking total;
- the item contains package ID, name, price, and quantity.

Developer Tools may expose Google transport fields representing client and session identity. Compare them between the first event and purchase if visible; names and encoding can change and are not an application API. Do not copy them into code, alter them, or manually send them. Cookie continuity, DebugView sequence, and the uninterrupted same-origin journey are the supported evidence of continuity.

Angular navigation to Booking Success happens after `trackPurchase()` and does not reload the document. The next event should be the Booking Success `page_view`.

## DebugView checks

In **Admin → Data display → DebugView**, select the test device. Expect one sequence:

```text
session_start
page_view
view_venue
view_facility
view_event
view_item
add_to_cart
begin_checkout
add_payment_info
purchase
page_view (Booking Success)
```

Open `purchase` and verify its ecommerce parameters. If `session_start` is absent, stop: do not manually create it. Recheck the earliest consent/config order with Tag Assistant, browser blocking, the initial request, and cookie availability.

## Tag Assistant

Use Tag Assistant to verify:

1. Consent Default appears before the Google tag config and events.
2. `analytics_storage` is granted for this demo.
3. `ad_storage`, `ad_user_data`, and `ad_personalization` are denied.
4. One Google tag/config exists for the Measurement ID.
5. One initial manual page view includes the UTM landing URL.
6. No consent update exists because the demo has no consent control.
7. No manual `session_start` exists.

## Traffic Acquisition result

After GA4 processes the new session:

1. Open **Reports → Acquisition → Traffic acquisition**.
2. Use a date range containing only the clean test date.
3. Select **Session source / medium**.
4. In the Key events column, select `purchase` if the report provides a selector.
5. Find `facebook / social`.

Expected future result:

```text
Session source / medium: facebook / social
Session campaign: revenue_test_2
Key events: 1 purchase
Total revenue: the test booking amount
```

DebugView is immediate, while standard ecommerce and acquisition reports can require processing time. Do not compare this clean test with purchases collected before the initialization fix, and do not attempt to rewrite historical `(not set)` data.

