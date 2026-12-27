import type { Metadata } from 'next'
import type React from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail } from 'lucide-react'
import { AnimatedShell } from '@/components/animated-shell'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Leon Islam collects, uses, and protects website visitor information.',
  alternates: { canonical: '/privacy' },
}

const updatedDate = 'July 25, 2026'

export default function PrivacyPage() {
  return (
    <AnimatedShell
      bg="#04121f"
      a1="#2563eb"
      a2="#059669"
      soft="#93c5fd"
      mascot="shield"
      kicker="PRIVACY POLICY"
      titleTop="Your information,"
      titleAccent="explained clearly."
      sub={`This page explains what information this website collects, why it is used, and the choices available to you. Last updated: ${updatedDate}.`}
      chips={['🔒 Private by design', '✉️ info@leonislam.com', '✓ No selling your data']}
    >
      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <div className="mt-8">
          <article className="mt-8 space-y-6">
          <PolicyCard title="Information collected">
            <p>When you submit the contact form, you may provide your name, email address, requested service, timeline, message, and optional checklist preference. If you request a checklist, we use your email address to send it to you.</p>
            <p>Google Analytics also collects aggregated usage information, such as pages viewed, device and browser information, and general interaction data. This helps improve the website and understand which services visitors find useful.</p>
          </PolicyCard>

          <PolicyCard title="How your information is used">
            <p>Contact-form details are used only to respond to your enquiry, prepare a quote, and communicate about requested services. Analytics data is used to measure and improve the website.</p>
            <p>Personal details from the contact form are not sent to Google Analytics. Please do not include sensitive personal, financial, or account information in your message.</p>
          </PolicyCard>

          <PolicyCard title="Services that process information">
            <p>The contact form is delivered through Resend, which sends submitted enquiries to Leon Islam&apos;s email address. Google Analytics is used to understand website traffic and interactions. These providers process information according to their own terms and privacy practices.</p>
          </PolicyCard>

          <PolicyCard title="Cookies and analytics controls">
            <p>Google Analytics may use cookies or similar technologies to measure visitor interactions. Analytics loads only after you choose to accept it in the site&apos;s cookie banner. You can reopen cookie settings from the floating settings button, or control and remove cookies through your browser settings.</p>
          </PolicyCard>

          <PolicyCard title="Data retention and security">
            <p>Enquiry information is kept only for as long as reasonably needed to respond to, manage, or follow up on your request. Reasonable safeguards are used to protect information, but no online transmission or storage method can be guaranteed completely secure.</p>
          </PolicyCard>

          <PolicyCard title="Your choices and contact">
            <p>You can ask about, correct, or request deletion of the personal information you have provided by contacting Leon Islam. This policy may be updated when the website or its services change.</p>
            <a href="mailto:info@leonislam.com" className="mt-4 inline-flex items-center gap-2 font-semibold text-sky-300 hover:underline">
              <Mail className="h-4 w-4" /> info@leonislam.com
            </a>
          </PolicyCard>
        </article>
        </div>
        <p className="mt-8 flex items-center gap-2 text-sm text-slate-400">
          <Mail className="h-4 w-4 text-sky-300" /> Questions about privacy? Email info@leonislam.com.
        </p>
      </div>
    </AnimatedShell>
  )
}

function PolicyCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
      <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-slate-400 sm:text-base">{children}</div>
    </section>
  )
}

