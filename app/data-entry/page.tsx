import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: "Data Entry & Virtual Admin",
  description: "Accurate data entry, spreadsheets, research, list building, and virtual admin support \u2014 starting with a free sample task.",
  alternates: { canonical: '/data-entry' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'data'}
        kicker={"DATA ENTRY & VIRTUAL ADMIN"}
        titleTop={"Accurate data work,"}
        titleAccent={"done and double-checked."}
        sub={"Data entry and virtual admin support you can rely on \u2014 spreadsheets, research, list building, CRM updates, and recurring tasks handled carefully."}
        freeOffer={"Free sample task"}
        serviceName={"Data Entry & Admin Support"}
        panelTitle={"DATA QUALITY \u2014 AT A GLANCE"}
        bars={[{ label: "Accuracy checks", value: 95 }, { label: "Formatting & cleanup", value: 91 }, { label: "On-time delivery", value: 93 }]}
        chips={["Double-checked", "Clean spreadsheets", "Clear handover", "Recurring support"]}
        featuresTitle={"Data work, handled"}
        features={[{ icon: "database", title: "Data entry", text: "Accurate entry into spreadsheets, CRMs, and online systems \u2014 checked before handover." }, { icon: "search", title: "Research & list building", text: "Web research and lead/product lists built to your exact criteria." }, { icon: "package", title: "Catalog data support", text: "Product data for stores and marketplaces, cleaned and formatted ready to upload." }, { icon: "settings", title: "Data cleanup", text: "Duplicates removed, formats fixed, and messy files turned into clean, usable data." }, { icon: "mail", title: "Admin support", text: "Inbox, document, and routine admin tasks handled reliably." }, { icon: "zap", title: "Recurring support", text: "Weekly or monthly recurring tasks with a repeatable checklist." }]}
        deliverables={["Free sample task so you can check quality", "Clean spreadsheet / file handover", "Accuracy checks before delivery", "Clear updates while work is in progress"]}
        faqs={[{ q: "Can I test quality first?", a: "Yes \u2014 start with a free sample task and check the quality before committing." }, { q: "What tools do you work in?", a: "Google Sheets, Excel, CRMs, store backends, and most online systems." }, { q: "How much does it cost?", a: "After the free sample, you get a clear quote per task, batch, or month." }]}
      />
    </main>
  )
}
