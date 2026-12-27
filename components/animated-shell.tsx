'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { MobileMenu } from '@/components/mobile-menu'
import Link from 'next/link'
import { gsap } from 'gsap'
import { PageMascot, type MascotKind } from '@/components/page-mascot'

const nav = [
  { label: 'Amazon', href: '/amazon' },
  { label: 'AI Support', href: '/ai-support' },
  { label: 'Websites', href: '/websites' },
  { label: 'E-commerce', href: '/ecommerce' },
  { label: 'Marketing', href: '/digital-marketing' },
  { label: 'Data Entry', href: '/data-entry' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export interface AnimatedShellProps {
  bg: string
  a1: string
  a2: string
  soft: string
  mascot: MascotKind
  kicker: string
  titleTop: string
  titleAccent: string
  sub: string
  chips: string[]
  children: ReactNode
}

export function AnimatedShell(props: AnimatedShellProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef<HTMLDivElement>(null)
  const grad = { backgroundImage: `linear-gradient(90deg, ${props.a1}, ${props.a2})` }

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
        gsap.to(orb, { scale: 1.18, y: i % 2 ? 44 : -44, duration: 5 + i, ease: 'sine.inOut', yoyo: true, repeat: -1 })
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
        gsap.to(tiltEl, { rotateY: px * 6, rotateX: py * -5, transformPerspective: 1500, duration: 0.7, ease: 'power2.out' })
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
    <div ref={rootRef} className="dark relative overflow-hidden text-slate-50" style={{ backgroundColor: props.bg }}>
      <style>{`
        @keyframes shell-marquee { to { transform: translateX(-50%); } }
        @keyframes shell-spin { to { transform: rotate(360deg); } }
        @keyframes shell-twinkle { 0%,100% { opacity: .15; transform: scale(.7); } 50% { opacity: 1; transform: scale(1.5); } }
        @keyframes shell-gradient { to { background-position: 220% center; } }
        .shell-grad { background-size: 220% auto; animation: shell-gradient 4s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .shell-anim { animation: none !important; } }
      `}</style>
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, ${props.soft}55 1.5px, transparent 0)`,
          backgroundSize: '34px 34px',
        }}
      />
      <div data-orb className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full blur-[130px]" style={{ backgroundColor: props.a1, opacity: 0.32 }} />
      <div data-orb className="pointer-events-none absolute top-[560px] -right-48 h-[520px] w-[520px] rounded-full blur-[140px]" style={{ backgroundColor: props.a2, opacity: 0.24 }} />
      <div data-orb className="pointer-events-none absolute bottom-0 -left-48 h-[440px] w-[440px] rounded-full blur-[140px]" style={{ backgroundColor: props.a1, opacity: 0.22 }} />
      <div
        className="shell-anim pointer-events-none absolute -top-28 right-[-90px] h-[340px] w-[340px] rounded-full border"
        style={{ animation: 'shell-spin 30s linear infinite', borderColor: `${props.soft}44` }}
      />
      {[[8, 140], [88, 200], [14, 760], [90, 980], [10, 1400]].map(([left, top], i) => (
        <span
          key={i}
          className="shell-anim pointer-events-none absolute h-1 w-1 rounded-full"
          style={{ left: `${left}%`, top, backgroundColor: props.soft, animation: `shell-twinkle ${2.4 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="text-xl font-black tracking-tight">
          LEON<span style={{ color: props.a2 }}>.</span>ISLAM
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 xl:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/free-audit"
          className="rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
          style={grad}
        >
          Free check
        </Link>
      <MobileMenu />
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-8 pb-6 sm:px-8 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <div
              data-hero
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-[0.2em] backdrop-blur"
              style={{ color: props.soft }}
            >
              <span className="h-2 w-2 animate-pulse rounded-full" style={{ backgroundColor: props.a2 }} />
              {props.kicker}
            </div>
            <h1 className="mt-7 text-4xl leading-[1.02] font-black tracking-tight sm:text-6xl">
              <span data-hero className="block">{props.titleTop}</span>
              <span data-hero className="block">
                <span
                  className="shell-grad bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(90deg, ${props.soft}, ${props.a2}, ${props.soft})` }}
                >
                  {props.titleAccent}
                </span>
              </span>
            </h1>
            <p data-hero className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{props.sub}</p>
            <div data-hero className="mt-7 flex flex-wrap gap-3">
              {props.chips.map((chip) => (
                <span
                  key={chip}
                  data-float
                  className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2 text-sm font-bold backdrop-blur"
                  style={{ color: props.soft }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
          <div data-hero className="relative">
            <div className="absolute inset-8 rounded-full blur-[70px]" style={{ backgroundColor: props.a1, opacity: 0.35 }} />
            <PageMascot kind={props.mascot} />
          </div>
        </div>
      </section>

      <div className="relative z-10 -rotate-1 scale-[1.02] overflow-hidden py-3.5 shadow-2xl" style={grad}>
        <div
          className="shell-anim inline-block whitespace-nowrap text-sm font-black tracking-widest text-white"
          style={{ animation: 'shell-marquee 22s linear infinite' }}
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>AMAZON ✦ AI SUPPORT ✦ MODERN WEBSITES ✦ E-COMMERCE ✦ PAID ADS ✦ SEO ✦ DATA ENTRY ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <main id="main-content" className="relative z-10 [perspective:1600px]">
        <div ref={tiltRef} className="will-change-transform">
          {props.children}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 pt-8 pb-28 text-sm xl:pb-8 text-slate-400 sm:flex-row sm:px-8">
          <p>
            <span className="font-black text-slate-100">
              LEON<span style={{ color: props.a2 }}>.</span>ISLAM
            </span>{' '}
            — Amazon, AI, websites, e-commerce &amp; marketing support.
          </p>
          <div className="flex flex-wrap justify-center gap-5 font-semibold">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
