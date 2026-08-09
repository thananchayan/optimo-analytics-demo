import { DecimalPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [DecimalPipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        <div class="page-heading">
          <div>
            <p class="eyebrow">Your selection</p>
            <h1>Cart</h1>
          </div>
        </div>

        @if (cart.selection(); as item) {
          <article class="summary-card">
            <div>
              <p class="label">Package</p>
              <h2>{{ item.package.name }}</h2>
              <p>{{ item.package.description }}</p>
            </div>

            <div class="summary-lines">
              <div class="summary-row">
                <span>Unit price</span>
                <strong>{{ item.package.price | number: '1.2-2' }}</strong>
              </div>
              <div class="summary-row">
                <span>Quantity</span>
                <strong>{{ item.quantity }}</strong>
              </div>
              <div class="summary-row total-row">
                <span>Total</span>
                <strong>{{ cart.total() | number: '1.2-2' }}</strong>
              </div>
            </div>

            <div class="button-row">
              <a class="button button-secondary" [routerLink]="['/packages', item.package.id]">Edit</a>
              <a class="button" routerLink="/checkout">Proceed to Checkout</a>
            </div>
          </article>
        } @else {
          <div class="empty-state">
            <h2>Your cart is empty</h2>
            <p>Select an event package to begin a booking.</p>
            <a class="button" routerLink="/venues">Browse Venues</a>
          </div>
        }
      </div>
    </section>
  `
})
export class CartComponent {
  readonly cart = inject(CartService);
}
