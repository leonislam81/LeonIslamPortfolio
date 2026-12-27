'use client'

import { useEffect, useRef } from 'react'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  BarChart3,
  Bot,
  CalendarDays,
  CheckCircle2,
  Database,
  Globe,
  Mail,
  Megaphone,
  MessageSquare,
  Package,
  PenLine,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Target,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react'
import { BookingLink } from '@/components/booking-link'
import { PageMascot, type MascotKind } from '@/components/page-mascot'

const icons = {
  bot: Bot,
  workflow: Workflow,
  pen: PenLine,
  settings: Settings,
  message: MessageSquare,
  zap: Zap,
  globe: Globe,
  wrench: Wrench,
  search: Search,
  cart: ShoppingCart,
  package: Package,
  megaphone: Megaphone,
  target: Target,
  chart: BarChart3,
  mail: Mail,
  database: Database,
  sparkles: Sparkles,
} as const

export type LandingIcon = keyof typeof icons

export interface LandingProps {
  kicker: string
  titleTop: string
  titleAccent: string
  sub: string
  freeOffer: string
  serviceName: string
  panelTitle: string
  bars: { label: string; value: number }[]
  chips: string[]
  featuresTitle: string
  features: { icon: LandingIcon; title: string; text: string }[]
  deliverables: string[]
  faqs: { q: string; a: string }[]
  theme?: LandingTheme
}

export type LandingTheme = 'ai' | 'websites' | 'ecommerce' | 'marketing' | 'data' | 'services' | 'about'

const themes: Record<LandingTheme, { bg: string; a1: string; a2: string; soft: string; mascot: MascotKind; pattern: string }> = {
  ai: { bg: '#120826', a1: '#7c3aed', a2: '#06b6d4', soft: '#c4b5fd', mascot: 'robot', pattern: 'radial-gradient(circle at 1px 1px, rgba(167,139,250,.35) 1.5px, transparent 0)' },
  websites: { bg: '#04182e', a1: '#0284c7', a2: '#38bdf8', soft: '#7dd3fc', mascot: 'browser', pattern: 'linear-gradient(rgba(56,189,248,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,.14) 1px, transparent 1px)' },
  ecommerce: { bg: '#1c0a1e', a1: '#db2777', a2: '#10b981', soft: '#f9a8d4', mascot: 'bag', pattern: 'radial-gradient(circle at 1px 1px, rgba(244,114,182,.32) 1.5px, transparent 0)' },
  marketing: { bg: '#200a12', a1: '#e11d48', a2: '#f59e0b', soft: '#fda4af', mascot: 'megaphone', pattern: 'radial-gradient(circle at 1px 1px, rgba(251,191,36,.35) 1.5px, transparent 0)' },
  data: { bg: '#04180f', a1: '#059669', a2: '#84cc16', soft: '#6ee7b7', mascot: 'sheet', pattern: 'linear-gradient(rgba(52,211,153,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,.16) 1px, transparent 1px)' },
  services: { bg: '#0a0f2a', a1: '#6366f1', a2: '#ec4899', soft: '#a5b4fc', mascot: 'puzzle', pattern: 'radial-gradient(circle at 1px 1px, rgba(165,180,252,.3) 1.5px, transparent 0)' },
  about: { bg: '#140f2e', a1: '#4f46e5', a2: '#f59e0b', soft: '#c7d2fe', mascot: 'leon', pattern: 'radial-gradient(circle at 1px 1px, rgba(199,210,254,.28) 1.5px, transparent 0)' },
}

const nav = [
  { label: 'Amazon', href: '/amazon' },
  { label: 'AI Support', href: '/ai-support' },
  { label: 'Websites', href: '/websites' },
  { label: 'E-commerce', href: '/ecommerce' },
  { label: 'Marketing', href: '/digital-marketing' },
  { label: 'Data Entry', href: '/data-entry' },
  { label: 'About', href: '/about' },
]

export function ServiceLanding(props: LandingProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const contactHref = `/contact?service=${encodeURIComponent(props.serviceName)}`
  const theme = themes[props.theme ?? 'services']
  const grad = { backgroundImage: `linear-gradient(90deg, ${theme.a1}, ${theme.a2})` }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-reveal], [data-hero]', { opacity: 1, y: 0, rotateX: 0 })
        gsap.set('[data-bar]', { width: (_i, el) => `${(el as HTMLElement).dataset.bar}%` })
        return
      }
      gsap.fromTo(
        '[data-hero]',
        { opacity: 0, y: 60, rotateX: -55, transformPerspective: 900, transformOrigin: '50% 100%' },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.14, ease: 'back.out(1.6)', delay: 0.15 },
      )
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
          rotate: i % 2 ? -3 : 3,
          duration: 2.8 + i * 0.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((orb, i) => {
        gsap.to(orb, {
          yPercent: i % 2 ? 45 : -45,
          ease: 'none',
          scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
        gsap.to(orb, { scale: 1.18, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })
      gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((bar) => {
        gsap.fromTo(bar, { width: '0%' }, { width: `${bar.dataset.bar}%`, duration: 1.6, ease: 'power3.out', delay: 0.9 })
      })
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
          { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } },
        )
      })
    }, rootRef)

    const tiltEl = tiltRef.current
    let onMove: ((e: MouseEvent) => void) | null = null
    let onLeave: (() => void) | null = null
    if (tiltEl && !reduced && window.matchMedia('(pointer: fine)').matches) {
      onMove = (e: MouseEvent) => {
        const rect = tiltEl.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        gsap.to(tiltEl, { rotateY: px * 16, rotateX: py * -14, transformPerspective: 900, duration: 0.6, ease: 'power2.out' })
        gsap.to('[data-depth]', { x: px * 22, y: py * 18, duration: 0.7, ease: 'power2.out' })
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
    <div ref={rootRef} className="relative overflow-hidden text-slate-50" style={{ backgroundColor: theme.bg }}>
      <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: theme.pattern, backgroundSize: '34px 34px' }} />
      <style>{`
        @keyframes sl-marquee { to { transform: translateX(-50%); } }
        @keyframes sl-spin { to { transform: rotate(360deg); } }
        @keyframes sl-twinkle { 0%,100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes sl-gradient { to { background-position: 220% center; } }
        .sl-grad { background-size: 220% auto; animation: sl-gradient 4s linear infinite; }
        .sl-outline { color: transparent; -webkit-text-stroke: 2px #c7d2fe; }
        @media (prefers-reduced-motion: reduce) { .sl-anim { animation: none !important; } }
      `}</style>

      <div data-orb className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full blur-[130px]" style={{ backgroundColor: theme.a1, opacity: 0.32 }} />
      <div data-orb className="pointer-events-none absolute top-[620px] -right-48 h-[520px] w-[520px] rounded-full blur-[140px]" style={{ backgroundColor: theme.a2, opacity: 0.26 }} />
      <div data-orb className="pointer-events-none absolute top-[1700px] -left-48 h-[460px] w-[460px] rounded-full blur-[140px]" style={{ backgroundColor: theme.a1, opacity: 0.26 }} />
      <div className="sl-anim pointer-events-none absolute -top-28 right-[-90px] h-[340px] w-[340px] rounded-full border border-indigo-400/25" style={{ animation: 'sl-spin 30s linear infinite' }} />
      {[[8, 120], [86, 180], [92, 520], [12, 900], [88, 1100], [16, 1600], [84, 1900]].map(([left, top], i) => (
        <span
          key={i}
          className="sl-anim pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-200"
          style={{ left: `${left}%`, top, animation: `sl-twinkle ${2.4 + (i % 4) * 0.5}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          LEON<span className="text-teal-400">.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-teal-300">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={contactHref}
          className="rounded-full  px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition hover:-translate-y-0.5" style={grad}
        >
          {props.freeOffer}
        </Link>
      <MobileMenu />
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
        <div>
        <div
          data-hero
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-indigo-200 backdrop-blur"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" />
          {props.kicker}
        </div>
        <h1 className="mt-7 text-4xl leading-[1.02] font-black tracking-tight sm:text-6xl">
          <span data-hero className="block">{props.titleTop}</span>
          <span data-hero className="block">
            <span className="sl-grad bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${theme.soft}, ${theme.a2}, ${theme.soft})` }}>
              {props.titleAccent}
            </span>
          </span>
        </h1>
        <p data-hero className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{props.sub}</p>
        <div data-hero className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={contactHref}
            className="inline-flex items-center justify-center gap-2 rounded-full  px-8 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:-translate-y-1 hover:scale-[1.03]" style={grad}
          >
            {props.freeOffer} <ArrowRight className="h-5 w-5" />
          </Link>
          <BookingLink
            placement="service"
            bookingDetails={props.serviceName}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-indigo-300/30 bg-white/5 px-8 py-4 text-base font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
          >
            <CalendarDays className="h-5 w-5" /> Book a free call
          </BookingLink>
        </div>
        </div>
        <div data-hero className="relative">
          <div className="absolute inset-8 rounded-full blur-[70px]" style={{ backgroundColor: theme.a1, opacity: 0.35 }} />
          <PageMascot kind={theme.mascot} />
        </div>
        </div>

        <div data-hero className="relative mt-14 [perspective:1200px]">
          <div
            data-float
            className="absolute -top-6 right-2 z-20 hidden rounded-2xl border border-teal-300/30 bg-teal-400/15 px-4 py-2 text-sm font-bold text-teal-200 backdrop-blur sm:block"
          >
            ✓ {props.freeOffer}
          </div>
          <div ref={tiltRef} className="will-change-transform">
            <div data-dashboard className="rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-slate-400">
                <span>{props.panelTitle}</span>
                <span className="flex items-center gap-1.5 text-teal-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-teal-400" /> LIVE
                </span>
              </div>
              <div data-depth className="mt-6 grid gap-6 sm:grid-cols-3">
                {props.bars.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-slate-200">{item.label}</p>
                      <p className="text-2xl font-black text-teal-300">
                        <span data-count={item.value}>0</span>%
                      </p>
                    </div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div data-bar={item.value} className="h-full w-0 rounded-full" style={grad} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {props.chips.map((chip) => (
                  <span key={chip} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200">
                    <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" /> {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden py-3.5 shadow-2xl" style={grad}>
        <div className="sl-anim inline-block whitespace-nowrap text-sm font-black tracking-widest text-white" style={{ animation: 'sl-marquee 22s linear infinite' }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>AMAZON ✦ AI SUPPORT ✦ MODERN WEBSITES ✦ E-COMMERCE ✦ PAID ADS ✦ SEO ✦ DATA ENTRY ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <section className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h2 data-reveal-solo className="text-4xl font-black tracking-tight sm:text-5xl">
          {props.featuresTitle}
        </h2>
        <div data-reveal-group className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.features.map((feature) => {
            const Icon = icons[feature.icon]
            return (
              <div
                key={feature.title}
                data-reveal
                className="group rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/40 hover:shadow-2xl hover:shadow-teal-500/10"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600/40 to-teal-500/30 text-teal-200 transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-black tracking-tight">{feature.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{feature.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div data-reveal-group className="grid gap-5 lg:grid-cols-2">
          <div data-reveal className="relative overflow-hidden rounded-[28px] p-8 shadow-2xl sm:p-10" style={{ backgroundImage: `linear-gradient(135deg, ${theme.a1}, ${theme.a2})` }}>
            <Sparkles className="absolute -top-4 -right-4 h-28 w-28 text-white/10" />
            <p className="text-xs font-bold tracking-[0.25em] text-teal-200">START FREE</p>
            <h3 className="mt-3 text-3xl font-black tracking-tight">{props.freeOffer}</h3>
            <p className="mt-3 leading-relaxed text-indigo-100">
              No prices up front and no obligation — start with the free check, see exactly what
              needs doing, then get a clear quote before any paid work begins.
            </p>
            <Link
              href={contactHref}
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold whitespace-nowrap text-indigo-700 transition hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              Claim it free <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <div data-reveal className="rounded-[28px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10">
            <h3 className="text-2xl font-black tracking-tight">What you get</h3>
            <ul className="mt-5 space-y-3">
              {props.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <h2 data-reveal-solo className="text-4xl font-black tracking-tight sm:text-5xl">
          How it <span className="text-teal-300">works</span>
        </h2>
        <div data-reveal-group className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { title: 'Free check', text: 'Tell me your goal. I audit first — free, no obligation.' },
            { title: 'Clear plan', text: 'Scope, timeline, and quote in writing. No surprises.' },
            { title: 'Done & reported', text: 'Delivered with clear updates and a clean handover.' },
          ].map((step, i) => (
            <div key={step.title} data-reveal className="rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-teal-300/40">
              <p className="sl-outline text-5xl font-black">{i + 1}</p>
              <h3 className="mt-4 text-xl font-black">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-20 sm:px-8">
        <h2 data-reveal-solo className="text-center text-4xl font-black tracking-tight">
          Questions, <span className="text-teal-300">answered</span>
        </h2>
        <div data-reveal-group className="mt-10 space-y-4">
          {props.faqs.map((faq) => (
            <div key={faq.q} data-reveal className="rounded-[22px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
              <h3 className="font-black">{faq.q}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-24 text-center sm:px-8">
        <div data-reveal-solo>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Ready to{' '}
            <span className="sl-grad bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${theme.soft}, ${theme.a2}, ${theme.soft})` }}>start free?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            {props.freeOffer} — see exactly what needs fixing before you pay a cent.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center gap-2 rounded-full  px-8 py-4 text-base font-bold text-white shadow-2xl shadow-indigo-600/40 transition hover:-translate-y-1 hover:scale-[1.03]" style={grad}
            >
              {props.freeOffer} <ArrowRight className="h-5 w-5" />
            </Link>
            <BookingLink
              placement="service"
              bookingDetails={props.serviceName}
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
          <div className="flex flex-wrap justify-center gap-5 font-semibold">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-teal-300">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="transition hover:text-teal-300">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
