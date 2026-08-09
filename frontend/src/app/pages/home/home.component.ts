import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="hero page-section">
      <div class="shell hero-grid">
        <div>
          <p class="eyebrow">Venue booking, simplified</p>
          <h1>Optimo Analytics Demo</h1>
          <p class="hero-copy">
            Explore venues, discover upcoming events, choose a package, and complete a
            simulated booking journey.
          </p>
          <a class="button" routerLink="/venues">Browse Venues</a>
        </div>

        <div class="journey-card" aria-label="Booking journey">
          <span>Venue</span>
          <span>Facility</span>
          <span>Event</span>
          <span>Package</span>
          <span>Booking</span>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}
