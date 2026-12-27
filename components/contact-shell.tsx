'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ArrowRight, CalendarDays, Clock3, Mail, MessageSquare } from 'lucide-react'
import { PageMascot } from '@/components/page-mascot'
import { BookingLink } from '@/components/booking-link'

const nav = [
  { label: 'Amazon', href: '/amazon' },
  { label: 'AI Support', href: '/ai-support' },
  { label: 'Websites', href: '/websites' },
  { label: 'E-commerce', href: '/ecommerce' },
  { label: 'Marketing', href: '/digital-marketing' },
  { label: 'Data Entry', href: '/data-entry' },
  { label: 'About', href: '/about' },
]

export function ContactShell({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('[data-hero]', { opacity: 1, y: 0, rotateX: 0 })
        return
      }
      gsap.fromTo(
        '[data-hero]',
        { opacity: 0, y: 60, rotateX: -55, transformPerspective: 900, transformOrigin: '50% 100%' },
        { opacity: 1, y: 0, rotateX: 0, duration: 1.1, stagger: 0.14, ease: 'back.out(1.6)', delay: 0.15 },
      )
      gsap.utils.toArray<HTMLElement>('[data-orb]').forEach((orb, i) => {
        gsap.to(orb, { scale: 1.18, y: i % 2 ? 40 : -40, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      })
      gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? -3 : 3, duration: 2.8 + i * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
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
        gsap.to(tiltEl, { rotateY: px * 7, rotateX: py * -6, transformPerspective: 1400, duration: 0.7, ease: 'power2.out' })
      }
      onLeave = () => {
        gsap.to(tiltEl, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.5)' })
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
    <div ref={rootRef} className="dark relative overflow-hidden bg-[#04121f] text-slate-50">
      <style>{`
        @keyframes contact-marquee { to { transform: translateX(-50%); } }
        @keyframes contact-spin { to { transform: rotate(360deg); } }
        @keyframes contact-twinkle { 0%,100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes contact-gradient { to { background-position: 220% center; } }
        .contact-grad { background-size: 220% auto; animation: contact-gradient 4s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .contact-anim { animation: none !important; } }
      `}</style>
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(56,189,248,.32) 1.5px, transparent 0)',
          backgroundSize: '34px 34px',
        }}
      />
      <div data-orb className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-sky-600/30 blur-[130px]" />
      <div data-orb className="pointer-events-none absolute top-[560px] -right-48 h-[520px] w-[520px] rounded-full bg-amber-500/20 blur-[140px]" />
      <div data-orb className="pointer-events-none absolute bottom-0 -left-48 h-[440px] w-[440px] rounded-full bg-rose-600/20 blur-[140px]" />
      <div
        className="contact-anim pointer-events-none absolute -top-28 right-[-90px] h-[340px] w-[340px] rounded-full border border-sky-400/25"
        style={{ animation: 'contact-spin 30s linear infinite' }}
      />
      {[[8, 140], [88, 200], [14, 700], [90, 900], [10, 1300]].map(([left, top], i) => (
        <span
          key={i}
          className="contact-anim pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-200"
          style={{ left: `${left}%`, top, animation: `contact-twinkle ${2.4 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          LEON<span className="text-sky-400">.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-sky-300">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/free-audit"
          className="rounded-full bg-gradient-to-r from-sky-600 to-amber-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-sky-600/30 transition hover:-translate-y-0.5"
        >
          Free check
        </Link>
      <MobileMenu accent="#0284c7" accent2="#f59e0b" />
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-8 pb-4 sm:px-8 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div
              data-hero
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-sky-200 backdrop-blur"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
              CONTACT · FREE CHECK · QUOTE
            </div>
            <h1 className="mt-7 text-4xl leading-[1.02] font-black tracking-tight sm:text-6xl">
              <span data-hero className="block">Tell me what you need.</span>
              <span data-hero className="block">
                <span className="contact-grad bg-gradient-to-r from-sky-300 via-amber-300 to-sky-300 bg-clip-text text-transparent">
                  I reply fast.
                </span>
              </span>
            </h1>
            <p data-hero className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
              Amazon, AI, website, store, marketing, or data work — send the details and start
              with a free check. No obligation, clear quote before any paid work.
            </p>
            <div data-hero className="mt-7 flex flex-wrap gap-3">
              <span data-float className="inline-flex items-center gap-2 rounded-2xl border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-sm font-bold text-sky-200">
                <Mail className="h-4 w-4" /> info@leonislam.com
              </span>
              <span data-float className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-200">
                <Clock3 className="h-4 w-4" /> Mon–Sat, 9 AM–8 PM (GMT+6)
              </span>
              <span data-float className="inline-flex items-center gap-2 rounded-2xl border border-rose-300/30 bg-rose-400/10 px-4 py-2 text-sm font-bold text-rose-200">
                <MessageSquare className="h-4 w-4" /> Free check first
              </span>
            </div>
            <div data-hero className="mt-8">
              <BookingLink
                placement="service"
                bookingDetails="Free consultation"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sky-300/30 bg-white/5 px-7 py-3.5 font-semibold backdrop-blur transition hover:-translate-y-1 hover:bg-white/10"
              >
                <CalendarDays className="h-5 w-5" /> Or book a free call <ArrowRight className="h-4 w-4" />
              </BookingLink>
            </div>
          </div>
          <div data-hero className="relative">
            <div className="absolute inset-8 rounded-full bg-sky-500/30 blur-[70px]" />
            <PageMascot kind="mail" />
          </div>
        </div>
      </section>

      <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden bg-gradient-to-r from-sky-700 via-sky-600 to-amber-500 py-3.5 shadow-2xl shadow-sky-900/50">
        <div
          className="contact-anim inline-block whitespace-nowrap text-sm font-black tracking-widest text-white"
          style={{ animation: 'contact-marquee 22s linear infinite' }}
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>FREE CHECK ✦ FAST REPLY ✦ CLEAR QUOTE ✦ NO OBLIGATION ✦ AMAZON ✦ AI ✦ WEBSITES ✦ MARKETING ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <main id="main-content" className="relative z-10 [perspective:1600px]">
        <div ref={tiltRef} className="will-change-transform">
          {children}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-8 pb-28 text-sm xl:pb-8 text-slate-400 sm:flex-row sm:px-8">
          <p>
            <span className="font-black text-slate-100">
              LEON<span className="text-sky-400">.</span>ISLAM
            </span>{' '}
            — Amazon, AI, websites, e-commerce &amp; marketing support.
          </p>
          <div className="flex flex-wrap justify-center gap-5 font-semibold">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-sky-300">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
