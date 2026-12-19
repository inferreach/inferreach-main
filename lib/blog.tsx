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
      'Switching domains between touches breaks trust signals and deliverability. The engineering reason behind single-domain sequences.',
    date: 'Jan 2027',
    readTime: '4 min read',
    status: 'coming-soon',
  },
  {
    slug: 'how-to-run-outbound-when-you-hire-a-founding-sdr',
    title: 'How to Run Outbound When You Hire a Founding SDR',
    summary:
      'First SDR, no playbook, no list. The infrastructure you need in place before the hire starts.',
    date: 'Feb 2027',
    readTime: '6 min read',
    status: 'coming-soon',
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}