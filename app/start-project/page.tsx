import type { Metadata } from 'next'
import { CalendarCheck2, CalendarDays } from 'lucide-react'
import { BookingLink } from '@/components/booking-link'
import { ProjectRequestWizard } from '@/components/project-request-wizard'
import { AnimatedShell } from '@/components/animated-shell'

export const metadata: Metadata = {
  title: 'Start a Project',
  description:
    'Start an Amazon, AI, website, e-commerce, marketing, data entry, or admin support project with Leon Islam. Share the task details and receive a clear next step.',
  alternates: { canonical: '/start-project' },
}

const steps = [
  { title: 'Choose the support you need', text: 'Select a service or choose “Something else” if your task combines a few areas.' },
  { title: 'Share the useful details', text: 'Add the outcome, timeline, and any link or file that helps explain the work.' },
  { title: 'Receive a clear next step', text: 'Your request is reviewed and the best practical way to move forward is confirmed.' },
]

export default function StartProjectPage() {
  return (
    <AnimatedShell
      bg="#1c0a14"
      a1="#e11d48"
      a2="#f59e0b"
      soft="#fda4af"
      mascot="rocket"
      kicker="START A PROJECT"
      titleTop="A simple way to get"
      titleAccent="the right support."
      sub="Whether you have one focused task or recurring online work, share the details below and get a clear next step — starting with a free check where it fits."
      chips={['🚀 Clear next step', '✓ Free check first', '🕘 Mon–Sat, 9 AM–8 PM (GMT+6)']}
    >
      <section className="relative mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <BookingLink
            placement="start_project"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 px-7 py-3.5 font-bold text-white shadow-2xl shadow-rose-600/30 transition hover:-translate-y-0.5 hover:scale-[1.03]"
          >
            <CalendarDays className="h-5 w-5" /> Prefer to talk first? Book a free 20-minute call
          </BookingLink>
          <p className="flex items-center gap-2 text-sm text-slate-400">
            <CalendarCheck2 className="h-4 w-4 text-amber-300" />
            Monday–Saturday, 9 AM–8 PM Bangladesh time
          </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-rose-300/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-600/40 to-amber-500/30 text-sm font-black text-rose-200">
                0{index + 1}
              </span>
              <h2 className="mt-4 text-lg font-black">{step.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="dark">
        <ProjectRequestWizard />
      </div>
    </AnimatedShell>
  )
}
