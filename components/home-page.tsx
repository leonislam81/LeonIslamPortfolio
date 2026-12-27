'use client'

import { useEffect, useRef, useState } from 'react'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarDays,
  CheckCircle2,
  Database,
  Globe,
  Megaphone,
  Package,
  ShoppingCart,
  Sparkles,
} from 'lucide-react'
import { BookingLink } from '@/components/booking-link'

const rotating = [
  'Amazon catalogs',
  'AI chatbots',
  'modern websites',
  'e-commerce stores',
  'paid ads & SEO',
  'accurate data work',
]

const services = [
  {
    icon: Package,
    title: 'Amazon Seller Central',
    text: 'Product entry, listings, variations, flat files, catalog cleanup, and VA support — done directly in Seller Central.',
    free: 'Free 10-ASIN check',
    href: '/amazon',
    tag: 'Start here',
  },
  {
    icon: Bot,
    title: 'AI Support & Automation',
    text: 'AI chatbots for your site, workflow automation, AI content help, and tools setup with training.',
    free: 'Free AI opportunity check',
    href: '/ai-support',
  },
  {
    icon: Globe,
    title: 'Modern Websites with AI',
    text: 'Fast, modern websites and landing pages with AI features built in — designed to convert, not just look good.',
    free: 'Free website audit',
    href: '/websites',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Stores',
    text: 'Full functional Shopify, WooCommerce, and Wix stores — from build and catalog to checkout that works.',
    free: 'Free store health check',
    href: '/ecommerce',
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    text: 'Paid ads on Meta and Google, SEO, social media, and email marketing — tracked and reported clearly.',
    free: 'Free marketing audit',
    href: '/digital-marketing',
  },
  {
    icon: Database,
    title: 'Data Entry & Admin',
    text: 'Spreadsheets, research, list building, CRM updates, and recurring admin support you can rely on.',
    free: 'Free sample task',
    href: '/data-entry',
  },
]

const steps = [
  { title: 'Free check', text: 'Tell me your goal. I audit first — free, no obligation, no pressure.' },
  { title: 'Clear plan', text: 'Scope, timeline, and quote in writing. No surprises later.' },
  { title: 'Done & reported', text: 'Work delivered with clear updates and a clean handover you can check.' },
]

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const [word, setWord] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setWord((w) => (w + 1) % rotating.length), 2200)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-reveal], [data-hero]', { opacity: 1, y: 0, rotateX: 0 })
        gsap.set('[data-bar]', { width: (_i, el) => `${(el as HTMLElement).dataset.bar}%` })
        return
      }

      // Hero entrance — staggered 3D flip-in
      gsap.fromTo(
        '[data-hero]',
        { opacity: 0, y: 60, rotateX: -55, transformPerspective: 900, transformOrigin: '50% 100%' },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.14, ease: 'back.out(1.6)', delay: 0.15 },
      )

      // Floating dashboard + depth layers
      gsap.to('[data-dashboard]', {
        y: -14,
        rotate: 0.7,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.6,
      })
      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 16 : -16,
          x: i % 2 ? -8 : 8,
          rotate: i % 2 ? -3 : 3,
          duration: 2.8 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })

      // Parallax orbs on scroll
      gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 ? 45 : -45,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
        gsap.to(orb, { scale: 1.18, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })

      // Health bars
      gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((bar) => {
        gsap.fromTo(
          bar,
          { width: '0%' },
          { width: `${bar.dataset.bar}%`, duration: 1.6, ease: 'power3.out', delay: 0.9 },
        )
      })

      // Counters
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count || 0)
        const obj = { value: 0 }
        gsap.to(obj, {
          value: target,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.value))
          },
        })
      })

      // Scroll reveals — rise + slight 3D tilt
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll('[data-reveal]'),
          { opacity: 0, y: 56, rotateX: -18, transformPerspective: 800 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 82%' },
          },
        )
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal-solo]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 56, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          },
        )
      })

      // Big headline words drift on scroll
      gsap.to('[data-drift]', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '[data-drift]', start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
    }, rootRef)

    // 3D mouse tilt on the dashboard (desktop pointers only)
    const tiltEl = tiltRef.current
    let onMove: ((e: MouseEvent) => void) | null = null
    let onLeave: (() => void) | null = null
    if (tiltEl && !reduced && window.matchMedia('(pointer: fine)').matches) {
      onMove = (e: MouseEvent) => {
        const rect = tiltEl.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        gsap.to(tiltEl, {
          rotateY: px * 16,
          rotateX: py * -14,
          transformPerspective: 900,
          duration: 0.6,
          ease: 'power2.out',
        })
        gsap.to('[data-depth]', {
          x: px * 22,
          y: py * 18,
          duration: 0.7,
          ease: 'power2.out',
        })
      }
      onLeave = () => {
        gsap.to(tiltEl, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })
        gsap.to('[data-depth]', { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })
      }
      tiltEl.addEventListener('mousemove', onMove)
      tiltEl.addEventListener('mouseleave', onLeave)
    }

    return () => {
      ctx.revert()
      if (tiltEl && onMove) tiltEl.removeEventListener('mousemove', onMove)
      if (tiltEl && onLeave) tiltEl.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={rootRef} className="relative overflow-hidden bg-[#070b1a] text-slate-50">
      <style>{`
        @keyframes home-marquee { to { transform: translateX(-50%); } }
        @keyframes home-spin { to { transform: rotate(360deg); } }
        @keyframes home-twinkle { 0%,100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes home-gradient { to { background-position: 220% center; } }
        .home-grad { background-size: 220% auto; animation: home-gradient 4s linear infinite; }
        .home-outline { color: transparent; -webkit-text-stroke: 2px #c7d2fe; }
        @media (prefers-reduced-motion: reduce) {
          .home-marquee-track, .home-spin-slow, .home-star, .home-grad { animation: none !important; }
        }
      `}</style>

      {/* Background: orbs, rings, stars */}
      <div data-orb className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-indigo-600/30 blur-[130px]" />
      <div data-orb className="pointer-events-none absolute top-[620px] -right-48 h-[520px] w-[520px] rounded-full bg-teal-500/25 blur-[140px]" />
      <div data-orb className="pointer-events-none absolute top-[1700px] -left-48 h-[460px] w-[460px] rounded-full bg-violet-600/25 blur-[140px]" />
      <div className="home-spin-slow pointer-events-none absolute -top-28 right-[-90px] h-[340px] w-[340px] rounded-full border border-indigo-400/25" style={{ animation: 'home-spin 30s linear infinite' }} />
      <div className="home-spin-slow pointer-events-none absolute top-[760px] left-[-120px] h-[240px] w-[240px] rounded-full border border-teal-400/20" style={{ animation: 'home-spin 38s linear infinite reverse' }} />
      {[
        [8, 120], [18, 340], [86, 180], [92, 460], [12, 820], [88, 980], [24, 1300], [78, 1500], [10, 1900], [90, 2100],
      ].map(([left, top], i) => (
        <span
          key={i}
          className="home-star pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-200"
          style={{ left: `${left}%`, top, animation: `home-twinkle ${2.4 + (i % 4) * 0.5}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}

      {/* Nav */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          LEON<span className="text-teal-400">.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 xl:flex">
          <Link href="/amazon" className="font-bold text-teal-300 transition hover:text-teal-200">Amazon</Link>
          <Link href="/ai-support" className="transition hover:text-white">AI Support</Link>
          <Link href="/websites" className="transition hover:text-white">Websites</Link>
          <Link href="/ecommerce" className="transition hover:text-white">E-commerce</Link>
          <Link href="/digital-marketing" className="transition hover:text-white">Marketing</Link>
          <Link href="/about" className="transition hover:text-white">About</Link>
          <Link href="/contact" className="transition hover:text-white">Contact</Link>
        </nav>
        <Link
          href="/free-audit"
          className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5"
        >
          Free check
        </Link>
      <MobileMenu accent="#6366f1" accent2="#14b8a6" />
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16">
        <div
          data-hero
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-indigo-200 backdrop-blur"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
          AMAZON · AI · WEBSITES · MARKETING
        </div>

        <h1 className="mt-7 text-[44px] leading-[0.98] font-black tracking-tight sm:text-7xl">
          <span data-hero className="block">
            Your catalog{' '}
            <span className="home-grad bg-gradient-to-r from-indigo-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">clean.</span>
          </span>
          <span data-hero className="block">
            Your website <span className="home-outline">smart.</span>
          </span>
          <span data-hero className="block">
            Your marketing{' '}
            <span className="home-grad bg-gradient-to-r from-teal-300 via-indigo-400 to-teal-300 bg-clip-text text-transparent">working.</span>
          </span>
        </h1>

        <p data-hero className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          I&apos;m Leon Islam — one partner for your whole online business: Amazon Seller Central,
          AI support, modern websites, e-commerce stores, digital marketing, and accurate data work.
          No agency overhead, no hand-offs.
        </p>

        <p data-hero className="mt-5 text-base font-bold text-indigo-200">
          I help you with{' '}
          <span key={word} className="inline-block min-w-[170px] text-teal-300">
            {rotating[word]}
          </span>
        </p>

        <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/free-audit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:-translate-y-1 hover:scale-[1.03]"
          >
            Start with a free check <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-300/30 bg-white/5 px-8 py-4 text-base font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
          >
            See services <ArrowDown className="h-5 w-5" />
          </Link>
        </div>

        {/* 3D dashboard */}
        <div data-hero className="relative mt-14 [perspective:1200px]">
          <div
            data-float
            className="absolute -top-6 right-2 z-20 hidden rounded-2xl border border-teal-300/30 bg-teal-400/15 px-4 py-2 text-sm font-bold text-teal-200 backdrop-blur sm:block"
          >
            ✓ Free 10-ASIN check
          </div>
          <div
            data-float
            className="absolute -bottom-6 left-2 z-20 hidden rounded-2xl border border-indigo-300/30 bg-indigo-500/15 px-4 py-2 text-sm font-bold text-indigo-200 backdrop-blur sm:block"
          >
            ✦ AI chatbot ready
          </div>
          <div ref={tiltRef} className="will-change-transform">
            <div
              data-dashboard
              className="rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8"
            >
              <div className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-slate-400">
                <span>YOUR ONLINE BUSINESS — AT A GLANCE</span>
                <span className="flex items-center gap-1.5 text-teal-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" /> LIVE
                </span>
              </div>
              <div data-depth className="mt-6 grid gap-6 sm:grid-cols-3">
                {[
                  { label: 'Amazon listing health', value: 92 },
                  { label: 'Website speed & AI readiness', value: 88 },
                  { label: 'Marketing performance', value: 81 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between">
                      <p className="text-sm font-semibold text-slate-200">{item.label}</p>
                      <p className="text-2xl font-black text-teal-300">
                        <span data-count={item.value}>0</span>%
                      </p>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        data-bar={item.value}
                        className="h-full w-0 rounded-full bg-gradient-to-r from-indigo-500 to-teal-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Catalog clean', 'AI chatbot ready', 'Ads + SEO tracked', 'Data accurate'].map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" /> {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Counters */}
        <div data-reveal-group className="mt-14 grid grid-cols-3 gap-4">
          {[
            { value: 6, suffix: '', label: 'service areas, one partner' },
            { value: 10, suffix: ' ASIN', label: 'free Amazon health check' },
            { value: 6, suffix: ' days', label: 'a week, fast clear replies' },
          ].map((stat) => (
            <div
              key={stat.label}
              data-reveal
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur transition hover:-translate-y-1.5 hover:border-teal-300/40"
            >
              <p className="text-3xl font-black sm:text-4xl">
                <span data-count={stat.value}>0</span>
                <span className="text-teal-300">{stat.suffix}</span>
              </p>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-600 py-3.5 shadow-2xl shadow-indigo-900/50">
        <div
          className="home-marquee-track inline-block whitespace-nowrap text-sm font-black tracking-widest text-white"
          style={{ animation: 'home-marquee 22s linear infinite' }}
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              AMAZON ✦ AI SUPPORT ✦ MODERN WEBSITES ✦ E-COMMERCE ✦ PAID ADS ✦ SEO ✦ DATA ENTRY ✦&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div data-reveal-solo>
          <p className="text-xs font-bold tracking-[0.25em] text-teal-300">WHAT I DO</p>
          <h2 data-drift className="mt-3 text-4xl font-black tracking-tight whitespace-nowrap sm:text-6xl">
            Six ways I can{' '}
            <span className="home-grad bg-gradient-to-r from-indigo-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              help you grow
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-slate-300">
            Every service starts free — audit first, quote after. No prices until you see the value
            (Amazon packages are published on the Amazon page).
          </p>
        </div>

        <div data-reveal-group className="mt-12">
          {services.map((service, i) => (
            <Link
              key={service.title}
              href={service.href}
              data-reveal
              className="group flex items-start gap-5 border-t border-white/10 px-2 py-7 transition-all duration-300 last:border-b hover:bg-indigo-500/[0.07] hover:px-5 sm:items-center"
            >
              <span className="text-sm font-black text-teal-300">0{i + 1}</span>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600/40 to-teal-500/30 text-teal-200 transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg] sm:flex">
                <service.icon className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2 text-xl font-black tracking-tight sm:text-2xl">
                  {service.title}
                  {service.tag && (
                    <span className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-2.5 py-0.5 text-[10px] font-black tracking-widest text-white uppercase">
                      {service.tag}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-400">{service.text}</span>
              </span>
              <span className="hidden shrink-0 items-center gap-1 text-sm font-bold whitespace-nowrap text-teal-300 md:inline-flex">
                {service.free}
                <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Amazon spotlight + Leon */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div data-reveal-group className="grid gap-5 lg:grid-cols-2">
          <div
            data-reveal
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-600 via-indigo-700 to-teal-700 p-8 shadow-2xl shadow-indigo-900/60 sm:p-10"
          >
            <Sparkles className="absolute -top-4 -right-4 h-28 w-28 text-white/10" />
            <p className="text-xs font-bold tracking-[0.25em] text-teal-200">AMAZON SELLERS — START FREE</p>
            <h3 className="mt-3 text-3xl font-black tracking-tight">Free 10-ASIN Listing Health Check</h3>
            <p className="mt-3 leading-relaxed text-indigo-100">
              Send 10 ASINs and get a clear report of missing attributes, variation issues, and
              formatting problems. Packages from $79 if you want it fixed.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/contact?service=${encodeURIComponent('Free 10-ASIN Listing Health Check')}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold whitespace-nowrap text-indigo-700 transition hover:-translate-y-0.5 hover:scale-[1.03]"
              >
                Claim the free check <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/amazon"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold whitespace-nowrap text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                See Amazon packages
              </Link>
            </div>
          </div>

          <div
            data-reveal
            className="rounded-[28px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-teal-400 text-2xl font-black text-white shadow-lg shadow-indigo-600/40">
              LI
            </div>
            <h3 className="mt-5 text-3xl font-black tracking-tight">Hi, I&apos;m Leon.</h3>
            <p className="mt-3 leading-relaxed text-slate-300">
              You work directly with me — accurate work, clear updates, and fast replies
              Monday to Saturday, 9 AM–8 PM Bangladesh time, working with clients worldwide.
              One point of contact from Amazon to AI to marketing.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-bold text-teal-300 transition hover:gap-3"
            >
              More about me <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <h2 data-reveal-solo className="text-4xl font-black tracking-tight sm:text-5xl">
          How it <span className="text-teal-300">works</span>
        </h2>
        <div data-reveal-group className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.title}
              data-reveal
              className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/40 hover:shadow-2xl hover:shadow-teal-500/10"
            >
              <p className="home-outline text-5xl font-black">{i + 1}</p>
              <h3 className="mt-4 text-xl font-black">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24 text-center sm:px-8">
        <div data-reveal-solo>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Ready to grow{' '}
            <span className="home-grad bg-gradient-to-r from-indigo-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              online?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Start with a free check. See exactly what needs fixing before you pay a cent.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/free-audit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:-translate-y-1 hover:scale-[1.03]"
            >
              Get my free check <ArrowRight className="h-5 w-5" />
            </Link>
            <BookingLink
              placement="service"
              bookingDetails="Free consultation"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-300/30 bg-white/5 px-8 py-4 text-base font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
            >
              <CalendarDays className="h-5 w-5" /> Book a free call
            </BookingLink>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-8 pb-28 text-sm xl:pb-8 text-slate-400 sm:flex-row sm:px-8">
          <p>
            <span className="font-black text-slate-100">
              LEON<span className="text-teal-400">.</span>ISLAM
            </span>{' '}
            — Amazon, AI, websites, e-commerce &amp; marketing support.
          </p>
          <div className="flex gap-5 font-semibold">
            <Link href="/amazon" className="transition hover:text-teal-300">Amazon</Link>
            <Link href="/services" className="transition hover:text-teal-300">Services</Link>
            <Link href="/about" className="transition hover:text-teal-300">About</Link>
            <Link href="/contact" className="transition hover:text-teal-300">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
