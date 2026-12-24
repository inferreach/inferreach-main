import type { ReactNode } from 'react'

export type BlogPost = {
  slug: string
  title: string
  summary: string
  date: string
  readTime: string
  status: 'published' | 'coming-soon'
  content?: ReactNode
}

export const posts: BlogPost[] = [
  {
    slug: 'why-we-drop-30-percent-of-leads',
    title: 'Why We Drop 30% of Leads Before Sending a Single Email',
    summary:
      'Every outbound list looks clean in a spreadsheet until you hit send. Here is what breaks, and why we throw out almost a third of every batch first.',
    date: 'Dec 15, 2026',
    readTime: '5 min read',
    status: 'published',
    content: (
      <>
        <p>
          You pull 2,000 contacts from a directory or a data tool. It looks
          fine. Full names, company domains, job titles. You load them into
          Instantly or Smartlead, hit start, and within twenty minutes you get
          60 bounces back. A couple of domains start throttling you the next
          day.
        </p>
        <p>
          This happens because most lead lists are not lists of people. They
          are lists of rows that matched a filter at some point. People change
          jobs, companies shut down, scrapers pick up typos, and older
          databases sell the same dead inboxes over and over.
        </p>
        <p>
          We run every contact through a four-step check before it can touch a
          campaign. If it fails a step, it is gone. No override, no retry
          button. Across the batches we process, that removes roughly 30% of
          the input.
        </p>

        <h2>Why you cannot just eat the bounces</h2>
        <p>
          A bounce is not just one wasted send. Every mailbox provider is
          watching how your domain behaves in aggregate. If you send 500 emails
          and 40 hard bounce, Google and Microsoft treat that as a sign that
          you do not maintain your list. Do it a few times on a new domain and
          you end up in spam or get rejected outright.
        </p>
        <p>
          It gets worse if you rotate across multiple domains. If six domains
          share the same tracking pixel, link redirects, or DNS setup, a bad
          batch on one domain drags the other five down with it. Fixing
          reputation after that takes weeks of warmup and low volume.
        </p>

        <h2>The four checks we run</h2>
        <p>
          There is nothing exotic here. It is the same DNS and SMTP layer every
          mail server uses. We just refuse to skip any of it.
        </p>
        <ol>
          <li>
            <strong>Syntax and domain sanity check.</strong> Is the address
            actually formatted like an email? Does the domain resolve at all?
            Misspellings like <code>gmial.com</code> or dead parked domains get
            cut right here.
          </li>
          <li>
            <strong>MX record lookup.</strong> Does this domain actually run a
            mail server? A lot of scraped domains have a website and an A
            record, but no MX record. They literally cannot receive mail.
          </li>
          <li>
            <strong>SMTP handshake.</strong> We connect to the mail exchanger
            and ask if the mailbox exists. If the server says 550 no such user,
            the contact is dropped. If it gives a temporary error or greylist
            response, it goes into a retry queue instead of the campaign.
          </li>
          <li>
            <strong>Catch-all quarantine.</strong> Some servers accept mail for
            every address at the domain, even fake ones. There is no way to
            confirm a person exists behind an address on a catch-all domain.
            We flag it and leave it out.
          </li>
        </ol>
        <p>
          We do not guess patterns like <code>first.last@</code> or{' '}
          <code>f.last@</code> on catch-alls. That is just hoping a bounce
          turns into a lead. It does not work often enough to pay for the
          reputation hit.
        </p>

        <h2>Where the 30% goes</h2>
        <p>
          We recently ran 12,000 records from three sources through the
          pipeline. A CRM export, a purchased list, and a batch pulled from a
          B2B directory. 3,400 addresses failed:
        </p>
        <ul>
          <li>18% failed syntax or had dead, parked domains</li>
          <li>6% had no MX record</li>
          <li>4% hard bounced on the SMTP check</li>
          <li>2% were catch-all domains we could not verify</li>
        </ul>
        <p>
          The split changes depending on where the data came from. The CRM
          export was mostly clean because sales had been emailing those people
          already. The scraped directory was closer to 40% junk. The average
          across typical outbound inputs sits around 30%.
        </p>
        <p>
          Dropping a third of your list feels wrong if you paid per record or
          spent hours pulling it. But you did not lose a third of your leads.
          Those addresses were never reachable in the first place. They were
          just waiting to hurt your domain.
        </p>

        <h2>What the remaining 70% buys you</h2>
        <p>
          When nothing unverified gets through, bounce rate across our six
          sending domains stays under 1%. That leaves deliverability quiet
          enough that the 70% of contacts who are real actually land in the
          primary tab instead of sitting in spam.
        </p>
        <p>
          Fewer sends, cleaner inbox placement. If you want to see what that
          looks like on your own list, send over your ICP and we will show you
          what survives.
        </p>
      </>
    ),
  },
  {
    slug: 'why-follow-ups-must-come-from-the-same-domain',
    title: 'Why Follow-Ups Must Come From the Same Domain',
    summary:
      'Switching domains between touches breaks thread continuity and splits your reputation signals. Here is why follow-ups stay locked to the original sender.',
    date: 'Dec 20, 2026',
    readTime: '4 min read',
    status: 'published',
    content: (
      <>
        <p>
          Someone tells you to rotate sending domains, so you set up three
          domains and split a sequence across them: touch 1 from domain A,
          touch 2 from domain B, touch 3 from domain C. It sounds like extra
          protection. In practice it breaks both technical threading and human
          trust.
        </p>
        <p>
          A follow-up is not a new outbound attempt. It is a continuation of an
          existing conversation that the recipient never replied to. It has to
          come from the exact same domain and alias that sent the first email.
        </p>

        <h2>What happens in the mail headers</h2>
        <p>
          When you send follow-ups inside the same thread, the mail client
          keeps two headers intact: <code>In-Reply-To</code> and{' '}
          <code>References</code>. Gmail, Outlook, and Apple Mail group the
          messages together and see a single sender with matching SPF, DKIM,
          and DMARC alignment.
        </p>
        <p>
          Change the sending domain on step 2 and one of two things happens.
          Either the new email starts a separate thread, or the headers point
          back to a message sent from a different domain. Mailbox providers do
          not like mismatched reply chains, and recipients see a new sender
          name or domain out of nowhere.
        </p>

        <h2>Why prospects flag it as spam</h2>
        <p>
          A founder sees an email from <code>alex@northstar-hq.com</code> on
          Monday. They ignore it. On Thursday, they get a follow-up from{' '}
          <code>alex@northstar-mail.com</code>. It mentions the Monday email,
          which makes no sense to them because they do not recognize the second
          domain.
        </p>
        <p>
          That is how cold emails get reported as phishing or spam. You spent
          time setting up secondary domains so you would not burn your main
          brand, then you burned your secondary domain on touch 2 by making it
          look like an impersonator.
        </p>

        <h2>Domain reputation builds per domain, not per campaign</h2>
        <p>
          Reputation is tracked at the domain and IP level. Positive signals
          come from opens, replies, and replies that stay in the same thread.
          If touch 1 gets opened and touch 2 arrives from a different domain
          with zero history, the second domain does not inherit that positive
          signal. You are starting from zero on every step.
        </p>
        <p>
          We use 6 aliases per domain and lock each domain for 90 days. Those
          6 aliases are for spreading cold first touches evenly so no single
          mailbox hits provider limits. They are not meant to be shuffled
          between steps in a live thread.
        </p>

        <h2>How the rules work in practice</h2>
        <ul>
          <li>
            <strong>First touch:</strong> rotates across the 6 aliases on the
            assigned secondary domain.
          </li>
          <li>
            <strong>Follow-up 1 (day 3 to 4):</strong> sent from the exact same
            alias and domain as touch 1, inside the original thread.
          </li>
          <li>
            <strong>Follow-up 2 (day 7 to 8):</strong> same alias, same domain,
            same thread, only if Follow-up 1 exists.
          </li>
          <li>
            <strong>Suppression:</strong> once an alias contacts a domain, the
            other 5 aliases in the pool are blocked from cold-emailing that
            contact.
          </li>
        </ul>
        <p>
          Keep the whole sequence on one domain per contact. If that domain
          has a problem, stop the campaign and fix DNS or list quality. Do not
          move half the sequence to another domain and hope the recipient does
          not notice.
        </p>
      </>
    ),
  },
  {
    slug: 'how-to-run-outbound-when-you-hire-a-founding-sdr',
    title: 'How to Run Outbound When You Hire a Founding SDR',
    summary:
      'First SDR, no playbook, no clean list. The infrastructure that needs to be running before day one so month one produces calls instead of bounces.',
    date: 'Dec 24, 2026',
    readTime: '6 min read',
    status: 'published',
    content: (
      <>
        <p>
          You just closed a round or hit your first revenue milestone, so you
          hire a founding SDR. They start Monday. You give them a laptop, a
          LinkedIn login, and a list of companies you want to target.
        </p>
        <p>
          Three weeks later they have sent 600 emails, booked one meeting, and
          bounced 45 messages off your main domain. Now you are warming up new
          domains from scratch while the rep questions whether outbound works.
        </p>
        <p>
          A founding SDR cannot build the pipeline and the infrastructure at
          the same time. If they have to guess emails, build scrapers, and
          configure DNS in week one, they are not doing sales. Before they
          start, these four pieces should already be live.
        </p>

        <h2>1. Sending domains and DNS before day one</h2>
        <p>
          Do not send from your primary company domain. Set up 2 to 3 secondary
          domains or subdomains in advance and start warmup at least 10 to 14
          days before the SDR sends email 1.
        </p>
        <ul>
          <li>SPF, DKIM, and DMARC configured and verified</li>
          <li>Custom tracking domain or tracking turned off entirely</li>
          <li>Warmup ramping from 10 to 15 sends per inbox up to 30 to 40</li>
          <li>6 aliases per domain with a 90-day lock rule</li>
        </ul>
        <p>
          If the SDR starts on day 1 and warmup starts on day 1, they sit
          around for two weeks or rush the ramp and get throttled.
        </p>

        <h2>2. One verified list queue, not five tabs</h2>
        <p>
          The rep should not spend mornings scraping Apollo or guessing email
          patterns. Give them a single source of truth in the CRM or a sheet
          synced to it.
        </p>
        <p>
          Every row in that queue should already have gone through verification
          and dedupe:
        </p>
        <ul>
          <li>MX and SMTP verified, catch-alls excluded or quarantined</li>
          <li>Enriched with company, role, and a specific reason to reach out</li>
          <li>Checked against 90-day suppression lists so nobody gets hit twice</li>
          <li>Assigned to one sender domain and alias</li>
        </ul>
        <p>
          When the queue is clean, the rep opens it, picks 40 to 50 contacts,
          reviews the first lines, and sends. No list building, no bounce
          roulette.
        </p>

        <h2>3. A fixed sequence structure and copy rules</h2>
        <p>
          Founding SDRs write too much when left alone. Give them strict
          constraints instead of a 400-word template.
        </p>
        <ul>
          <li>Subject lines: 2 to 3 words, lowercase, no emojis</li>
          <li>Touch 1: 3 to 4 sentences max, one specific company detail, one clear ask</li>
          <li>Follow-up 1: day 3 to 4, same thread, same alias, adds one new proof point</li>
          <li>Follow-up 2: day 7 to 8, same thread, short bump or new angle</li>
          <li>Stop the sequence immediately on any reply, out-of-office gets paused, not cancelled</li>
        </ul>
        <p>
          Lock the structure so the rep focuses on personalization hooks and
          reply handling, not inventing new sequences every week.
        </p>

        <h2>4. Clear CRM stages and reply routing</h2>
        <p>
          If replies land in the SDR inbox and CRM stays empty, you have no
          idea what is working. Route replies to the rep and sync every event
          to HubSpot, GHL, or Salesforce.
        </p>
        <p>
          Keep the statuses boring and consistent:
        </p>
        <ol>
          <li>
            <strong>Queued:</strong> verified, ready to send
          </li>
          <li>
            <strong>Contacted:</strong> step 1 sent, waiting for follow-up window
          </li>
          <li>
            <strong>Replied:</strong> sequence stopped, rep owns next step
          </li>
          <li>
            <strong>Booked:</strong> call on calendar
          </li>
          <li>
            <strong>Not now / Disqualified:</strong> suppressed from future campaigns for 90 days
          </li>
        </ol>

        <h2>What to measure in month one</h2>
        <p>
          Ignore open rates. Pixel tracking hurts deliverability and Apple Mail
          blocks most opens anyway. Track four things:
        </p>
        <ul>
          <li>Hard bounce rate: keep under 1 to 2%</li>
          <li>Total replies per 100 sent contacts (target 3 to 8 depending on offer)</li>
          <li>Qualified calls booked per week</li>
          <li>Which alias or domain is taking the most spam complaints or bounces</li>
        </ul>
        <p>
          If bounce rate is low and reply rate is flat, it is a targeting or
          copy problem. If bounce rate is high, stop sending and fix the list
          filter or DNS before writing new scripts.
        </p>

        <h2>Founder vs SDR split</h2>
        <p>
          The founder owns the offer, pricing, and closing. The SDR owns daily
          queue execution, first-line personalization, and booking calls. The
          infrastructure stays isolated so when you add a second SDR later, you
          copy a working engine instead of rebuilding from zero.
        </p>
        <p>
          Hiring a founding SDR works when the system is already running. If
          you want to see the setup we hand over, get in touch and we can walk
          through the architecture.
        </p>
      </>
    ),
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}