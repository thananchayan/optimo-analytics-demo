import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [DecimalPipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        <div class="page-heading">
          <div>
            <p class="eyebrow">Review your booking</p>
            <h1>Checkout</h1>
          </div>
        </div>

        @if (cart.selection(); as item) {
          <article class="summary-card">
            <div class="summary-lines">
              <div class="summary-row">
                <span>Package</span>
                <strong>{{ item.package.name }}</strong>
              </div>
              <div class="summary-row">
                <span>Quantity</span>
                <strong>{{ item.quantity }}</strong>
              </div>
              <div class="summary-row total-row">
                <span>Booking total</span>
                <strong>{{ cart.total() | number: '1.2-2' }}</strong>
              </div>
            </div>

            <div class="notice">
              Continuing creates a pending booking. Payment is simulated on the next screen.
            </div>

            @if (error()) {
              <p class="inline-error">{{ error() }}</p>
            }

            <div class="button-row">
              <a class="button button-secondary" routerLink="/cart">Back to Cart</a>
              <button class="button" type="button" [disabled]="loading()" (click)="continueToPayment()">
                {{ loading() ? 'Creating booking…' : 'Continue to Payment' }}
              </button>
            </div>
          </article>
        } @else {
          <div class="empty-state">
            <h2>No package selected</h2>
            <p>Add a package to your cart before checking out.</p>
            <a class="button" routerLink="/venues">Browse Venues</a>
          </div>
        }
      </div>
    </section>
  `
})
export class CheckoutComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);
  private readonly router = inject(Router);
  readonly cart = inject(CartService);

  readonly loading = signal(false);
  readonly error = signal('');

  ngOnInit(): void {
    const item = this.cart.selection();

    if (
      !item ||
      item.package.id <= 0 ||
      !Number.isFinite(item.package.price) ||
      item.package.price < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      return;
    }

    this.analytics.trackBeginCheckout(item.package, item.quantity);
  }

  continueToPayment(): void {
    const item = this.cart.selection();

    if (!item || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.api.createBooking({ packageId: item.package.id, quantity: item.quantity }).subscribe({
      next: (booking) => {
        this.cart.setActiveBooking(booking.id);
        void this.router.navigate(['/payment']);
      },
      error: () => {
        this.error.set('We could not create the booking. Please check your selection and try again.');
        this.loading.set(false);
      }
    });
  }
}
