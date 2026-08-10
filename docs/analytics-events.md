# Analytics Events

## `view_venue`

**Purpose:** Tracks when a user views a venue.

**Trigger:** Sent once after the Venue Details page successfully loads the venue from the backend API.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `venue_id` | The numeric ID of the viewed venue. |
| `venue_name` | The name of the viewed venue. |

Example:

```text
view_venue
{
  venue_id: 1,
  venue_name: "Grand Hall"
}
```

The component calls `AnalyticsService.trackEvent`; it does not call `gtag` directly. The call is inside the single-emission API success callback rather than the template or Angular change detection, preventing accidental repeat events during rendering.

## `view_facility`

**Purpose:** Tracks when a user views a facility.

**Trigger:** Sent once after the Facility Details page successfully loads the facility data from the backend API.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `venue_id` | The numeric ID of the venue that contains the facility. |
| `facility_id` | The numeric ID of the viewed facility. |
| `facility_name` | The name of the viewed facility. |

Example:

```text
view_facility
{
  venue_id: 1,
  facility_id: 10,
  facility_name: "Conference Hall"
}
```

The component calls `AnalyticsService.trackEvent` from the single-emission API success callback. It does not call `gtag` directly or send the event from the template or Angular change detection.

## `view_event`

**Purpose:** Tracks when a user views an event.

**Trigger:** Sent once after the Event Details page successfully loads the event data from the backend API.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `venue_id` | The numeric ID of the venue containing the event's facility. |
| `facility_id` | The numeric ID of the facility containing the event. |
| `event_id` | The numeric ID of the viewed event. |
| `event_name` | The name of the viewed event. |

Example:

```text
view_event
{
  venue_id: 1,
  facility_id: 10,
  event_id: 100,
  event_name: "Tech Conference 2026"
}
```

The component calls `AnalyticsService.trackEvent` from the single-emission API success callback. The backend supplies `venue_id` through the Event response using the existing Event-to-Facility relationship.

## `view_item`

**Purpose:** GA4 recommended ecommerce event that tracks when a user views a package.

**Trigger:** Sent once after the Package Details page successfully loads the package from the backend API.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `currency` | Ecommerce currency configured in the Angular environment. Currently `GBP`. |
| `value` | The package price returned by the backend. |
| `items` | A list containing the viewed package as a GA4 ecommerce item. |

Each item contains:

| Item parameter | Description |
| --- | --- |
| `item_id` | Stable package identifier formatted as `PACKAGE_{id}`. |
| `item_name` | Package name returned by the backend. |
| `item_category` | `Package`. |
| `price` | Package price returned by the backend. |
| `quantity` | `1` for a package detail view. |

Example:

```text
view_item
{
  currency: "GBP",
  value: 100,
  items: [
    {
      item_id: "PACKAGE_1",
      item_name: "Premium Package",
      item_category: "Package",
      price: 100,
      quantity: 1
    }
  ]
}
```

`AnalyticsService.trackPackageView` owns the reusable package-to-GA4 item mapping. The Package Details component passes it the successfully loaded backend package and does not construct ecommerce parameters or call `gtag` directly.

## `add_to_cart`

**Purpose:** GA4 recommended ecommerce event that tracks when a user successfully adds a package to the cart.

**Trigger:** Sent after the Package Details page validates the quantity and `CartService` successfully stores the package selection. It is not sent when the page loads or when validation fails.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `currency` | Ecommerce currency configured in the Angular environment. Currently `GBP`. |
| `value` | Package price multiplied by the selected quantity. |
| `items` | A list containing the selected package as a GA4 ecommerce item. |

The item uses the same mapping as `view_item`:

| Item parameter | Description |
| --- | --- |
| `item_id` | Stable package identifier formatted as `PACKAGE_{id}`. |
| `item_name` | Package name returned by the backend. |
| `item_category` | `Package`. |
| `price` | Package price returned by the backend. |
| `quantity` | The quantity successfully added to the cart. |

Example:

```text
add_to_cart
{
  currency: "GBP",
  value: 200,
  items: [
    {
      item_id: "PACKAGE_1",
      item_name: "Premium Package",
      item_category: "Package",
      price: 100,
      quantity: 2
    }
  ]
}
```

`AnalyticsService.trackAddToCart` and `trackPackageView` share the same ecommerce event builder and package-to-GA4 item mapper.

## `begin_checkout`

**Purpose:** GA4 recommended ecommerce event that tracks when a user begins checkout with a valid package selection.

**Trigger:** Sent once when the Checkout component initializes with a valid cart containing a package and a positive whole-number quantity. An empty or invalid cart does not send the event.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `currency` | Ecommerce currency configured in the Angular environment. Currently `GBP`. |
| `value` | Package price multiplied by the cart quantity. |
| `items` | A list containing the cart package as a GA4 ecommerce item. |

The item uses the same mapping as `view_item` and `add_to_cart`:

| Item parameter | Description |
| --- | --- |
| `item_id` | Stable package identifier formatted as `PACKAGE_{id}`. |
| `item_name` | Package name returned by the backend. |
| `item_category` | `Package`. |
| `price` | Package price returned by the backend. |
| `quantity` | The valid quantity in the cart. |

Example:

```text
begin_checkout
{
  currency: "GBP",
  value: 200,
  items: [
    {
      item_id: "PACKAGE_1",
      item_name: "Premium Package",
      item_category: "Package",
      price: 100,
      quantity: 2
    }
  ]
}
```

`AnalyticsService.trackBeginCheckout` uses the shared ecommerce event builder and package-to-GA4 item mapper. Calling it from `ngOnInit` prevents Angular template rerenders and change detection from producing duplicate events.

## `add_payment_info`

**Purpose:** GA4 recommended ecommerce event that tracks when a user reaches the demo payment stage.

**Trigger:** Sent once when the Payment component initializes with both a valid cart selection and a pending booking ID. It is not sent when either is missing or invalid.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `currency` | Ecommerce currency configured in the Angular environment. Currently `GBP`. |
| `value` | Package price multiplied by the cart quantity. |
| `payment_type` | `demo_card` for the simulated payment flow. |
| `items` | A list containing the cart package using the shared GA4 ecommerce item mapping. |

Example:

```text
add_payment_info
{
  currency: "GBP",
  value: 200,
  payment_type: "demo_card",
  items: [
    {
      item_id: "PACKAGE_1",
      item_name: "Premium Package",
      item_category: "Package",
      price: 100,
      quantity: 2
    }
  ]
}
```

`AnalyticsService.trackPaymentInfo` accepts only the package and quantity. It does not accept or send card numbers, CVVs, expiry dates, customer names, email addresses, phone numbers, addresses, passwords, or authentication tokens.

## `purchase`

**Purpose:** GA4 recommended ecommerce event that records a successfully paid booking.

**Trigger and ordering:**

1. The user selects **Simulate Successful Payment**.
2. Angular calls `POST /api/bookings/{bookingId}/pay`.
3. The backend changes the booking from Pending to Paid and returns the updated booking.
4. Only the successful response callback calls `AnalyticsService.trackPurchase`.
5. Angular then navigates to Booking Success.

This ordering is essential because clicking the button is only an attempt to pay. The backend response is the authoritative confirmation that payment succeeded. Failed requests and already-paid errors therefore do not create purchase events.

**Parameters:**

| Parameter | Description |
| --- | --- |
| `transaction_id` | The backend-generated `BookingReference`. |
| `currency` | Ecommerce currency configured in the Angular environment. Currently `GBP`. |
| `value` | The `TotalAmount` returned by the successful payment response. |
| `items` | The paid package, mapped from the booking response using the shared GA4 item structure. |

Example:

```text
purchase
{
  transaction_id: "OPT-ABC123",
  currency: "GBP",
  value: 100,
  items: [
    {
      item_id: "PACKAGE_1",
      item_name: "Premium Package",
      item_category: "Package",
      price: 100,
      quantity: 1
    }
  ]
}
```

`AnalyticsService` sends purchases only for responses whose status is `Paid` and stores sent transaction IDs in session storage to prevent obvious duplicates during the browser session. Booking Success does not send `purchase`, so refreshing the confirmation page cannot generate another purchase event.
