'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const links = [
  { label: '🏠 Home', href: '/' },
  { label: '📦 Amazon', href: '/amazon' },
  { label: '🤖 AI Support', href: '/ai-support' },
  { label: '🌐 Websites', href: '/websites' },
  { label: '🛒 E-commerce', href: '/ecommerce' },
  { label: '📣 Marketing', href: '/digital-marketing' },
  { label: '📊 Data Entry', href: '/data-entry' },
  { label: '🧩 Services', href: '/services' },
  { label: '👋 About', href: '/about' },
  { label: '📅 Book a call', href: '/book-call' },
  { label: '🚀 Start a project', href: '/start-project' },
  { label: '📧 Contact', href: '/contact' },
]

export function MobileMenu({ accent = '#6366f1', accent2 = '#14b8a6' }: { accent?: string; accent2?: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative z-[70] flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] text-white backdrop-blur transition active:scale-95 xl:hidden"
      >
        <span className="relative block h-4 w-5">
          <span
            className="absolute left-0 h-[2.5px] w-full rounded-full bg-current transition-all duration-300"
            style={{ top: open ? '7px' : '0px', transform: open ? 'rotate(45deg)' : 'none' }}
          />
          <span
            className="absolute left-0 top-[7px] h-[2.5px] w-full rounded-full bg-current transition-all duration-300"
            style={{ opacity: open ? 0 : 1 }}
          />
          <span
            className="absolute left-0 h-[2.5px] w-full rounded-full bg-current transition-all duration-300"
            style={{ top: open ? '7px' : '14px', transform: open ? 'rotate(-45deg)' : 'none' }}
          />
        </span>
      </button>

      <div
        className="fixed inset-0 z-[60] xl:hidden"
        style={{
          pointerEvents: open ? 'auto' : 'none',
          visibility: open ? 'visible' : 'hidden',
          transition: 'visibility 0s linear ' + (open ? '0s' : '0.45s'),
        }}
      >
        <div
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          style={{ opacity: open ? 1 : 0 }}
        />
        <nav
          aria-label="Mobile navigation"
          className="absolute top-0 right-0 flex h-full w-[86%] max-w-[340px] flex-col overflow-y-auto border-l border-white/10 bg-[#0a0f2a]/95 px-5 pt-20 pb-8 shadow-2xl backdrop-blur-2xl transition-transform duration-500"
          style={{ transform: open ? 'translateX(0)' : 'translateX(105%)', transitionTimingFunction: 'cubic-bezier(.22,1.4,.36,1)' }}
        >
          <p className="text-xs font-black tracking-[0.25em] text-slate-400">MENU</p>
          <div className="mt-4 flex flex-col gap-1.5">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/[0.06] bg-white/[0.04] px-4 py-3.5 text-[17px] font-bold text-slate-100 transition active:scale-[0.98]"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateX(0)' : 'translateX(28px)',
                  transition: `opacity .35s ease ${0.05 + i * 0.035}s, transform .45s cubic-bezier(.22,1.4,.36,1) ${0.05 + i * 0.035}s`,
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/free-audit"
            onClick={() => setOpen(false)}
            className="mt-5 rounded-2xl px-4 py-4 text-center text-[17px] font-black text-white shadow-xl transition active:scale-[0.98]"
            style={{ backgroundImage: `linear-gradient(90deg, ${accent}, ${accent2})` }}
          >
            ⚡ Free check / audit
          </Link>
          <p className="mt-5 text-center text-sm text-slate-400">
            info@leonislam.com
            <br />
            Mon–Sat, 9 AM–8 PM (GMT+6)
          </p>
        </nav>
      </div>

      <div className="fixed right-3 bottom-3 left-3 z-50 flex gap-2 xl:hidden">
        <Link
          href="/free-audit"
          className="flex-1 rounded-2xl px-4 py-3.5 text-center font-black text-white shadow-2xl shadow-black/50 transition active:scale-[0.98]"
          style={{ backgroundImage: `linear-gradient(90deg, ${accent}, ${accent2})` }}
        >
          ⚡ Free check
        </Link>
        <Link
          href="/contact"
          className="flex-1 rounded-2xl border border-white/20 bg-[#0a0f2a]/90 px-4 py-3.5 text-center font-black text-white shadow-2xl shadow-black/50 backdrop-blur transition active:scale-[0.98]"
        >
          📧 Contact
        </Link>
      </div>
    </>
  )
}
