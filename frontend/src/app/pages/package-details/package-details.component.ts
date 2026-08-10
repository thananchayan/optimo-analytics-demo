import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { PackageItem } from '../../models/api.models';
import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-package-details',
  imports: [DecimalPipe, FormsModule, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        @if (loading()) {
          <div class="status-card">Loading package…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else if (packageItem(); as package) {
          <a class="back-link" [routerLink]="['/events', package.eventId]">← Event packages</a>
          <article class="booking-panel">
            <div>
              <p class="eyebrow">Package</p>
              <h1>{{ package.name }}</h1>
              <p>{{ package.description }}</p>
            </div>

            <div class="purchase-box">
              <div class="summary-row">
                <span>Price per package</span>
                <strong>{{ package.price | number: '1.2-2' }}</strong>
              </div>

              <label for="quantity">Quantity</label>
              <input
                id="quantity"
                type="number"
                min="1"
                step="1"
                [ngModel]="quantity()"
                (ngModelChange)="quantity.set(+$event)"
              />

              <div class="summary-row total-row">
                <span>Total</span>
                <strong>{{ package.price * quantity() | number: '1.2-2' }}</strong>
              </div>

              @if (quantityError()) {
                <p class="inline-error">{{ quantityError() }}</p>
              }

              <button class="button full-width" type="button" (click)="addToCart()">
                Add to Cart
              </button>
            </div>
          </article>
        }
      </div>
    </section>
  `
})
export class PackageDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);
  private readonly cart = inject(CartService);

  readonly packageItem = signal<PackageItem | null>(null);
  readonly quantity = signal(1);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly quantityError = signal('');

  ngOnInit(): void {
    const packageId = Number(this.route.snapshot.paramMap.get('packageId'));

    if (!Number.isInteger(packageId) || packageId <= 0) {
      this.error.set('The package ID is invalid.');
      this.loading.set(false);
      return;
    }

    this.api.getPackage(packageId).subscribe({
      next: (packageItem) => {
        this.packageItem.set(packageItem);
        this.analytics.trackPackageView(packageItem);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load this package. It may no longer be available.');
        this.loading.set(false);
      }
    });
  }

  addToCart(): void {
    const packageItem = this.packageItem();
    const quantity = this.quantity();

    if (!packageItem || !Number.isInteger(quantity) || quantity <= 0) {
      this.quantityError.set('Enter a whole-number quantity greater than zero.');
      return;
    }

    this.quantityError.set('');
    this.cart.setPackage(packageItem, quantity);
    this.analytics.trackAddToCart(packageItem, quantity);
    void this.router.navigate(['/cart']);
  }
}
