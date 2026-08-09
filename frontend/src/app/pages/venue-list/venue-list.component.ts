import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Venue } from '../../models/api.models';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-venue-list',
  imports: [RouterLink],
  template: `
    <section class="page-section">
      <div class="shell">
        <div class="page-heading">
          <div>
            <p class="eyebrow">Start exploring</p>
            <h1>Venues</h1>
            <p>Choose a venue to see its facilities and upcoming events.</p>
          </div>
        </div>

        @if (loading()) {
          <div class="status-card">Loading venues…</div>
        } @else if (error()) {
          <div class="status-card error">{{ error() }}</div>
        } @else {
          <div class="card-grid">
            @for (venue of venues(); track venue.id) {
              <article class="card">
                <div class="card-icon">V</div>
                <h2>{{ venue.name }}</h2>
                <p>{{ venue.description }}</p>
                <p class="meta">{{ venue.address }}</p>
                <a class="text-link" [routerLink]="['/venues', venue.id]">View venue →</a>
              </article>
            }
          </div>
        }
      </div>
    </section>
  `
})
export class VenueListComponent implements OnInit {
  private readonly api = inject(ApiService);

  readonly venues = signal<Venue[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getVenues().subscribe({
      next: (venues) => {
        this.venues.set(venues);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('We could not load venues. Make sure the backend is running and try again.');
        this.loading.set(false);
      }
    });
  }
}
