import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { EventItem, Facility } from '../../models/api.models';
import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-facility-details',
  imports: [DatePipe, RouterLink],
  template: `
    <section class="page-section">
      <div class="shell">
        @if (loading()) {
          <div class="status-card">Loading facility…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else if (facility(); as currentFacility) {
          <a class="back-link" [routerLink]="['/venues', currentFacility.venueId]">← Venue</a>
          <div class="detail-hero">
            <p class="eyebrow">Facility</p>
            <h1>{{ currentFacility.name }}</h1>
            <p>{{ currentFacility.description }}</p>
          </div>

          <div class="section-heading">
            <h2>Upcoming events</h2>
            <span>{{ events().length }} available</span>
          </div>

          <div class="card-grid">
            @for (event of events(); track event.id) {
              <article class="card">
                <p class="date-label">{{ event.startDateTime | date: 'MMM d, y' }}</p>
                <h3>{{ event.name }}</h3>
                <p>{{ event.description }}</p>
                <p class="meta">
                  {{ event.startDateTime | date: 'shortTime' }}–{{ event.endDateTime | date: 'shortTime' }}
                </p>
                <a class="text-link" [routerLink]="['/events', event.id]">View packages →</a>
              </article>
            } @empty {
              <div class="status-card">No events are currently scheduled.</div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class FacilityDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);

  readonly facility = signal<Facility | null>(null);
  readonly events = signal<EventItem[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    const facilityId = Number(this.route.snapshot.paramMap.get('facilityId'));

    if (!Number.isInteger(facilityId) || facilityId <= 0) {
      this.error.set('The facility ID is invalid.');
      this.loading.set(false);
      return;
    }

    forkJoin({
      facility: this.api.getFacility(facilityId),
      events: this.api.getFacilityEvents(facilityId)
    }).subscribe({
      next: ({ facility, events }) => {
        this.facility.set(facility);
        this.events.set(events);
        this.analytics.trackEvent('view_facility', {
          venue_id: facility.venueId,
          facility_id: facility.id,
          facility_name: facility.name
        });
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load this facility. It may no longer be available.');
        this.loading.set(false);
      }
    });
  }
}
