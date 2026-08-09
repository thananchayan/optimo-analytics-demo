import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Booking } from '../../models/api.models';
import { ApiService } from '../../services/api.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-booking-success',
  imports: [DatePipe, DecimalPipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        @if (loading()) {
          <div class="status-card">Loading booking confirmation…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else if (booking(); as confirmedBooking) {
          <article class="success-card">
            <div class="success-mark">✓</div>
            <p class="eyebrow">Booking confirmed</p>
            <h1>You're all set.</h1>
            <p>Your demo payment was successful and the booking is now confirmed.</p>

            <div class="confirmation-grid">
              <div>
                <span>Booking reference</span>
                <strong>{{ confirmedBooking.bookingReference }}</strong>
              </div>
              <div>
                <span>Amount</span>
                <strong>{{ confirmedBooking.totalAmount | number: '1.2-2' }}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong class="status-paid">{{ confirmedBooking.bookingStatus }}</strong>
              </div>
              <div>
                <span>Booking date</span>
                <strong>{{ confirmedBooking.bookingDate | date: 'medium' }}</strong>
              </div>
            </div>

            <a class="button" routerLink="/venues">Browse More Venues</a>
          </article>
        }
      </div>
    </section>
  `
})
export class BookingSuccessComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly cart = inject(CartService);

  readonly booking = signal<Booking | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    const bookingId = Number(this.route.snapshot.paramMap.get('bookingId'));

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      this.error.set('The booking ID is invalid.');
      this.loading.set(false);
      return;
    }

    this.api.getBooking(bookingId).subscribe({
      next: (booking) => {
        this.booking.set(booking);
        this.cart.clearCart();
        this.cart.clearActiveBooking();
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load this booking confirmation.');
        this.loading.set(false);
      }
    });
  }
}
