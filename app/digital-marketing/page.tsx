import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: "Digital Marketing Support",
  description: "Paid ads on Meta and Google, SEO, social media, and email marketing support \u2014 starting with a free marketing audit.",
  alternates: { canonical: '/digital-marketing' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'marketing'}
        kicker={"DIGITAL MARKETING"}
        titleTop={"Marketing that brings"}
        titleAccent={"customers, not noise."}
        sub={"Full digital marketing support \u2014 paid ads on Meta and Google, SEO, social media, and email \u2014 planned clearly, tracked honestly, reported in plain language."}
        freeOffer={"Free marketing audit"}
        serviceName={"Digital Marketing"}
        panelTitle={"MARKETING PERFORMANCE \u2014 AT A GLANCE"}
        bars={[{ label: "Ad account health", value: 84 }, { label: "SEO foundations", value: 82 }, { label: "Social & email", value: 86 }]}
        chips={["Ads tracked", "SEO basics covered", "Content planned", "Clear reporting"]}
        featuresTitle={"Full marketing support"}
        features={[{ icon: "target", title: "Paid ads \u2014 Meta & Google", text: "Campaign setup and management on Facebook/Instagram and Google, aimed at real customers." }, { icon: "search", title: "SEO support", text: "Keyword-focused pages, on-page fixes, and content that helps you rank." }, { icon: "megaphone", title: "Social media support", text: "Content planning and posting support that keeps your brand active and consistent." }, { icon: "mail", title: "Email marketing", text: "Campaigns and simple automations that bring customers back." }, { icon: "chart", title: "Tracking & reporting", text: "Clear reports on what ran, what it cost, and what it brought \u2014 no jargon." }, { icon: "pen", title: "Ad & page copy", text: "Headlines and copy written to make people click, enquire, and buy." }]}
        deliverables={["Free marketing audit with clear findings", "Campaign / channel plan before spending", "Tracking set up so results are visible", "Plain-language progress reports"]}
        faqs={[{ q: "Do you run paid ads?", a: "Yes \u2014 Meta (Facebook/Instagram) and Google ads, alongside SEO, social, and email." }, { q: "How much ad budget do I need?", a: "We start from your goals and budget during the free audit, and scale only what works." }, { q: "How much does your support cost?", a: "The audit is free. After that you get a clear quote \u2014 ad spend stays in your own accounts." }]}
      />
    </main>
  )
}
