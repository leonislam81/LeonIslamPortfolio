import type { Metadata } from 'next'
import Link from 'next/link'
import { CalBookingEmbed } from '@/components/cal-booking-embed'
import { AnimatedShell } from '@/components/animated-shell'

export const metadata: Metadata = {
  title: 'Book a Free Project Call',
  description:
    'Book a free 20-minute project discovery call with Leon Islam for Amazon, AI, website, e-commerce, marketing, data entry, or admin support.',
  alternates: { canonical: '/book-call' },
}

export default function BookCallPage() {
  return (
    <AnimatedShell
      bg="#0b0a24"
      a1="#6366f1"
      a2="#22c55e"
      soft="#a5b4fc"
      mascot="calendar"
      kicker="FREE DISCOVERY CALL"
      titleTop="Let’s make the"
      titleAccent="next step clear."
      sub="Book a free 20-minute call to discuss your task, priorities, and the most useful way to move forward — Amazon, AI, website, store, marketing, or data work."
      chips={['⏰ 20 minutes', '✓ No obligation', '💬 Bring links or questions']}
    >
      <section className="relative px-4 py-10 sm:px-8 sm:py-14">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-4">
          <CalBookingEmbed />
        </div>
        <p className="relative mt-6 text-center text-sm text-slate-400">
          Prefer to write first?{' '}
          <Link href="/start-project" className="font-bold text-indigo-300 hover:underline">
            Start a project request
          </Link>
          .
        </p>
      </section>
    </AnimatedShell>
  )
}
