import { computed, Injectable, signal } from '@angular/core';

import { CartSelection, PackageItem } from '../models/api.models';

const CART_STORAGE_KEY = 'optimo-cart';
const BOOKING_STORAGE_KEY = 'optimo-active-booking';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly selectedItem = signal<CartSelection | null>(this.readCart());
  private readonly bookingId = signal<number | null>(this.readBookingId());

  readonly selection = this.selectedItem.asReadonly();
  readonly activeBookingId = this.bookingId.asReadonly();
  readonly total = computed(() => {
    const item = this.selectedItem();
    return item ? item.package.price * item.quantity : 0;
  });

  setPackage(packageItem: PackageItem, quantity: number): void {
    const selection: CartSelection = { package: packageItem, quantity };
    this.selectedItem.set(selection);
    sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(selection));
    this.clearActiveBooking();
  }

  setActiveBooking(bookingId: number): void {
    this.bookingId.set(bookingId);
    sessionStorage.setItem(BOOKING_STORAGE_KEY, bookingId.toString());
  }

  clearCart(): void {
    this.selectedItem.set(null);
    sessionStorage.removeItem(CART_STORAGE_KEY);
  }

  clearActiveBooking(): void {
    this.bookingId.set(null);
    sessionStorage.removeItem(BOOKING_STORAGE_KEY);
  }

  private readCart(): CartSelection | null {
    const value = sessionStorage.getItem(CART_STORAGE_KEY);

    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as CartSelection;
    } catch {
      sessionStorage.removeItem(CART_STORAGE_KEY);
      return null;
    }
  }

  private readBookingId(): number | null {
    const value = Number(sessionStorage.getItem(BOOKING_STORAGE_KEY));
    return Number.isInteger(value) && value > 0 ? value : null;
  }
}
