# Optimo Analytics Demo — Analytics Tracking Plan

## Purpose

This tracking plan defines how the Optimo Analytics Demo measures discovery and booking behavior in Google Analytics 4 (GA4). It covers route navigation, venue hierarchy engagement, ecommerce actions, payment-stage progression, and completed purchases.

The tracked product hierarchy is:

```text
Venue
└── Facility
    └── Event
        └── Package
            └── Booking
```

All Angular components send analytics through `AnalyticsService`. Components do not call `gtag` directly.

## Event inventory

| Event Name | When It Fires | Purpose | Parameters | GA4 Type | Funnel Stage |
| --- | --- | --- | --- | --- | --- |
| `page_view` | After each completed Angular Router navigation. Automatic tag page views are disabled to avoid duplicates in the single-page application. | Measures route and page consumption across the application. | `page_title`, `page_location`, `page_path` | GA4 automatically collected event, manually controlled for the Angular SPA | Navigation/context |
| `view_venue` | Once after Venue Details successfully loads the venue from the backend. | Measures interest in a specific venue. | `venue_id`, `venue_name` | Custom event | 1 — Venue discovery |
| `view_facility` | Once after Facility Details successfully loads the facility from the backend. | Measures whether venue visitors explore a facility. | `venue_id`, `facility_id`, `facility_name` | Custom event | 2 — Facility discovery |
| `view_event` | Once after Event Details successfully loads the event from the backend. | Measures interest in an event within the selected facility. | `venue_id`, `facility_id`, `event_id`, `event_name` | Custom event | 3 — Event discovery |
| `view_item` | Once after Package Details successfully loads the package and backend price. | Measures views of a purchasable package. | `currency`, `value`, `items` | GA4 recommended ecommerce event | 4 — Package consideration |
| `add_to_cart` | After a valid quantity is accepted and `CartService` successfully stores the package selection. It does not fire on page load or failed validation. | Measures explicit booking intent. | `currency`, `value`, `items` | GA4 recommended ecommerce event | 5 — Cart intent |
| `begin_checkout` | Once when Checkout initializes with a valid cart/package and positive whole-number quantity. | Measures users who begin reviewing and creating their booking. | `currency`, `value`, `items` | GA4 recommended ecommerce event | 6 — Checkout |
| `add_payment_info` | Once when Payment initializes with a valid cart selection and pending booking ID. | Measures users who reach the simulated payment stage. | `currency`, `value`, `payment_type`, `items` | GA4 recommended ecommerce event | 7 — Payment stage |
| `purchase` | Only after `POST /api/bookings/{bookingId}/pay` succeeds and the backend returns a Paid booking; it fires before navigation to Booking Success. | Measures confirmed bookings and revenue. | `transaction_id`, `currency`, `value`, `items` | GA4 recommended ecommerce event | 8 — Purchase |

## Shared ecommerce parameters

The `view_item`, `add_to_cart`, `begin_checkout`, `add_payment_info`, and `purchase` events use the same GA4 item structure:

| Parameter | Definition |
| --- | --- |
| `currency` | Configurable ecommerce currency. The demo currently uses `GBP`. |
| `value` | Monetary value for the action. For multi-quantity stages, this is package price × quantity. The purchase value is the backend-returned `TotalAmount`. |
| `items` | Array of GA4 ecommerce items. This demo currently contains one package. |
| `items[].item_id` | Stable package identifier formatted as `PACKAGE_{id}`. |
| `items[].item_name` | Package name returned by the backend. |
| `items[].item_category` | Always `Package`. |
| `items[].price` | Unit price returned by the backend. |
| `items[].quantity` | `1` for `view_item`; selected/cart/booking quantity for later stages. |
| `payment_type` | Present only on `add_payment_info`; always `demo_card`. |
| `transaction_id` | Present only on `purchase`; uses the backend-generated `BookingReference`. |

## Main booking funnel

```text
view_venue
→ view_facility
→ view_event
→ view_item
→ add_to_cart
→ begin_checkout
→ add_payment_info
→ purchase
```

### Business question answered by each stage

| Stage | Business question |
| --- | --- |
| `view_venue` | Which venues attract visitor attention, and how many users enter the booking discovery journey? |
| `view_facility` | Which facilities generate interest within each venue? |
| `view_event` | Which events encourage users to continue beyond facility browsing? |
| `view_item` | Which packages are considered, and what package values attract attention? |
| `add_to_cart` | Which packages and quantities create clear booking intent? |
| `begin_checkout` | How many cart users are willing to start the booking process? |
| `add_payment_info` | How many checkout users reach the payment stage with a pending booking? |
| `purchase` | Which packages become paid bookings, what revenue is generated, and what is the final funnel conversion rate? |

### Conversion questions between stages

| Funnel transition | Business question |
| --- | --- |
| `view_venue` → `view_facility` | What percentage of venue visitors explore a facility? |
| `view_facility` → `view_event` | What percentage of facility viewers explore an event? |
| `view_event` → `view_item` | What percentage of event viewers inspect a package? |
| `view_item` → `add_to_cart` | What percentage of package viewers add that package to their cart? |
| `add_to_cart` → `begin_checkout` | What percentage of users with booking intent proceed to checkout? |
| `begin_checkout` → `add_payment_info` | What percentage of checkout users create a pending booking and reach payment? |
| `add_payment_info` → `purchase` | What percentage of payment-stage users complete a paid booking? |
| `begin_checkout` → `purchase` | What percentage of checkout users complete their booking? |

Conversion rates should use a consistent scope—such as users or sessions—for both numerator and denominator. Raw event-count ratios can be useful diagnostically but may be distorted by users revisiting earlier stages.

## Purchase accuracy and duplicate prevention

`purchase` is not sent when the user selects the payment button. A click represents only an attempted payment. Angular first calls the backend payment endpoint, and the backend must return an updated booking whose status is `Paid`. Only that successful response produces the GA4 event.

The event uses authoritative backend values:

- `transaction_id` from `BookingReference`.
- `value` from `TotalAmount`.
- Package ID, name, unit price, and quantity from the returned booking.

Sent transaction references are retained in browser session storage to suppress obvious duplicate purchases during the session. Booking Success never sends `purchase`, so refreshing the confirmation page does not create another purchase event. The backend also rejects attempts to pay an already-paid booking.

## Event quality rules

- Detail-view events fire only after the requested backend data loads successfully.
- View events are triggered from one-time API success callbacks, not templates or Angular change detection.
- Checkout and payment-stage events fire from one-time component initialization after validating required state.
- `add_to_cart` fires only after successful validation and cart storage.
- `purchase` fires only after backend-confirmed payment success.
- Ecommerce price and booking values come from backend-derived data rather than invented frontend values.
- Development events use GA4 DebugView and development-only console logging. Production omits `debug_mode` and analytics console messages.

## Privacy and data protection rules

Never send personally identifiable information (PII), credentials, secrets, or sensitive payment information to GA4.

Prohibited data includes:

- Customer name.
- Email address.
- Phone number.
- Postal or street address.
- Card number.
- CVV or security code.
- Card expiry date.
- Bank or payment-account details.
- Passwords.
- Authentication or refresh tokens.
- API keys, connection strings, or database credentials.

Only non-sensitive product and transaction analytics are permitted, such as internal venue/facility/event/package IDs, product names, package prices, quantities, configured currency, demo payment type, booking status, and the backend-generated booking reference used as GA4's transaction ID.

If personal or payment fields are added to the application later, they must remain outside analytics payloads. Analytics event parameters should be reviewed before every new tracking release.

## Related documentation

- [`analytics-events.md`](analytics-events.md) — detailed event payload examples and implementation notes.
- [`ga4-testing.md`](ga4-testing.md) — local DebugView and end-to-end testing instructions.
- [`ga4-integration.md`](ga4-integration.md) — Google tag and Angular integration architecture.
