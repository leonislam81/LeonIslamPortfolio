import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: 'About Leon Islam',
  description:
    'Leon Islam helps sellers and businesses worldwide with Amazon Seller Central, AI support, modern websites, e-commerce stores, digital marketing, and accurate data work.',
  alternates: { canonical: '/about' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'about'}
        kicker={'ABOUT LEON ISLAM'}
        titleTop={'Hi, I am Leon.'}
        titleAccent={'Your online partner.'}
        sub={'I help sellers and businesses worldwide with Amazon Seller Central, AI support, modern websites, e-commerce stores, digital marketing, and accurate data work — directly, with no agency layers.'}
        freeOffer={'Get a free check'}
        serviceName={'Free check'}
        panelTitle={'WORKING WITH ME — AT A GLANCE'}
        bars={[
          { label: 'Accuracy & care', value: 95 },
          { label: 'Clear communication', value: 93 },
          { label: 'On-time delivery', value: 91 },
        ]}
        chips={['Mon–Sat, 9 AM–8 PM (GMT+6)', 'Working worldwide', 'Fast, clear replies', 'One point of contact']}
        featuresTitle={'How I work'}
        features={[
          { icon: 'search', title: 'Audit first', text: 'Every engagement starts with a free check, so you see exactly what needs doing before paying.' },
          { icon: 'pen', title: 'Clear, careful work', text: 'Attention to the details that keep listings, websites, and records accurate.' },
          { icon: 'message', title: 'Responsive communication', text: 'Clear updates and practical questions when something needs confirming.' },
          { icon: 'zap', title: 'Fast turnaround', text: 'Focused batches and projects delivered on the timeline we agree.' },
          { icon: 'settings', title: 'Organized handover', text: 'Spreadsheet handovers and notes you can check, reuse, and build on.' },
          { icon: 'sparkles', title: 'AI-assisted, human-checked', text: 'Modern AI tools for speed, human judgment for quality — never copy-paste output.' },
        ]}
        deliverables={[
          'Direct communication — you talk to me, not a team queue',
          'Free check before any paid work',
          'Written scope, timeline, and quote',
          'Clean handover with notes',
        ]}
        faqs={[
          { q: 'Where are you based?', a: 'Bangladesh (GMT+6), working with clients worldwide, Monday to Saturday, 9 AM–8 PM my time.' },
          { q: 'How do we start?', a: 'Pick a free check — Amazon 10-ASIN health check, website audit, AI opportunity check, or another service — and send me the details.' },
          { q: 'How do payments work?', a: 'Clear quote first, then payment through the method we agree (Payoneer available for international clients).' },
        ]}
      />
    </main>
  )
}
