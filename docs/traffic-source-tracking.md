# Traffic source tracking

## Purpose

Optimo Analytics Demo uses Google Analytics 4's built-in traffic-source and campaign attribution. GA4 reads campaign parameters from the landing URL and, when no campaign parameters are present, uses available referrer information. The application does not copy source or medium onto every event and does not maintain a second attribution system.

The existing funnel and ecommerce events continue to use the same `AnalyticsService` and payloads. GA4 associates those events with the session that produced them.

## Current implementation review

The Angular implementation is compatible with normal GA4 attribution:

- `gtag.js` is initialized once with the configured Measurement ID.
- Automatic page views are disabled, and Angular sends one `page_view` after each completed router navigation.
- The first `page_view` includes `window.location.href` as `page_location`, including any UTM query parameters on the landing URL.
- The router does not redirect or rewrite the initial home URL.
- The application does not overwrite campaign fields or send custom `source`, `medium`, or `campaign` parameters with funnel events.
- Existing custom and ecommerce events are unchanged.

After the visitor follows an internal link, the UTM parameters do not need to remain visible on every application route. GA4 attributes later events using the established session. The important requirement is that the parameters are present on the original landing URL when GA4 initializes and records the landing page.

## Attribution concepts

### Source

Source identifies the platform, publisher, website, or campaign origin that sent the visitor.

Examples:

- `facebook`
- `google`
- `instagram`
- `linkedin`
- `newsletter`
- `partner_site`

### Medium

Medium describes the broad marketing method used to deliver the visit.

Examples:

- `organic` for unpaid search
- `social` for social links
- `email` for email campaigns
- `referral` for links from other websites
- `cpc` for cost-per-click advertising

### Campaign

Campaign identifies a coordinated marketing promotion.

Examples:

- `summer_events`
- `christmas_offer`
- `venue_launch`
- `august_events`

### Source / medium

This combines the specific origin and the marketing method:

- `facebook / social`
- `google / organic`
- `newsletter / email`
- `partner_site / referral`

### Direct traffic

GA4 reports traffic as `(direct) / (none)` when it does not have a clear campaign or referral source. This can include manually typed URLs and bookmarks, but it can also result from missing UTM parameters, lost referrer information, redirects, privacy tools, offline documents, or other situations where the original source is unavailable. It does not prove that every user manually typed the URL.

## Automatic attribution

No UTM parameters are normally needed for a genuine Google organic-search visit or a normal referral:

- A click from an indexed Google search result can appear as `google / organic`.
- A normal link from another website can use that site's referring domain and appear with the `referral` medium.
- A visit with no identifiable campaign or referrer can appear as `(direct) / (none)`.

Use UTM parameters for links that the project controls, including social posts, email, partner promotions, and paid campaigns. Do not add UTMs to ordinary internal links within the Angular application because that can overwrite or fragment acquisition attribution.

## UTM parameters

A manually tagged URL uses query parameters such as:

```text
?utm_source=facebook&utm_medium=social&utm_campaign=summer_events&utm_content=venue_banner
```

The main parameters are:

| Parameter | Meaning | Example |
|---|---|---|
| `utm_source` | Platform, publisher, or list | `facebook` |
| `utm_medium` | Marketing method | `social` |
| `utm_campaign` | Promotion name | `summer_events` |
| `utm_content` | Optional creative or link variation | `venue_banner` |
| `utm_term` | Optional paid-search keyword | `conference_venue` |

For campaign links, provide `utm_source`, `utm_medium`, and `utm_campaign` together. Use `utm_content` when multiple links or creatives belong to the same campaign.

## Naming convention

Use one documented, lowercase value for each concept:

1. Use lowercase letters.
2. Separate words with underscores.
3. Keep source names stable across campaigns.
4. Use standard medium names such as `social`, `email`, `referral`, and `cpc`.
5. Give each campaign one stable name.
6. Use `utm_content` to distinguish creatives instead of changing the campaign name.
7. Never place personal information in a UTM value.

Recommended examples:

```text
utm_source=facebook
utm_medium=social
utm_campaign=summer_events
utm_content=venue_banner
```

Avoid mixing values such as `Facebook`, `facebook.com`, `FB`, and `facebook` for the same source. GA4 treats case and spelling differences as separate values, which fragments reports.

For paid social, use a distinct medium such as `paid_social` consistently rather than mixing paid and unpaid links under `social`. For Google Ads, prefer Google Ads auto-tagging when that integration is introduced; do not invent click IDs.

## Reports and dimensions

Use **Reports → Acquisition → Traffic acquisition** for session-level analysis. Useful dimensions include:

- Session source
- Session medium
- Session source / medium
- Session campaign
- Session default channel group

Traffic acquisition describes the session that produced the activity. User acquisition instead focuses on how the user was first acquired, so the numbers and questions are different.

## Funnel analysis by traffic source

The existing funnel is:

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

In **Explore → Funnel exploration**, define these events as the funnel steps. Use an indirect relationship between steps because `page_view` events occur between funnel events. Add one of the following as the breakdown or use it in comparisons/segments:

- Session source
- Session medium
- Session source / medium
- Session campaign
- Session default channel group

This can answer:

- Which source sends the most users?
- Which source sends the most buyers?
- Which source has the highest purchase conversion rate?
- Are Facebook visitors dropping out before checkout?
- Do Instagram users convert better than Facebook users?
- Which campaign generated the most purchases?

Keep dimension scope consistent: use session-scoped traffic dimensions when analyzing the session funnel.

## Privacy

Never include names, email addresses, phone numbers, addresses, card details, passwords, authentication tokens, or other personally identifiable or sensitive information in UTM parameters or GA4 events. UTM parameters are visible in URLs, browser history, server logs, and analytics systems.

