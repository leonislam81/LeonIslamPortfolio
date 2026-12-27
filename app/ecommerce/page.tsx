import type { Metadata } from 'next'
import { ServiceLanding } from '@/components/service-landing'

export const metadata: Metadata = {
  title: "E-commerce Stores",
  description: "Full functional Shopify, WooCommerce, and Wix stores \u2014 build, catalog, and checkout \u2014 starting with a free store health check.",
  alternates: { canonical: '/ecommerce' },
}

export default function Page() {
  return (
    <main id="main-content">
      <ServiceLanding
        theme={'ecommerce'}
        kicker={"E-COMMERCE STORES"}
        titleTop={"A store that is built"}
        titleAccent={"to actually sell."}
        sub={"Full functional e-commerce stores of all types \u2014 Shopify, WooCommerce, and Wix \u2014 from build and product catalog to a checkout that works."}
        freeOffer={"Free store health check"}
        serviceName={"E-commerce Store"}
        panelTitle={"STORE HEALTH \u2014 AT A GLANCE"}
        bars={[{ label: "Catalog completeness", value: 89 }, { label: "Checkout readiness", value: 93 }, { label: "Speed & mobile", value: 87 }]}
        chips={["Products organized", "Checkout tested", "Mobile ready", "Payments connected"]}
        featuresTitle={"Everything your store needs"}
        features={[{ icon: "cart", title: "Store build & setup", text: "Complete store setup: theme, pages, navigation, payments, and shipping basics." }, { icon: "package", title: "Product catalog", text: "Titles, descriptions, images, categories, and variants \u2014 organized so customers can buy easily." }, { icon: "settings", title: "Checkout & payments", text: "Payment and checkout flow configured and tested end to end." }, { icon: "zap", title: "Speed & mobile", text: "Fast product pages that work beautifully on phones." }, { icon: "search", title: "Store SEO basics", text: "Product and collection structure set up for search visibility." }, { icon: "wrench", title: "Ongoing store support", text: "New products, updates, fixes, and catalog care whenever you need it." }]}
        deliverables={["Free store health check with findings", "Full store build or cleanup", "Clean, complete product catalog", "Tested checkout and handover notes"]}
        faqs={[{ q: "Which platform is best for my store?", a: "Shopify, WooCommerce, or Wix \u2014 it depends on your products and budget. The free check helps you decide." }, { q: "Can you fix my existing store?", a: "Yes \u2014 catalog cleanup, missing data, checkout issues, and speed problems are common fixes." }, { q: "How much does it cost?", a: "Start with the free store health check, then get a clear quote before paid work." }]}
      />
    </main>
  )
}
