import type { Metadata } from 'next'
import { AmazonPage } from '@/components/amazon-page'
import { PageFooter } from '@/components/page-footer'
import { SiteHeader } from '@/components/site-header'

const siteUrl = 'https://leonislam.com'

export const metadata: Metadata = {
  title: 'Amazon Seller Central Product Entry & Catalog Management',
  description:
    'Amazon Seller Central product data entry, listing creation, variation setup, catalog cleanup, and flat-file support. Start with a free 10-ASIN listing health check. Starter packages from $79.',
  alternates: { canonical: '/amazon' },
  openGraph: {
    title: 'Amazon Seller Central Product Entry & Catalog Management | Leon Islam',
    description:
      'Accurate product data entry, clean variations, and organized catalog updates for Amazon sellers. Free 10-ASIN listing health check, starter packages from $79.',
    url: `${siteUrl}/amazon`,
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${siteUrl}/amazon#service`,
      name: 'Amazon Seller Central Product Entry & Catalog Management',
      description:
        'Amazon Seller Central product data entry, listing creation and updates, variation setup, catalog cleanup, flat-file preparation, and ongoing Seller Central support.',
      url: `${siteUrl}/amazon`,
      serviceType: 'Amazon Seller Central product entry and catalog management',
      provider: { '@id': `${siteUrl}/#person` },
      areaServed: 'Worldwide',
      offers: [
        { '@type': 'Offer', name: 'Starter Batch — 50 products', price: '79', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Catalog Batch — 100 products', price: '129', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Seller Central Support — part-time monthly', price: '349', priceCurrency: 'USD' },
        { '@type': 'Offer', name: 'Dedicated Amazon VA — full-time monthly', price: '599', priceCurrency: 'USD' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How does the free 10-ASIN health check work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Send 10 ASINs from your store. I review each listing for missing attributes, variation problems, and formatting issues, then send you a short report. There is no charge and no obligation.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you guarantee Amazon listing approval or sales results?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Amazon controls listing approval and marketplace performance. The focus is on accurate, organized catalog information and careful task completion.',
          },
        },
      ],
    },
  ],
}

export default function AmazonRoutePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <AmazonPage />
      </main>
      <PageFooter />
    </>
  )
}
