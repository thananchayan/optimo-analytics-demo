# Optimo Analytics Demo Frontend

Angular frontend for the Optimo Analytics Demo booking journey.

## Local development

The development environment uses the backend at `http://localhost:5079`. Start the ASP.NET Core backend first, then run:

```powershell
npm.cmd install
npm.cmd start
```

Open `http://localhost:4200`.

## Production build

```powershell
npm.cmd run build
```

The compiled application is written to `dist/optimo-analytics-demo`.

## Booking journey

```text
Home -> Venues -> Facility -> Event -> Package -> Cart -> Checkout -> Payment -> Booking Success
```

Payment is simulated through the backend. GA4 page views are sent through the Google tag (`gtag.js`); Google Tag Manager is not used.
