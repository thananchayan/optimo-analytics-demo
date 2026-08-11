import { Routes } from '@angular/router';

import { environment } from '../environments/environment';

const developmentOnlyRoutes: Routes = environment.production
  ? []
  : [
      {
        path: 'analytics-test',
        loadComponent: () =>
          import('./pages/analytics-test/analytics-test.component').then(
            (m) => m.AnalyticsTestComponent
          )
      }
    ];

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
  },
  {
    path: 'venues',
    loadComponent: () =>
      import('./pages/venue-list/venue-list.component').then((m) => m.VenueListComponent)
  },
  {
    path: 'venues/:venueId',
    loadComponent: () =>
      import('./pages/venue-details/venue-details.component').then((m) => m.VenueDetailsComponent)
  },
  {
    path: 'facilities/:facilityId',
    loadComponent: () =>
      import('./pages/facility-details/facility-details.component').then(
        (m) => m.FacilityDetailsComponent
      )
  },
  {
    path: 'events/:eventId',
    loadComponent: () =>
      import('./pages/event-details/event-details.component').then((m) => m.EventDetailsComponent)
  },
  {
    path: 'packages/:packageId',
    loadComponent: () =>
      import('./pages/package-details/package-details.component').then(
        (m) => m.PackageDetailsComponent
      )
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.component').then((m) => m.CartComponent)
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./pages/checkout/checkout.component').then((m) => m.CheckoutComponent)
  },
  {
    path: 'payment',
    loadComponent: () => import('./pages/payment/payment.component').then((m) => m.PaymentComponent)
  },
  {
    path: 'booking-success/:bookingId',
    loadComponent: () =>
      import('./pages/booking-success/booking-success.component').then(
        (m) => m.BookingSuccessComponent
      )
  },
  ...developmentOnlyRoutes,
  { path: '**', redirectTo: '' }
];
