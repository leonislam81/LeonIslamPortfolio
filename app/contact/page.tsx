import type { Metadata } from 'next'
import Link from 'next/link'
import { Contact } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Contact & Request a Quote | Leon Islam',
  description:
    'Contact Leon Islam for Amazon Seller Central support, AI support, modern websites, e-commerce stores, digital marketing, or data entry — start with a free check.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <div className="dark bg-[#070b1a]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-slate-50 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          LEON<span className="text-teal-400">.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          <Link href="/amazon" className="transition hover:text-teal-300">Amazon</Link>
          <Link href="/ai-support" className="transition hover:text-teal-300">AI Support</Link>
          <Link href="/websites" className="transition hover:text-teal-300">Websites</Link>
          <Link href="/ecommerce" className="transition hover:text-teal-300">E-commerce</Link>
          <Link href="/digital-marketing" className="transition hover:text-teal-300">Marketing</Link>
          <Link href="/data-entry" className="transition hover:text-teal-300">Data Entry</Link>
          <Link href="/about" className="transition hover:text-teal-300">About</Link>
        </nav>
        <Link
          href="/free-audit"
          className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5"
        >
          Free check
        </Link>
      </header>
      <main id="main-content">
        <Contact headingLevel="h1" />
      </main>
      <footer className="border-t border-white/10 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row sm:px-8">
          <p>
            <span className="font-black text-slate-100">
              LEON<span className="text-teal-400">.</span>ISLAM
            </span>{' '}
            — Amazon, AI, websites, e-commerce &amp; marketing support.
          </p>
          <div className="flex gap-5 font-semibold">
            <Link href="/services" className="transition hover:text-teal-300">Services</Link>
            <Link href="/about" className="transition hover:text-teal-300">About</Link>
            <Link href="/amazon" className="transition hover:text-teal-300">Amazon</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
