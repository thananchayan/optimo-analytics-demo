import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { EventItem, PackageItem } from '../../models/api.models';
import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-event-details',
  imports: [DatePipe, DecimalPipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell">
        @if (loading()) {
          <div class="status-card">Loading event…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else if (event(); as currentEvent) {
          <a class="back-link" [routerLink]="['/facilities', currentEvent.facilityId]">← Facility</a>
          <div class="detail-hero">
            <p class="eyebrow">Event</p>
            <h1>{{ currentEvent.name }}</h1>
            <p>{{ currentEvent.description }}</p>
            <p class="meta">
              {{ currentEvent.startDateTime | date: 'medium' }} to
              {{ currentEvent.endDateTime | date: 'medium' }}
            </p>
          </div>

          <div class="section-heading">
            <h2>Choose a package</h2>
            <span>{{ packages().length }} options</span>
          </div>

          <div class="card-grid">
            @for (package of packages(); track package.id) {
              <article class="card package-card">
                <div>
                  <h3>{{ package.name }}</h3>
                  <p>{{ package.description }}</p>
                </div>
                <div>
                  <p class="price">{{ package.price | number: '1.2-2' }}</p>
                  <a class="button button-secondary" [routerLink]="['/packages', package.id]">
                    Select package
                  </a>
                </div>
              </article>
            } @empty {
              <div class="status-card">No packages are currently available.</div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class EventDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);

  readonly event = signal<EventItem | null>(null);
  readonly packages = signal<PackageItem[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    const eventId = Number(this.route.snapshot.paramMap.get('eventId'));

    if (!Number.isInteger(eventId) || eventId <= 0) {
      this.error.set('The event ID is invalid.');
      this.loading.set(false);
      return;
    }

    forkJoin({
      event: this.api.getEvent(eventId),
      packages: this.api.getEventPackages(eventId)
    }).subscribe({
      next: ({ event, packages }) => {
        this.event.set(event);
        this.packages.set(packages);
        this.analytics.trackEvent('view_event', {
          venue_id: event.venueId,
          facility_id: event.facilityId,
          event_id: event.id,
          event_name: event.name
        });
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load this event. It may no longer be available.');
        this.loading.set(false);
      }
    });
  }
}
