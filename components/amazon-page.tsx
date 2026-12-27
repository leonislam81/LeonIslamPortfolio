'use client'

import { useEffect, useRef } from 'react'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  HelpCircle,
  Network,
  Package,
  PenLine,
  Search,
  Sparkles,
} from 'lucide-react'
import { BookingLink } from '@/components/booking-link'
import { PageMascot } from '@/components/page-mascot'

const services = [
  { icon: Package, title: 'Listing creation & updates', text: 'New listings and updates, directly in Seller Central.' },
  { icon: PenLine, title: 'Product data entry', text: 'Titles, bullets, descriptions, attributes, and images.' },
  { icon: Network, title: 'Variations', text: 'Parent/child setup and cleanup that actually makes sense.' },
  { icon: FileSpreadsheet, title: 'Catalog & flat files', text: 'Spreadsheets, flat-file preparation, and bulk uploads.' },
  { icon: ClipboardCheck, title: 'Listing health checks', text: 'Missing information and formatting errors, found fast.' },
  { icon: Search, title: 'Research support', text: 'Product and competitor research preparation.' },
]

const packages = [
  {
    name: 'Starter Batch',
    price: '$79',
    unit: '50 products',
    features: ['Listing creation / updates', 'Attributes, variations, images', 'Spreadsheet handover', '3–5 business days'],
    featured: false,
  },
  {
    name: 'Catalog Batch',
    price: '$129',
    unit: '100 products',
    features: ['Everything in Starter', 'Priority turnaround', 'Spreadsheet handover'],
    featured: true,
  },
  {
    name: 'Seller Central Support',
    price: '$349',
    unit: '/month · part-time, up to 20 hrs/week',
    features: ['Listing updates & catalog fixes', 'Flat-file uploads', 'Inventory & listing checks', 'Weekly report'],
    featured: false,
  },
  {
    name: 'Dedicated Amazon VA',
    price: '$599',
    unit: '/month · full-time',
    features: ['Product entry + catalog management', 'One seller or agency', 'White-label available'],
    featured: false,
  },
]

const faqs = [
  {
    question: 'How does the free 10-ASIN health check work?',
    answer:
      'Send 10 ASINs from your store. I review each listing for missing attributes, variation problems, and formatting issues, then send you a short report. There is no charge and no obligation.',
  },
  {
    question: 'What do you need from me to start a batch?',
    answer:
      'Your product information in a spreadsheet or source file — titles, descriptions, images, prices, and variations where available — plus access arranged in the way you prefer: Seller Central user permissions or flat files.',
  },
  {
    question: 'Do you guarantee Amazon listing approval or sales results?',
    answer:
      'No. Amazon controls listing approval and marketplace performance. The focus is on accurate, organized catalog information and careful task completion.',
  },
  {
    question: 'Can you work white-label for my agency?',
    answer:
      'Yes. The Dedicated Amazon VA package is available white-label for agencies that need reliable Seller Central support for their clients.',
  },
]

const healthBars = [
  { label: 'Attributes complete', value: 92 },
  { label: 'Variation structure', value: 78 },
  { label: 'Title & bullet formatting', value: 86 },
]

export function AmazonPage() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!rootRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (prefersReducedMotion) {
        gsap.set('[data-reveal]', { opacity: 1, y: 0 })
        gsap.set('[data-bar]', { width: (i, el) => `${(el as HTMLElement).dataset.bar}%` })
        document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          el.textContent = el.dataset.count ?? el.textContent
        })
        return
      }

      // Hero entrance timeline
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('[data-hero]', { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 })
        .fromTo(
          '[data-dashboard]',
          { y: 70, opacity: 0, rotateX: 10 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1.1 },
          '-=0.55',
        )

      // Floating dashboard loop
      gsap.to('[data-dashboard]', { y: -12, rotate: 0.6, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 })

      // Parallax gradient orbs
      gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((orb, i) => {
        gsap.to(orb, {
          y: i % 2 === 0 ? 180 : -140,
          x: i % 2 === 0 ? 60 : -50,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
        })
        gsap.to(orb, { scale: 1.15, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })

      // Health bars fill in
      gsap.fromTo(
        '[data-bar]',
        { width: '0%' },
        {
          width: (i, el) => `${(el as HTMLElement).dataset.bar}%`,
          duration: 1.5,
          ease: 'power3.out',
          stagger: 0.18,
          delay: 0.7,
        },
      )

      // Animated counters
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count ?? 0)
        const obj = { value: 0 }
        gsap.to(obj, {
          value: end,
          duration: 1.6,
          ease: 'power3.out',
          delay: 0.5,
          onUpdate: () => {
            el.textContent = String(Math.round(obj.value))
          },
        })
      })

      // Scroll-triggered staggered reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll('[data-reveal]'),
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: group, start: 'top 82%' },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal-solo]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 46, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="relative overflow-hidden bg-[#070b1a] text-slate-50">
      <style>{`
        @keyframes amazon-marquee { to { transform: translateX(-50%); } }
        @keyframes amazon-shine { to { background-position: 200% center; } }
        @keyframes amazon-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(45,212,191,.45);} 50% { box-shadow: 0 0 0 10px rgba(45,212,191,0);} }
        .amazon-grad { background: linear-gradient(90deg,#fb923c,#facc15,#f472b6,#fb923c); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: amazon-shine 4s linear infinite; }
        .amazon-marquee-track { animation: amazon-marquee 20s linear infinite; }
        .amazon-dot { animation: amazon-pulse 1.8s infinite; }
      `}</style>

      {/* Parallax orbs */}
      <div data-orb className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-orange-600/40 blur-[90px]" />
      <div data-orb className="pointer-events-none absolute -right-24 top-[560px] h-72 w-72 rounded-full bg-amber-500/35 blur-[90px]" />
      <div data-orb className="pointer-events-none absolute -left-20 bottom-40 h-64 w-64 rounded-full bg-pink-600/25 blur-[90px]" />

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight text-white">
          LEON<span className="text-orange-400">.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          <Link href="/amazon" className="font-bold text-orange-300 transition hover:text-orange-200">Amazon</Link>
          <Link href="/ai-support" className="transition hover:text-orange-300">AI Support</Link>
          <Link href="/websites" className="transition hover:text-orange-300">Websites</Link>
          <Link href="/ecommerce" className="transition hover:text-orange-300">E-commerce</Link>
          <Link href="/digital-marketing" className="transition hover:text-orange-300">Marketing</Link>
          <Link href="/data-entry" className="transition hover:text-orange-300">Data Entry</Link>
          <Link href="/about" className="transition hover:text-orange-300">About</Link>
        </nav>
        <Link
          href={`/contact?service=${encodeURIComponent('Free 10-ASIN Listing Health Check')}`}
          className="rounded-full bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-600/30 transition hover:-translate-y-0.5"
        >
          Free 10-ASIN check
        </Link>
      <MobileMenu accent="#ea580c" accent2="#f59e0b" />
      </header>

      {/* Hero */}
      <section className="relative">
        <div data-hero className="pointer-events-none absolute top-16 right-4 hidden w-[280px] xl:block">
          <PageMascot kind="box" />
        </div>
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 pt-16 sm:pt-24">
          <span
            data-hero
            className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-indigo-200"
          >
            <span className="amazon-dot h-2 w-2 rounded-full bg-teal-300" />
            Amazon Seller Central support
          </span>
          <h1 data-hero className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-[-.04em] sm:text-6xl lg:text-7xl">
            Your catalog, <span className="amazon-grad">clean.</span>
            <br />
            Your listings, <span className="amazon-grad">complete.</span>
          </h1>
          <p data-hero className="mt-6 max-w-2xl text-lg leading-8 text-slate-300/90 sm:text-xl">
            Amazon Seller Central product entry &amp; catalog management — accurate data, clean variations, zero
            spreadsheet chaos. Start with a free check of 10 ASINs, no commitment.
          </p>
          <div data-hero className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={`/contact?service=${encodeURIComponent('Free 10-ASIN Listing Health Check')}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 px-7 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/30 transition hover:-translate-y-0.5 hover:shadow-teal-500/30"
            >
              Get my free 10-ASIN health check <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="#pricing"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-300/30 bg-white/5 px-7 py-4 text-base font-semibold text-slate-50 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              See packages from $79
            </Link>
          </div>
          <div data-hero className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-300">
            {['Accurate data handling', 'Clear communication', 'Spreadsheet handover'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-300" /> {item}
              </span>
            ))}
          </div>

          {/* Floating listing-health dashboard */}
          <div
            data-dashboard
            className="mt-14 max-w-3xl rounded-[1.75rem] border border-indigo-300/25 bg-white/[.06] p-6 shadow-[0_35px_80px_rgba(0,0,0,.5)] backdrop-blur-xl sm:p-8"
            style={{ transformPerspective: 900 }}
          >
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[.14em] text-indigo-200">
              <span>Listing health — sample report</span>
              <span className="inline-flex items-center gap-2 text-teal-300">
                <span className="amazon-dot h-2 w-2 rounded-full bg-teal-300" /> Live preview
              </span>
            </div>
            <div className="mt-6 space-y-5">
              {healthBars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-2 flex justify-between text-sm font-semibold">
                    <span>{bar.label}</span>
                    <span className="text-teal-300">{bar.value}%</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div data-bar={bar.value} className="h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 to-teal-400" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Missing attributes flagged', 'Parent/child checked', 'Fix list included'].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/40 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Counters */}
          <div data-hero className="mt-12 grid max-w-3xl grid-cols-3 gap-4 text-center sm:text-left">
            <div>
              <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span data-count="50">0</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-slate-400">Products / starter batch</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                $<span data-count="79">0</span>
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-slate-400">Starting price</p>
            </div>
            <div>
              <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                <span data-count="10">0</span> ASINs
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[.12em] text-slate-400">Checked free</p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-indigo-300/20 py-4">
        <div className="amazon-marquee-track flex w-max whitespace-nowrap text-sm font-extrabold uppercase tracking-[.18em] text-indigo-200/70">
          {[0, 1].map((copy) => (
            <span key={copy} className="pr-2">
              Product entry ✦ Variations ✦ Flat files ✦ Catalog cleanup ✦ Listing checks ✦ Seller Central ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24" data-reveal-group>
          <h2 data-reveal className="max-w-3xl text-3xl font-extrabold tracking-[-.03em] sm:text-5xl">
            Everything your catalog needs. <span className="amazon-grad">Nothing it doesn&apos;t.</span>
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                data-reveal
                className="group rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-white/[.09] to-white/[.03] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/60 hover:shadow-[0_25px_50px_rgba(0,0,0,.45)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-teal-500/30 text-teal-200 transition group-hover:scale-110">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300/85">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free health check */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-4">
          <div
            data-reveal-solo
            className="relative overflow-hidden rounded-[2rem] border border-teal-300/40 bg-gradient-to-br from-indigo-600/40 via-indigo-500/20 to-teal-500/30 p-8 sm:p-12"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em]">
              <Sparkles className="h-3.5 w-3.5" /> Free — no obligation
            </span>
            <h2 className="mt-6 max-w-2xl text-3xl font-extrabold tracking-[-.03em] sm:text-4xl">
              Free 10-ASIN Listing Health Check
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-indigo-100">
              Send me 10 ASINs. I review missing attributes, variation issues, and formatting problems — then send a
              short, clear report of exactly what needs fixing, before you pay anything.
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent('Free 10-ASIN Listing Health Check')}`}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-base font-bold text-indigo-700 shadow-2xl transition hover:-translate-y-0.5"
            >
              Request the free check <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24" data-reveal-group>
          <h2 data-reveal className="text-3xl font-extrabold tracking-[-.03em] sm:text-5xl">
            Simple starter pricing. <span className="amazon-grad">No quote games.</span>
          </h2>
          <p data-reveal className="mt-4 max-w-2xl text-base leading-7 text-slate-300/85">
            Entry pricing for new clients. Need something different? Ask for a tailored quote.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                data-reveal
                className={
                  pkg.featured
                    ? 'relative rounded-3xl border-2 border-teal-300 bg-gradient-to-br from-indigo-600/35 to-teal-500/20 p-7 shadow-[0_25px_60px_rgba(13,148,136,.25)] backdrop-blur transition duration-300 hover:-translate-y-2'
                    : 'relative rounded-3xl border border-indigo-300/20 bg-gradient-to-br from-white/[.09] to-white/[.03] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/50'
                }
              >
                {pkg.featured && (
                  <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-600 to-teal-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.12em] text-white">
                    Best value
                  </span>
                )}
                <h3 className="text-base font-bold">{pkg.name}</h3>
                <p className="mt-4 text-4xl font-extrabold tracking-[-.04em]">{pkg.price}</p>
                <p className="mt-1 text-sm font-medium text-slate-300/85">{pkg.unit}</p>
                <ul className="mt-6 space-y-2.5 text-sm leading-6 text-slate-200/90">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?service=${encodeURIComponent(`Amazon ${pkg.name} (${pkg.price})`)}`}
                  className={
                    pkg.featured
                      ? 'mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-teal-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5'
                      : 'mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-300/30 bg-white/5 px-5 py-3 text-sm font-bold text-slate-50 transition hover:-translate-y-0.5 hover:bg-white/10'
                  }
                >
                  Start with {pkg.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-24" data-reveal-group>
          <h2 data-reveal className="text-3xl font-extrabold tracking-[-.03em] sm:text-4xl">
            How it works
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { step: '01 — Send', text: 'Your ASINs, spreadsheet, or supplier file — whatever you have.' },
              { step: '02 — Check', text: 'I flag missing data and issues before any work starts.' },
              { step: '03 — Done', text: 'Clean listings, plus a spreadsheet handover showing every change.' },
            ].map((item) => (
              <div
                key={item.step}
                data-reveal
                className="rounded-3xl border border-indigo-300/20 bg-white/[.05] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/50"
              >
                <p className="amazon-grad text-xl font-extrabold">{item.step}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300/85">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative border-t border-indigo-300/15">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-20 sm:py-24" data-reveal-group>
          <span
            data-reveal
            className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-indigo-200"
          >
            <HelpCircle className="h-3.5 w-3.5" /> Frequently asked questions
          </span>
          <h2 data-reveal className="mt-6 text-3xl font-extrabold tracking-[-.03em] sm:text-4xl">
            Questions, answered
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                data-reveal
                className="group rounded-2xl border border-indigo-300/20 bg-white/[.05] p-6 backdrop-blur"
              >
                <summary className="cursor-pointer list-none pr-8 text-base font-bold marker:hidden">
                  {faq.question}
                  <span className="float-right text-xl font-normal text-teal-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 border-t border-indigo-300/15 pt-4 text-sm leading-7 text-slate-300/85">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-24 pt-4 text-center" data-reveal-group>
          <h2 data-reveal className="mx-auto max-w-3xl text-4xl font-extrabold tracking-[-.035em] sm:text-5xl">
            Ready to clean up <span className="amazon-grad">your catalog?</span>
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300/85">
            Start free with 10 ASINs — see exactly what needs fixing before you pay a cent.
          </p>
          <div data-reveal className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={`/contact?service=${encodeURIComponent('Free 10-ASIN Listing Health Check')}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-600 px-7 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/30 transition hover:-translate-y-0.5"
            >
              Get my free health check <ArrowRight className="h-5 w-5" />
            </Link>
            <BookingLink
              placement="service"
              bookingDetails="Amazon Seller Central support"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-300/30 bg-white/5 px-7 py-4 text-base font-semibold text-slate-50 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <CalendarDays className="h-5 w-5" /> Book a call
            </BookingLink>
          </div>
        </div>
      </section>
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-8 pb-28 text-sm xl:pb-8 text-slate-400 sm:flex-row sm:px-8">
          <p>
            <span className="font-black text-slate-100">
              LEON<span className="text-orange-400">.</span>ISLAM
            </span>{' '}
            — Amazon, AI, websites, e-commerce &amp; marketing support.
          </p>
          <div className="flex flex-wrap justify-center gap-5 font-semibold">
            <Link href="/ai-support" className="transition hover:text-orange-300">AI Support</Link>
            <Link href="/websites" className="transition hover:text-orange-300">Websites</Link>
            <Link href="/ecommerce" className="transition hover:text-orange-300">E-commerce</Link>
            <Link href="/digital-marketing" className="transition hover:text-orange-300">Marketing</Link>
            <Link href="/data-entry" className="transition hover:text-orange-300">Data Entry</Link>
            <Link href="/about" className="transition hover:text-orange-300">About</Link>
            <Link href="/contact" className="transition hover:text-orange-300">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
