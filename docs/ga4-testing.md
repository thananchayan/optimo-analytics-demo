# GA4 Local Testing with DebugView

## How `debug_mode` works

GA4 DebugView displays events marked with `debug_mode: true`. For this Angular application, development configuration adds `debug_mode: true` to the Google tag `config` command. That marks all events from the local development session—including route page views and ecommerce events—as debug traffic.

Google specifies that setting `debug_mode` to `false` does not disable it. The field must be omitted. The production environment therefore omits `debug_mode` completely instead of sending `false`.

Configuration:

| Angular environment | `ga4DebugMode` | Console analytics logging |
| --- | --- | --- |
| Development (`ng serve`) | `true` | Enabled |
| Production (`ng build`) | `false`; parameter omitted | Disabled |

The development console prints events in this format:

```text
[Analytics]
Event: view_venue
Parameters: { venue_id: 1, venue_name: "Grand Hall" }
```

## Open DebugView

1. Start the backend at `http://localhost:5079`.
2. From `frontend/`, run `npm start` or `ng serve` so Angular uses the development environment.
3. Open the local Angular application and the browser developer console.
4. In Google Analytics, open the configured GA4 property.
5. Go to **Admin → Data display → DebugView**.
6. If more than one device is shown, select the current browser under **DEBUG DEVICE**.
7. Perform the journey below. Events normally appear in DebugView within seconds; select an event to inspect its parameters.

No extra GA4 identifier is required. DebugView uses the existing Measurement ID (`G-957Y1WF2E5`) and the `debug_mode` marker. You need access to your GA4 property in your own browser to view DebugView, but the application does not need a property ID, stream ID, API secret, OAuth credentials, or Google account password.

## Event test journey

Use a new sample booking when testing the complete funnel because the backend correctly rejects paying an already-paid booking.

| Event | Test action | Key checks |
| --- | --- | --- |
| `page_view` | Navigate between Angular routes. | `page_path`, `page_location`, and `page_title` are present; one event appears for each completed navigation. |
| `view_venue` | Open a Venue Details page. | `venue_id` and `venue_name` match the loaded venue. |
| `view_facility` | Open a Facility Details page. | `venue_id`, `facility_id`, and `facility_name` match the loaded facility. |
| `view_event` | Open an Event Details page. | `venue_id`, `facility_id`, `event_id`, and `event_name` match the loaded event. |
| `view_item` | Open a Package Details page. | Currency is `GBP`; value and item price match the backend package price; view quantity is `1`. |
| `add_to_cart` | Enter a valid quantity and select **Add to Cart**. | Value equals price × quantity and the item quantity matches the selection. Invalid quantities must not send the event. |
| `begin_checkout` | Proceed from Cart to Checkout with a valid selection. | Currency, value, and item data match the cart. Rerendering the page must not create another event. |
| `add_payment_info` | Create the pending booking and reach Payment. | `payment_type` is `demo_card`; no payment-card or personal information is present. |
| `purchase` | Select **Simulate Successful Payment** and wait for the backend to return a Paid booking. | `transaction_id` equals `BookingReference`; value equals backend `TotalAmount`; the event appears before navigation to Booking Success. A failed payment or confirmation-page refresh must not send it. |

For every action, compare DebugView with the development console entry. Components do not call `gtag` directly; all logs and events pass through `AnalyticsService`.

## Troubleshooting

- Confirm the frontend was started in development mode. A production build intentionally does not mark events as debug traffic.
- Check the browser Network tab for requests to `google-analytics.com/g/collect` or `analytics.google.com/g/collect`.
- Temporarily disable ad blockers or privacy extensions if they block the Google tag.
- If consent or client-side privacy controls are enabled later, analytics events will not appear until the required consent is granted.
- DebugView is intended for immediate validation. Standard GA4 reports can take longer to process events.

Official references:

- [Monitor events in DebugView](https://support.google.com/analytics/answer/7201382)
- [Verify and troubleshoot your Google Analytics setup](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
