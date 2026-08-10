import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { distinctUntilChanged, filter, map } from 'rxjs';

import { environment } from '../../environments/environment';
import { Booking, PackageItem } from '../models/api.models';
import { logAnalyticsEvent } from './analytics-logger';

const GOOGLE_TAG_SCRIPT_ID = 'optimo-google-tag';
const DEMO_PAYMENT_TYPE = 'demo_card';
const TRACKED_PURCHASES_STORAGE_KEY = 'optimo-ga4-purchases';

export type AnalyticsParameters = Record<string, unknown>;

interface Ga4Item {
  item_id: string;
  item_name: string;
  item_category: string;
  price: number;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly measurementId = environment.ga4MeasurementId;
  private initialized = false;

  initialize(): void {
    if (this.initialized || !/^G-[A-Z0-9]+$/.test(this.measurementId)) {
      return;
    }

    this.initialized = true;
    this.initializeDataLayer();
    this.loadGoogleTagScript();

    window.gtag('js', new Date());
    const configParameters: AnalyticsParameters = { send_page_view: false };

    if (environment.ga4DebugMode) {
      configParameters['debug_mode'] = true;
    }

    window.gtag('config', this.measurementId, configParameters);

    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        map((event) => event.urlAfterRedirects),
        distinctUntilChanged()
      )
      .subscribe((url) => this.trackPageView(url));
  }

  trackEvent(eventName: string, parameters: AnalyticsParameters = {}): boolean {
    if (!this.initialized || typeof window.gtag !== 'function') {
      return false;
    }

    logAnalyticsEvent(eventName, parameters);
    window.gtag('event', eventName, parameters);
    return true;
  }

  trackPageView(url: string, pageTitle = this.document.title): void {
    this.trackEvent('page_view', {
      page_title: pageTitle,
      page_location: window.location.href,
      page_path: url
    });
  }

  trackPackageView(packageItem: PackageItem): void {
    this.trackPackageEcommerceEvent('view_item', packageItem, 1);
  }

  trackAddToCart(packageItem: PackageItem, quantity: number): void {
    this.trackPackageEcommerceEvent('add_to_cart', packageItem, quantity);
  }

  trackBeginCheckout(packageItem: PackageItem, quantity: number): void {
    this.trackPackageEcommerceEvent('begin_checkout', packageItem, quantity);
  }

  trackPaymentInfo(packageItem: PackageItem, quantity: number): void {
    this.trackPackageEcommerceEvent('add_payment_info', packageItem, quantity, {
      payment_type: DEMO_PAYMENT_TYPE
    });
  }

  trackPurchase(booking: Booking): void {
    const transactionId = booking.bookingReference.trim();

    if (
      booking.bookingStatus.toLowerCase() !== 'paid' ||
      !transactionId ||
      this.wasPurchaseTracked(transactionId)
    ) {
      return;
    }

    const sent = this.trackEvent('purchase', {
      transaction_id: transactionId,
      currency: environment.ecommerceCurrency,
      value: booking.totalAmount,
      items: [
        this.mapToGa4Item(
          booking.packageId,
          booking.packageName,
          booking.unitPrice,
          booking.quantity
        )
      ]
    });

    if (sent) {
      this.rememberPurchase(transactionId);
    }
  }

  private trackPackageEcommerceEvent(
    eventName: 'view_item' | 'add_to_cart' | 'begin_checkout' | 'add_payment_info',
    packageItem: PackageItem,
    quantity: number,
    additionalParameters: AnalyticsParameters = {}
  ): void {
    this.trackEvent(eventName, {
      ...additionalParameters,
      currency: environment.ecommerceCurrency,
      value: packageItem.price * quantity,
      items: [this.mapPackageToGa4Item(packageItem, quantity)]
    });
  }

  private mapPackageToGa4Item(packageItem: PackageItem, quantity: number): Ga4Item {
    return this.mapToGa4Item(packageItem.id, packageItem.name, packageItem.price, quantity);
  }

  private mapToGa4Item(id: number, name: string, price: number, quantity: number): Ga4Item {
    return {
      item_id: `PACKAGE_${id}`,
      item_name: name,
      item_category: 'Package',
      price,
      quantity
    };
  }

  private wasPurchaseTracked(transactionId: string): boolean {
    if (typeof sessionStorage === 'undefined') {
      return false;
    }

    try {
      const storedIds = JSON.parse(sessionStorage.getItem(TRACKED_PURCHASES_STORAGE_KEY) ?? '[]');
      return Array.isArray(storedIds) && storedIds.includes(transactionId);
    } catch {
      return false;
    }
  }

  private rememberPurchase(transactionId: string): void {
    if (typeof sessionStorage === 'undefined') {
      return;
    }

    try {
      const storedValue = sessionStorage.getItem(TRACKED_PURCHASES_STORAGE_KEY) ?? '[]';
      const storedIds = JSON.parse(storedValue);
      const purchaseIds = Array.isArray(storedIds) ? storedIds : [];
      sessionStorage.setItem(
        TRACKED_PURCHASES_STORAGE_KEY,
        JSON.stringify([...new Set([...purchaseIds, transactionId])])
      );
    } catch {
      // Analytics storage failures must not interrupt a successful booking flow.
    }
  }

  private initializeDataLayer(): void {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    } as Window['gtag'];
  }

  private loadGoogleTagScript(): void {
    if (this.document.getElementById(GOOGLE_TAG_SCRIPT_ID)) {
      return;
    }

    const script = this.document.createElement('script');
    script.id = GOOGLE_TAG_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.measurementId)}`;
    this.document.head.appendChild(script);
  }

}
