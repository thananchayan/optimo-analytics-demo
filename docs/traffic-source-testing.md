# Traffic source testing

## Before testing

Run the Angular development application and open its actual local origin:

```text
http://localhost:4200
```

The Angular development server currently uses HTTP, not HTTPS. Using `https://localhost:4200` will fail unless HTTPS has been configured separately.

The optional helper is available only in development:

```text
http://localhost:4200/analytics-test
```

It generates campaign URLs from `window.location.origin`; it does not hard-code a production domain. The helper does not send additional attribution events and is not included as an available route in production builds.

For each attribution test, use a fresh Microsoft Edge InPrivate window with tracking blockers disabled. A fresh browser session avoids an earlier campaign being reused and makes the result easier to interpret. Standard acquisition reports are processed more slowly than DebugView and may take 24–48 hours.

## Browser verification

After opening a test URL:

1. Open Developer Tools.
2. In **Console**, confirm the first `[GA4] page_view` has a `page_location` containing the complete UTM query string.
3. In **Network**, filter for `collect`.
4. Confirm the initial GA4 request succeeds and uses Measurement ID `G-957Y1WF2E5`.
5. Do not manually add source or medium to later events. GA4 associates them with the session.

## Test 1: Facebook

Open this URL in a fresh InPrivate session:

```text
http://localhost:4200/?utm_source=facebook&utm_medium=social&utm_campaign=test_campaign
```

Then complete:

```text
Venue
→ Facility
→ Event
→ Package
→ Add to cart
→ Checkout
→ Payment
→ Purchase
```

Expected session attribution:

```text
Session source: facebook
Session medium: social
Session source / medium: facebook / social
Session campaign: test_campaign
```

The session default channel group should normally classify a recognized social source/medium as an organic social channel. Check the reported value rather than manually sending a channel-group value; GA4 calculates default channel groups.

## Test 2: Instagram

```text
http://localhost:4200/?utm_source=instagram&utm_medium=social&utm_campaign=test_campaign
```

Expected source / medium:

```text
instagram / social
```

## Test 3: Email

```text
http://localhost:4200/?utm_source=newsletter&utm_medium=email&utm_campaign=test_campaign
```

Expected source / medium:

```text
newsletter / email
```

The session default channel group should normally be Email.

## Test 4: LinkedIn

```text
http://localhost:4200/?utm_source=linkedin&utm_medium=social&utm_campaign=test_campaign
```

Expected source / medium:

```text
linkedin / social
```

## Test 5: Partner campaign

```text
http://localhost:4200/?utm_source=partner_site&utm_medium=referral&utm_campaign=test_campaign
```

Expected source / medium:

```text
partner_site / referral
```

This tests a manually tagged partner campaign. A genuine untagged referral must be tested by clicking a link from a different website origin; in that case GA4 normally derives the source from the referring domain.

## Check GA4 immediately

Use **Admin → Data display → DebugView** to confirm the existing events arrive:

```text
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

DebugView verifies event delivery. Session traffic-source dimensions are best validated in acquisition reporting rather than by adding source fields to these events.

Use **Reports → Realtime** for a recent-session check. Depending on the available cards and dimensions, inspect users by source or open a user snapshot.

## Check Traffic acquisition

After GA4 has processed the session:

1. Open **Reports**.
2. Open **Acquisition**.
3. Select **Traffic acquisition**.
4. Set the date range to include the test date.
5. Open the primary-dimension selector above the first table column.
6. Select **Session source / medium**.
7. Look for values such as `facebook / social`, `instagram / social`, and `newsletter / email`.
8. Change the dimension to **Session campaign** and look for `test_campaign`.
9. Use **Session default channel group** to review GA4's channel classification.

If the desired dimension is not available in the selector, a GA4 Editor or Administrator can customize the report, or the dimension can be used in an Exploration.

## Funnel comparison

In **Explore → Funnel exploration**:

1. Add the eight existing funnel events as steps.
2. Use a closed funnel when analysis must begin with `view_venue`.
3. Set steps to be indirectly followed by the next step.
4. Add **Session source / medium** as the breakdown.
5. Alternatively create session segments for `facebook / social`, `instagram / social`, and `newsletter / email`.
6. Compare users, completion rates, and abandonment at each stage.

## Troubleshooting

- Confirm the first landing URL still contains the UTM parameters before navigating.
- Confirm the first `page_view.page_location` contains the query string.
- Do not test several sources in one ordinary browser session; use a fresh InPrivate session for each source.
- Disable browser extensions that block `googletagmanager.com` or `google-analytics.com`.
- Ensure the report date includes today.
- Allow 24–48 hours for standard Traffic acquisition and ecommerce reports.
- Remember that `(direct) / (none)` means GA4 did not receive a clear campaign or referral source; it does not necessarily mean the URL was typed manually.
