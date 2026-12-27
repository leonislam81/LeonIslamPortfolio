import type { Metadata } from 'next'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, CalendarDays, CheckCircle2, HelpCircle, Mail, Sparkles } from 'lucide-react'
import { BookingLink } from '@/components/booking-link'
import { getServicePage, servicePages } from '@/lib/service-pages'
import { PageMascot } from '@/components/page-mascot'

const siteUrl = 'https://leonislam.com'

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getServicePage(slug)
  if (!service) return {}

  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.description,
      url: `${siteUrl}/services/${service.slug}`,
    },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServicePage(slug)
  if (!service) notFound()

  const faqSchema = {
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  const serviceSchema = {
    '@type': 'Service',
    '@id': `${siteUrl}/services/${service.slug}#service`,
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services/${service.slug}`,
    serviceType: service.title,
    provider: { '@id': 'https://leonislam.com/#person' },
    areaServed: 'Worldwide',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${siteUrl}/contact?service=${encodeURIComponent(service.contactService)}`,
      servicePhone: '+8801521783498',
      serviceSmsNumber: '+8801521783498',
    },
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [serviceSchema, faqSchema],
  }

  return (
    <>
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between bg-[#0a0f2a] px-5 py-5 text-slate-50 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">LEON<span className="text-teal-400">.</span>ISLAM</Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          <Link href="/amazon" className="transition hover:text-teal-300">Amazon</Link>
          <Link href="/ai-support" className="transition hover:text-teal-300">AI Support</Link>
          <Link href="/websites" className="transition hover:text-teal-300">Websites</Link>
          <Link href="/ecommerce" className="transition hover:text-teal-300">E-commerce</Link>
          <Link href="/digital-marketing" className="transition hover:text-teal-300">Marketing</Link>
          <Link href="/data-entry" className="transition hover:text-teal-300">Data Entry</Link>
          <Link href="/about" className="transition hover:text-teal-300">About</Link>
          <Link href="/contact" className="transition hover:text-teal-300">Contact</Link>
        </nav>
        <Link href="/free-audit" className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5">Free check</Link>
      <MobileMenu accent="#6366f1" accent2="#14b8a6" />
      </header>
      <main id="main-content" className="min-h-screen bg-[#0a0f2a] text-slate-50">
      <section className="relative overflow-hidden border-b border-white/10 bg-white/[0.03] py-20 sm:py-28">
        <div className="pointer-events-none absolute top-10 right-4 hidden w-[240px] xl:block"><PageMascot kind="puzzle" /></div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,.13),transparent_30rem),radial-gradient(circle_at_85%_75%,rgba(20,184,166,.10),transparent_28rem)]" />
        <div className="container relative mx-auto px-4">
          <Link href="/" className="text-sm font-medium text-indigo-300 hover:underline">Back to home</Link>
          <div className="mt-8 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-portfolio-primary/20 bg-white/[0.05] px-3 py-1 text-sm font-medium text-indigo-300">
              <Sparkles className="h-4 w-4" />{service.eyebrow}
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-8 text-slate-400 sm:text-xl">{service.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link href={`/contact?service=${encodeURIComponent(service.contactService)}`} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-portfolio-primary/20 hover:bg-indigo-600/90 sm:w-auto">Discuss this service <ArrowRight className="h-4 w-4" /></Link><BookingLink placement="service" bookingDetails={service.title} className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-50 shadow-sm transition hover:bg-white/10 sm:w-auto">Book a call about this <CalendarDays className="h-4 w-4" /></BookingLink></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-indigo-300">What I can help with</p>
            <div className="mt-6 grid gap-3">
              {service.services.map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                  <span className="text-sm leading-6 text-slate-50">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="h-fit rounded-3xl border border-portfolio-primary/20 bg-indigo-600/5 p-7">
            <p className="text-sm font-semibold uppercase tracking-[.16em] text-indigo-300">What you can expect</p>
            <div className="mt-6 space-y-4">
              {service.outcomes.map((outcome) => (
                <div key={outcome} className="flex items-center gap-3 text-sm font-medium">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.05] text-indigo-300 shadow-sm">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  {outcome}
                </div>
              ))}
            </div>
            <a href="mailto:info@leonislam.com?subject=Service%20Inquiry" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:underline">
              <Mail className="h-4 w-4" />Email Leon directly
            </a>
          </aside>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.02] py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-portfolio-primary/20 bg-white/[0.05] px-3 py-1 text-xs font-semibold uppercase tracking-[.16em] text-indigo-300">
              <HelpCircle className="h-3.5 w-3.5" />Frequently asked questions
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Helpful details before you begin</h2>
          </div>
          <div className="mt-10 space-y-3">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-sm">
                <summary className="cursor-pointer list-none pr-8 text-base font-semibold text-slate-50 marker:hidden">
                  {faq.question}<span className="float-right text-xl font-normal text-indigo-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-7 text-slate-400">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </main>
      <footer className="border-t border-white/10 bg-[#0a0f2a] text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm sm:flex-row sm:px-8">
          <p><span className="font-black text-slate-100">LEON<span className="text-teal-400">.</span>ISLAM</span> — Amazon, AI, websites, e-commerce &amp; marketing support.</p>
          <div className="flex gap-5 font-semibold">
            <Link href="/services" className="transition hover:text-teal-300">Services</Link>
            <Link href="/about" className="transition hover:text-teal-300">About</Link>
            <Link href="/contact" className="transition hover:text-teal-300">Contact</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
