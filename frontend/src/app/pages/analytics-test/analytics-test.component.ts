import { Component } from '@angular/core';

interface CampaignTestLink {
  label: string;
  source: string;
  medium: string;
  campaign: string;
  url: string;
}

@Component({
  selector: 'app-analytics-test',
  template: `
    <section class="page-section">
      <div class="shell narrow-shell">
        <div class="page-heading">
          <div>
            <p class="eyebrow">Development utility</p>
            <h1>Traffic source testing</h1>
            <p>
              Open one of these landing URLs to test GA4 campaign attribution. Each URL is
              generated from the current application origin, so no deployment domain is
              hard-coded.
            </p>
          </div>
        </div>

        <div class="notice">
          For a clean session-attribution test, copy a link into a new InPrivate window, then
          complete the booking journey. GA4 reads the UTM parameters from the landing URL.
        </div>

        <div class="campaign-list">
          @for (campaign of campaigns; track campaign.label) {
            <article class="campaign-card">
              <div>
                <p class="eyebrow">{{ campaign.medium }}</p>
                <h2>{{ campaign.label }}</h2>
                <dl>
                  <div><dt>Source</dt><dd>{{ campaign.source }}</dd></div>
                  <div><dt>Medium</dt><dd>{{ campaign.medium }}</dd></div>
                  <div><dt>Campaign</dt><dd>{{ campaign.campaign }}</dd></div>
                </dl>
              </div>

              <code>{{ campaign.url }}</code>
              <a class="button" [href]="campaign.url">Open test landing</a>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .campaign-list {
      display: grid;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .campaign-card {
      display: grid;
      gap: 1.25rem;
      padding: 1.5rem;
      border: 1px solid var(--border);
      border-radius: 18px;
      background: var(--surface);
      box-shadow: var(--shadow);
    }

    .campaign-card h2 {
      margin-bottom: 1rem;
    }

    dl {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem 2rem;
      margin: 0;
    }

    dl div {
      display: grid;
      gap: 0.2rem;
    }

    dt {
      color: var(--muted);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }

    dd {
      margin: 0;
      font-weight: 700;
    }

    code {
      overflow-wrap: anywhere;
      padding: 0.85rem;
      border-radius: 9px;
      background: var(--canvas);
      color: var(--primary-dark);
    }

    .button {
      width: fit-content;
    }
  `
})
export class AnalyticsTestComponent {
  readonly campaigns = [
    this.createCampaign('Facebook', 'facebook', 'social', 'summer_events'),
    this.createCampaign('Instagram', 'instagram', 'social', 'summer_events'),
    this.createCampaign('LinkedIn', 'linkedin', 'social', 'corporate_events'),
    this.createCampaign('Email newsletter', 'newsletter', 'email', 'august_events'),
    this.createCampaign('Partner website', 'partner_site', 'referral', 'venue_promotion')
  ];

  private createCampaign(
    label: string,
    source: string,
    medium: string,
    campaign: string
  ): CampaignTestLink {
    const url = new URL('/', window.location.origin);
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_medium', medium);
    url.searchParams.set('utm_campaign', campaign);

    return { label, source, medium, campaign, url: url.toString() };
  }
}
