# Project Overview

## Project purpose

Optimo Analytics Demo is a learning and demonstration project based on a simplified venue and event booking product. Its purpose is to provide a small, understandable application in which to practice full-stack development and later implement Google Analytics 4 funnel tracking.

The product domain follows a four-level hierarchy:

```text
Venue -> Facility -> Event -> Package
```

A venue can contain facilities, a facility can host events, and an event can offer packages that a user can book.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | Angular and TypeScript |
| Backend | ASP.NET Core Web API and C# |
| Database | Microsoft SQL Server |
| Database management | SQL Server Management Studio 22 |
| Analytics | Google Analytics 4 (GA4) |

No framework applications or integrations are initialized during this first setup step.

## User journey

The planned booking journey is:

1. View available venues.
2. Select a venue.
3. View facilities belonging to the selected venue.
4. Select a facility.
5. View events belonging to the selected facility.
6. Select an event.
7. View packages available for the selected event.
8. Select a package.
9. Add the package to the cart.
10. Begin checkout.
11. Continue to payment.
12. Simulate a successful payment.
13. View the booking confirmation.

## Future GA4 analytics goals

GA4 will eventually be used to measure how users move through the booking funnel:

```text
View venue
-> View facility
-> View event
-> View package
-> Add to cart
-> Checkout
-> Payment
-> Purchase
```

Future analytics work may include:

- Defining a consistent event naming and parameter strategy.
- Tracking progression and abandonment at each funnel stage.
- Measuring conversion from discovery through purchase.
- Comparing engagement and conversion across venues, facilities, events, and packages.
- Validating events with GA4 debugging tools before using reports.

GA4 measurement IDs, account details, API credentials, and other environment-specific values will be requested when integration begins; none are needed or assumed for the current project-structure setup.
