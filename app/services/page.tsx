import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Amazon Seller Central, AI support & automation, modern websites with AI, e-commerce stores, digital marketing, and data entry — every service starts with a free check.',
  alternates: { canonical: '/services' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'services'}
        kicker={'ALL SERVICES'}
        titleTop={'Six ways I can'}
        titleAccent={'help you grow.'}
        sub={'One partner for your whole online business. Every service starts free — audit first, quote after, no obligation.'}
        freeOffer={'Get a free check'}
        serviceName={'Free check'}
        panelTitle={'YOUR ONLINE BUSINESS — AT A GLANCE'}
        bars={[
          { label: 'Amazon listing health', value: 92 },
          { label: 'Website & AI readiness', value: 88 },
          { label: 'Marketing performance', value: 81 },
        ]}
        chips={['Amazon', 'AI support', 'Websites', 'E-commerce', 'Marketing', 'Data entry']}
        featuresTitle={'Explore the services'}
        features={[
          { icon: 'package', title: 'Amazon Seller Central', text: 'Product entry, listings, variations, flat files, catalog cleanup, VA support. Free 10-ASIN check — see leonislam.com/amazon.' },
          { icon: 'bot', title: 'AI Support & Automation', text: 'AI chatbots, workflow automation, AI content help, tools setup. Free AI opportunity check — see /ai-support.' },
          { icon: 'globe', title: 'Modern Websites with AI', text: 'Fast modern websites with AI features built in. Free website audit — see /websites.' },
          { icon: 'cart', title: 'E-commerce Stores', text: 'Full functional Shopify, WooCommerce, and Wix stores. Free store health check — see /ecommerce.' },
          { icon: 'megaphone', title: 'Digital Marketing', text: 'Paid ads (Meta/Google), SEO, social, and email. Free marketing audit — see /digital-marketing.' },
          { icon: 'database', title: 'Data Entry & Admin', text: 'Spreadsheets, research, list building, CRM, recurring admin. Free sample task — see /data-entry.' },
        ]}
        deliverables={[
          'Free check or audit before any paid work',
          'Clear quote in writing — no surprises',
          'One point of contact for everything',
          'Clean handover you can check',
        ]}
        faqs={[
          { q: 'Where should I start?', a: 'With the free check for the service you need most. Amazon sellers usually start with the free 10-ASIN health check.' },
          { q: 'Can you handle more than one service?', a: 'Yes — that is the point. Amazon, website, AI, and marketing work together better with one partner.' },
          { q: 'How does pricing work?', a: 'Amazon packages are published on the Amazon page. Other services start with a free check, then a clear quote.' },
        ]}
      />
    </main>
  )
}
