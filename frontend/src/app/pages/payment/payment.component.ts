import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-payment',
  imports: [DecimalPipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        <div class="payment-card">
          <div class="demo-badge">Demo only</div>
          <p class="eyebrow">Payment</p>
          <h1>This is a demo payment.</h1>
          <p>No card details or real funds are required. The button below marks the pending booking as paid.</p>

          @if (cart.selection(); as item) {
            <div class="summary-row total-row payment-total">
              <span>Amount</span>
              <strong>{{ cart.total() | number: '1.2-2' }}</strong>
            </div>
          }

          @if (!cart.activeBookingId()) {
            <div class="status-card error">No pending booking was found. Return to checkout to continue.</div>
            <a class="button button-secondary" routerLink="/checkout">Return to Checkout</a>
          } @else {
            @if (error()) {
              <p class="inline-error">{{ error() }}</p>
            }
            <button class="button full-width" type="button" [disabled]="loading()" (click)="simulatePayment()">
              {{ loading() ? 'Processing…' : 'Simulate Successful Payment' }}
            </button>
          }
        </div>
      </div>
    </section>
  `
})
export class PaymentComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);
  private readonly router = inject(Router);
  readonly cart = inject(CartService);

  readonly loading = signal(false);
  readonly error = signal('');

  ngOnInit(): void {
    const item = this.cart.selection();
    const bookingId = this.cart.activeBookingId();

    if (
      !bookingId ||
      !item ||
      item.package.id <= 0 ||
      !Number.isFinite(item.package.price) ||
      item.package.price < 0 ||
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      return;
    }

    this.analytics.trackPaymentInfo(item.package, item.quantity);
  }

  simulatePayment(): void {
    const bookingId = this.cart.activeBookingId();

    if (!bookingId || this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.api.payBooking(bookingId).subscribe({
      next: (booking) => {
        this.analytics.trackPurchase(booking);
        void this.router.navigate(['/booking-success', booking.id]);
      },
      error: () => {
        this.error.set('The demo payment could not be completed. The booking may already be paid.');
        this.loading.set(false);
      }
    });
  }
}
