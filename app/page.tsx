import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'

export const metadata: Metadata = {
  title: 'Leon Islam | Amazon, AI, Websites, E-commerce & Marketing Support',
  description:
    'Your catalog clean. Your website smart. Your marketing working. Amazon Seller Central support, AI support & automation, modern websites with AI, e-commerce stores, digital marketing, and data entry — starting with a free check.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Leon Islam | Amazon, AI, Websites, E-commerce & Marketing Support',
    description:
      'One partner for your online business — Amazon Seller Central, AI support, modern websites, e-commerce stores, digital marketing, and accurate data work. Start with a free check.',
    url: '/',
    type: 'website',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Leon Islam',
  url: 'https://www.leonislam.com',
  email: 'info@leonislam.com',
  description:
    'Amazon Seller Central support, AI support & automation, modern websites with AI, e-commerce stores, digital marketing, and data entry & admin support.',
  areaServed: 'Worldwide',
  makesOffer: [
    'Amazon Seller Central product entry & catalog management',
    'AI support & automation',
    'Modern websites with AI',
    'E-commerce store setup & management',
    'Digital marketing support',
    'Data entry & virtual admin support',
  ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content">
        <HomePage />
      </main>
    </>
  )
}
