import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: "AI Support & Automation",
  description: "AI chatbot setup, workflow automation, AI content help, and AI tools setup for your business \u2014 starting with a free AI opportunity check.",
  alternates: { canonical: '/ai-support' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'ai'}
        kicker={"AI SUPPORT & AUTOMATION"}
        titleTop={"Put AI to work"}
        titleAccent={"in your business."}
        sub={"AI chatbots that answer customers, automations that remove repetitive work, and AI content help that keeps your listings and pages fresh \u2014 set up for you, explained clearly."}
        freeOffer={"Free AI opportunity check"}
        serviceName={"AI Support & Automation"}
        panelTitle={"AI READINESS \u2014 AT A GLANCE"}
        bars={[{ label: "Customer support automation", value: 90 }, { label: "Workflow automation", value: 85 }, { label: "AI content readiness", value: 88 }]}
        chips={["Chatbot ready", "Automations mapped", "Tools set up", "Team trained"]}
        featuresTitle={"What AI can do for you"}
        features={[{ icon: "bot", title: "AI chatbot setup", text: "A helpful chatbot on your website or store that answers common questions and captures leads, day and night." }, { icon: "workflow", title: "Workflow automation", text: "Connect your tools so repetitive tasks \u2014 data moving, notifications, follow-ups \u2014 happen automatically." }, { icon: "pen", title: "AI content help", text: "Product descriptions, listing copy, and page content drafted with AI and polished by a human." }, { icon: "settings", title: "AI tools setup", text: "The right AI tools chosen, configured, and connected to how you already work." }, { icon: "message", title: "Customer reply support", text: "AI-assisted replies for common customer questions, with your tone and your approval." }, { icon: "zap", title: "Training & handover", text: "Clear guidance so you and your team can actually use what was set up." }]}
        deliverables={["Free AI opportunity check with clear next steps", "Chatbot / automation setup done for you", "Written handover notes in plain language", "Ongoing support available after launch"]}
        faqs={[{ q: "Do I need technical skills?", a: "No. I set everything up and explain it in plain language, with written notes you can follow." }, { q: "Which AI tools do you use?", a: "The ones that fit your business and budget \u2014 we choose together during the free check, starting simple." }, { q: "How much does it cost?", a: "Start with the free AI opportunity check. After that you get a clear quote before any paid work begins." }]}
      />
    </main>
  )
}
