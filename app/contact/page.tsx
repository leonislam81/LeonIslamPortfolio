import type { Metadata } from 'next'
import { Contact } from '@/components/contact'
import { ContactShell } from '@/components/contact-shell'

export const metadata: Metadata = {
  title: 'Contact & Request a Quote',
  description:
    'Contact Leon Islam for Amazon Seller Central support, AI support, modern websites, e-commerce stores, digital marketing, or data entry — start with a free check.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <ContactShell>
      <Contact headingLevel="h2" />
    </ContactShell>
  )
}
