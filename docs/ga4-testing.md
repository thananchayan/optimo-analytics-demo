# GA4 local testing with DebugView

## Debug mode

Development builds add `debug_mode: true` to each event sent by `AnalyticsService`. Production builds omit the field. Console analytics logging is also replaced with no-op functions in production.

| Angular environment | `ga4DebugMode` | Console logging |
|---|---:|---:|
| Development (`ng serve`) | `true` | Enabled |
| Production (`ng build`) | `false` / omitted | Disabled |

Development output includes:

```text
[GA4] Google tag available
[GA4] Angular analytics initialized
[GA4] page_view {...}
[GA4] view_venue {...}
[GA4] purchase {...}
```

## Start testing

1. Start the backend at `http://localhost:5079`.
2. From `frontend/`, run `npm start`.
3. Open `http://localhost:4200` in a browser without analytics blocking.
4. Open **Admin → Data display → DebugView** in the configured GA4 property.
5. Select the current debug device and complete a new booking.

No property ID, stream ID, API secret, OAuth credential, password, or additional debug identifier is needed.

## Expected events

```text
session_start (automatic)
page_view
view_venue
view_facility
view_event
view_item
add_to_cart
begin_checkout
add_payment_info
purchase
```

For `purchase`, verify `transaction_id`, `currency`, `value`, and `items`. It must appear only after the backend returns a Paid booking and before the Booking Success page view.

## Troubleshooting

- Check Network for `google-analytics.com/g/collect` or `analytics.google.com/g/collect`.
- Disable extensions that produce `ERR_BLOCKED_BY_CLIENT`.
- Check that the first page view contains the complete UTM landing URL.
- Do not manually send `session_start` or session/client IDs.
- If an Active Developer Traffic filter excludes debug traffic, development events can appear in DebugView but be absent from standard reports.
- Standard reports can take longer to process than DebugView.
