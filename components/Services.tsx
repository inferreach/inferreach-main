const CALENDLY_URL =
  'https://calendly.com/hello-inferreach/quick-call-next-steps'

const coreOffers = [
  {
    id: 'managed-pod',
    badges: ['MOST POPULAR', 'DONE FOR YOU'],
    title: 'Managed Outbound Pod',
    subhead: 'Pipeline without managing reps or tools.',
    description:
      'We run the entire outbound system: verified lists, secondary domains, copy, and follow-ups. You take calls and close.',
    bullets: [
      '1,000 verified founder contacts / month',
      '2 to 3 secondary domains + 6-alias rotation',
      '14-day warmup + 3-tier fail-closed verification',
      'Replies routed to your inbox + CRM sync',
    ],
    footnote: 'You: show up to qualified calls and close.',
    cta: 'Book 10-Min Walkthrough ->',
    featured: true,
  },
  {
    id: 'sdr-enablement',
    badges: ['SYSTEMS & ENABLEMENT'],
    title: 'SDR Enablement Track',
    subhead: 'For teams hiring a Founding SDR or AE.',
    description:
      'We build the engine, train your rep, and hand over the playbook so month one works.',
    bullets: [
      'Full handover: domains, DNS, warmup, alias rules',
      'ICP training + fail-closed verification workflow',
      'Live campaign reviews + subject / spintax tests',
      'Weekly coaching + HubSpot or GHL sync',
    ],
    footnote: 'You: your SDR runs daily outreach on our infra.',
    cta: 'Discuss Architecture ->',
    featured: false,
  },
  {
    id: 'gtm-engineering',
    badges: ['DATA & INFRASTRUCTURE'],
    title: 'GTM & Data Engineering',
    subhead: 'Clean data, routing, and domain protection.',
    description:
      'We repair the plumbing behind your revenue team. Enrichment, verification, dedupe, and clean CRM routing.',
    bullets: [
      'Custom Python + n8n workflows',
      'Waterfall enrichment + 90-day dedupe',
      'CRM cleanup + lifecycle mapping',
      'SPF, DKIM, DMARC + reputation audit',
    ],
    footnote: 'You: clean data in your CRM from day one.',
    cta: 'Audit My Data ->',
    featured: false,
  },
]

const technicalScope = [
  {
    title: 'Secondary Domains & DNS',
    text: '2 to 3 isolated domains. SPF, DKIM, DMARC configured before send 1.',
  },
  {
    title: '6-Alias & 90-Day Locks',
    text: 'Even rotation across 6 aliases. 90-day locks stop double contact.',
  },
  {
    title: 'Mailbox Warmup',
    text: '14-day ramp from 10 to 15 sends/day up to 30 to 40 per inbox.',
  },
  {
    title: 'Waterfall Verification',
    text: '3-tier fail-closed check. Under 1 to 2% hard bounces. Zero guessed emails.',
  },
  {
    title: 'Short Human Copy',
    text: '2 to 3 word subjects. Peer tone. Specific numbers, no fluff.',
  },
  {
    title: '3-Day / 7-Day Follow-Ups',
    text: 'Day 3 to 4 and day 7 to 8 only. Always on original sender thread.',
  },
]

const engagementFit = [
  {
    model: 'Managed Outbound Pod',
    bestFor: 'Funded founders who want pipeline without reps',
    involvement: 'Show up to calls and close.',
  },
  {
    model: 'SDR Enablement Track',
    bestFor: 'Teams hiring a Founding SDR or AE',
    involvement: 'Your SDR runs daily outreach on our system.',
  },
  {
    model: 'GTM & Data Engineering',
    bestFor: 'Messy data, bad deliverability, or broken CRM routing',
    involvement: 'Review architecture and hand over target specs.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services services-v2">
      <div className="container">
        {/* SECTION 1: 3 CORE OFFER CARDS */}
        <div className="service-grid three-col services-cards-grid">
          {coreOffers.map((offer) => (
            <div
              key={offer.id}
              className={`service-card${offer.featured ? ' is-featured' : ''}`}
            >
              <div className="service-content">
                <div className="service-badge-row">
                  {offer.badges.map((badge) => (
                    <span key={badge} className="service-badge">
                      {badge}
                    </span>
                  ))}
                </div>

                <h3>{offer.title}</h3>
                <p className="service-subhead">{offer.subhead}</p>
                <p className="service-desc">{offer.description}</p>

                <ul className="service-features">
                  {offer.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="service-involvement">{offer.footnote}</div>

                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-cta"
                >
                  {offer.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 2: TECHNICAL SCOPE */}
        <div className="tech-scope-block">
          <div className="tech-scope-header">
            <span className="arch-label">TECHNICAL SCOPE | DELIVERABLES</span>
            <h3 className="section-title-sm">What sits inside the engine</h3>
          </div>

          <div className="tech-scope-grid">
            {technicalScope.map((item, idx) => (
              <div key={item.title} className="tech-scope-card">
                <div className="tech-scope-index">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: ENGAGEMENT FIT */}
        <div className="fit-block">
          <h3 className="fit-header">Who each model fits</h3>
          <div className="fit-grid">
            {engagementFit.map((row) => (
              <div key={row.model} className="fit-card">
                <div className="fit-model">{row.model}</div>
                <div className="fit-meta">
                  <span className="fit-key">Best for</span>
                  <p>{row.bestFor}</p>
                </div>
                <div className="fit-meta">
                  <span className="fit-key">Involvement</span>
                  <p>{row.involvement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}