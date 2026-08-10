import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Facility, Venue } from '../../models/api.models';
import { ApiService } from '../../services/api.service';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-venue-details',
  imports: [RouterLink],
  template: `
    <section class="page-section">
      <div class="shell">
        <a class="back-link" routerLink="/venues">← All venues</a>

        @if (loading()) {
          <div class="status-card">Loading venue…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else if (venue(); as currentVenue) {
          <div class="detail-hero">
            <p class="eyebrow">Venue</p>
            <h1>{{ currentVenue.name }}</h1>
            <p>{{ currentVenue.description }}</p>
            <p class="meta">{{ currentVenue.address }}</p>
          </div>

          <div class="section-heading">
            <h2>Facilities</h2>
            <span>{{ facilities().length }} available</span>
          </div>

          <div class="card-grid">
            @for (facility of facilities(); track facility.id) {
              <article class="card">
                <div class="card-icon">F</div>
                <h3>{{ facility.name }}</h3>
                <p>{{ facility.description }}</p>
                <a class="text-link" [routerLink]="['/facilities', facility.id]">
                  View events →
                </a>
              </article>
            } @empty {
              <div class="status-card">No facilities are available for this venue.</div>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class VenueDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly analytics = inject(AnalyticsService);

  readonly venue = signal<Venue | null>(null);
  readonly facilities = signal<Facility[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    const venueId = Number(this.route.snapshot.paramMap.get('venueId'));

    if (!Number.isInteger(venueId) || venueId <= 0) {
      this.error.set('The venue ID is invalid.');
      this.loading.set(false);
      return;
    }

    forkJoin({
      venue: this.api.getVenue(venueId),
      facilities: this.api.getVenueFacilities(venueId)
    }).subscribe({
      next: ({ venue, facilities }) => {
        this.venue.set(venue);
        this.facilities.set(facilities);
        this.analytics.trackEvent('view_venue', {
          venue_id: venue.id,
          venue_name: venue.name
        });
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load this venue. It may no longer be available.');
        this.loading.set(false);
      }
    });
  }
}
