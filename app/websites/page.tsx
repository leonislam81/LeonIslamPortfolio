import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: "Modern Websites with AI",
  description: "Fast, modern websites and landing pages with AI features built in \u2014 starting with a free website audit.",
  alternates: { canonical: '/websites' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'websites'}
        kicker={"MODERN WEBSITES WITH AI"}
        titleTop={"A website that looks modern"}
        titleAccent={"and works smart."}
        sub={"Fast, modern websites and landing pages with AI features built in \u2014 chatbot, smart content, and design that turns visitors into customers."}
        freeOffer={"Free website audit"}
        serviceName={"Modern Website with AI"}
        panelTitle={"WEBSITE HEALTH \u2014 AT A GLANCE"}
        bars={[{ label: "Speed & performance", value: 92 }, { label: "Design & mobile", value: 90 }, { label: "AI readiness", value: 86 }]}
        chips={["Fast loading", "Mobile-first", "AI chatbot ready", "SEO basics covered"]}
        featuresTitle={"What your website gets"}
        features={[{ icon: "globe", title: "Modern website build", text: "Clean, fast, modern websites for businesses, portfolios, and services \u2014 on the platform that fits you." }, { icon: "bot", title: "AI features built in", text: "Chatbot, smart FAQ, and AI-assisted content so your site helps customers even while you sleep." }, { icon: "zap", title: "Speed & performance", text: "Optimized pages that load fast on mobile, where most of your visitors are." }, { icon: "search", title: "SEO foundations", text: "Titles, structure, and basics set up properly so Google can find and rank you." }, { icon: "pen", title: "Content & landing pages", text: "Clear pages that explain your offer and turn visitors into enquiries." }, { icon: "wrench", title: "Care & updates", text: "Ongoing updates, fixes, and improvements after launch \u2014 one point of contact." }]}
        deliverables={["Free website audit with clear findings", "Modern, mobile-first design", "AI chatbot / smart features included", "Launch checklist and handover notes"]}
        faqs={[{ q: "Which platform will my site use?", a: "WordPress, Shopify, Wix, or a modern custom build \u2014 chosen for your goals and budget, explained before we start." }, { q: "Can you redesign my existing site?", a: "Yes. Start with the free audit and I will show exactly what to fix, keep, or rebuild." }, { q: "How much does it cost?", a: "The audit is free. After that, a clear quote for the build \u2014 no surprises." }]}
      />
    </main>
  )
}
