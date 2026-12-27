"use client"

import { FormEvent, useCallback, useEffect, useRef, useState } from "react"
import { MobileMenu } from '@/components/mobile-menu'
import { ArrowRight, CalendarDays, Check, ChevronLeft, CircleAlert, CircleCheck, Copy, Download, Gauge, LockKeyhole, Search, ShieldCheck, Target, Wrench, X, Zap } from "lucide-react"
import { Turnstile } from "@/components/turnstile"
import { BookingLink } from "@/components/booking-link"
import { gsap } from "gsap"
import { PageMascot } from "@/components/page-mascot"

type AuditResult = {
  url: string
  seo: number
  source: "pagespeed" | "fallback"
  performance?: number
  status?: number
  loadTime?: number
  title?: string | null
  notice?: string
  findings?: AuditFinding[]
  metrics?: AuditMetric[]
  checks?: AuditCheck[]
  conversion?: AuditCheck[]
  competitor?: CompetitorSnapshot
  savedAt?: string
}

type CompetitorSnapshot = {
  url: string
  performance: number
  seo: number
}

type AuditFinding = {
  category: "Performance" | "SEO" | "Technical"
  priority: "high" | "medium" | "low"
  title: string
  detail: string
  action: string
}

type AuditMetric = {
  label: string
  value: string
  score?: number | null
}

type AuditCheck = {
  label: string
  status: "pass" | "attention"
  detail: string
}

const businessGoals = ["More leads", "More sales", "More bookings", "More search traffic"]
const auditHistoryKey = "leon-islam-audit-history"
const auditChecklistPrefix = "leon-islam-audit-checklist-"
const mobileCheckLabels = ["Mobile viewport", "Mobile text size", "Mobile tap targets", "Mobile content width"]

function isAuditResult(value: unknown): value is AuditResult {
  return typeof value === "object" && value !== null && "url" in value && "seo" in value && "source" in value && typeof value.url === "string" && typeof value.seo === "number" && (value.source === "pagespeed" || value.source === "fallback")
}

function auditKey(url: string) {
  try {
    const parsed = new URL(url)
    return `${parsed.hostname.toLowerCase()}${parsed.pathname.replace(/\/$/, "")}`
  } catch {
    return url
  }
}

function attentionCount(audit: AuditResult) {
  return audit.checks?.filter((check) => check.status === "attention").length ?? 0
}

function changeLabel(current: number, previous: number, reverse = false) {
  const difference = current - previous
  if (difference === 0) return { text: "No change", tone: "text-slate-300" }
  const improved = reverse ? difference < 0 : difference > 0
  return { text: `${difference > 0 ? "+" : ""}${difference} ${improved ? "improved" : "worse"}`, tone: improved ? "text-emerald-300" : "text-amber-300" }
}

function getAuditPriority(audit: AuditResult) {
  const highFindings = audit.findings?.filter((finding) => finding.priority === "high").length ?? 0
  const mediumFindings = audit.findings?.filter((finding) => finding.priority === "medium").length ?? 0
  const attention = [...(audit.checks ?? []), ...(audit.conversion ?? [])].filter((check) => check.status === "attention").length
  const score = Math.min(10, highFindings * 3 + mediumFindings * 2 + attention + (audit.source === "pagespeed" && (audit.performance ?? 100) < 50 ? 3 : 0) + (audit.seo < 50 ? 2 : 0))

  if (score >= 7) return { score, label: "Urgent attention", detail: "Several automated issues could be affecting visitor trust, mobile experience, or search visibility. Start with the action plan this week.", tone: "border-rose-400/30 bg-rose-400/10 text-rose-200" }
  if (score >= 4) return { score, label: "Needs attention", detail: "The site has clear improvement opportunities. Work through the priority items to strengthen its results.", tone: "border-amber-400/30 bg-amber-400/10 text-amber-200" }
  return { score, label: "Good foundation", detail: "No major automated issues were found. Keep monitoring and use the recommendations to improve conversion over time.", tone: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" }
}

function buildOpportunitySignals(audit: AuditResult) {
  const conversionAttention = audit.conversion?.filter((check) => check.status === "attention") ?? []
  const mobileAttention = audit.checks?.filter((check) => mobileCheckLabels.includes(check.label) && check.status === "attention") ?? []
  const seoFindings = audit.findings?.filter((finding) => finding.category === "SEO").length ?? 0

  return [
    conversionAttention.length ? { title: "Lead conversion opportunity", detail: `${conversionAttention.length} visitor-decision signal${conversionAttention.length === 1 ? " needs" : "s need"} attention. Clearer next steps and stronger proof can reduce friction before an enquiry.` } : { title: "Lead conversion foundation", detail: "The automated page signals include the main paths visitors need to take the next step. A manual review can refine the message and journey." },
    audit.seo < 80 || seoFindings ? { title: "Search visibility opportunity", detail: `${seoFindings || "Some"} SEO signal${seoFindings === 1 ? " needs" : "s need"} improvement. Better page context can help the right visitors find and understand the offer.` } : { title: "Search visibility foundation", detail: "The main automated SEO signals are in place. Keep building helpful content around the services and questions customers search for." },
    audit.source === "pagespeed" && ((audit.performance ?? 100) < 90 || mobileAttention.length) ? { title: "Mobile experience opportunity", detail: `${mobileAttention.length ? `${mobileAttention.length} mobile usability signal${mobileAttention.length === 1 ? " needs" : "s need"} attention, and ` : ""}improving load speed and mobile usability can help more visitors stay engaged.` } : { title: "Mobile experience foundation", detail: "No major automated mobile usability signals were flagged. Recheck after changing layouts, images, or third-party tools." },
  ]
}

function buildServiceRecommendation(audit: AuditResult, businessGoal: string) {
  const hasSeoNeed = audit.seo < 80 || audit.findings?.some((finding) => finding.category === "SEO")
  const hasMobileNeed = audit.source === "pagespeed" && (audit.performance ?? 100) < 70 || audit.checks?.some((check) => mobileCheckLabels.includes(check.label) && check.status === "attention")
  const hasConversionNeed = audit.conversion?.some((check) => check.status === "attention")

  if (businessGoal === "More search traffic" || hasSeoNeed) return { title: "SEO and content improvements", detail: "Recommended focus: refine the page topic, headings, search-focused copy, and internal links so the right visitors can find the service more easily.", bookingDetails: `SEO and content review for ${audit.url}` }
  if (hasMobileNeed) return { title: "Website speed and mobile improvements", detail: "Recommended focus: improve loading speed, mobile layout, and tap-friendly journeys so fewer visitors leave before taking action.", bookingDetails: `Mobile performance review for ${audit.url}` }
  if (businessGoal === "More leads" || businessGoal === "More bookings" || hasConversionNeed) return { title: "Website conversion improvements", detail: "Recommended focus: make the offer, proof, and next action clearer so ready visitors can contact or book with less friction.", bookingDetails: `Conversion review for ${audit.url}` }
  return { title: "Website management and improvements", detail: "Recommended focus: turn the audit priorities into a practical update plan, then keep the site accurate, fast, and focused on the business goal.", bookingDetails: `Website improvement review for ${audit.url}` }
}

type ActionPlanItem = { title: string; detail: string }

function buildActionPlan(audit: AuditResult) {
  const findings = audit.findings ?? []
  const healthIssues = [...(audit.checks ?? []), ...(audit.conversion ?? [])].filter((check) => check.status === "attention").map((check) => ({ title: check.label, detail: check.detail }))
  const urgent: ActionPlanItem[] = findings.filter((finding) => finding.priority === "high").map((finding) => ({ title: finding.title, detail: finding.action }))
  const next: ActionPlanItem[] = findings.filter((finding) => finding.priority !== "high").map((finding) => ({ title: finding.title, detail: finding.action }))

  for (const issue of healthIssues) {
    if (urgent.length < 2) urgent.push(issue)
    else if (next.length < 2) next.push(issue)
  }

  return {
    urgent: urgent.slice(0, 2),
    next: next.slice(0, 2),
    monitor: [
      audit.source === "pagespeed" ? { title: "Recheck mobile performance", detail: "Run the audit again after changes and compare the mobile score, loading speed, and layout stability." } : { title: "Recheck full PageSpeed data", detail: "Run the audit again soon to capture the full mobile performance breakdown." },
      { title: "Keep content current", detail: "Review the primary offer, proof, and call to action whenever the business changes." },
    ],
  }
}

type AuditState = "idle" | "loading" | "error"
type LeadState = "idle" | "sending" | "success" | "error"

function scoreTone(score: number) {
  if (score >= 90) return "bg-emerald-400/100"
  if (score >= 50) return "bg-amber-400"
  return "bg-rose-400/100"
}

function ScoreCard({ label, score, detail, icon }: { label: string; score: number; detail: string; icon: React.ReactNode }) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
            <span className="text-sky-300">{icon}</span>
            {label}
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
        </div>
        <span className="text-3xl font-bold tracking-tight text-white">{score}</span>
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div className={`h-full rounded-full ${scoreTone(score)}`} style={{ width: `${score}%` }} />
      </div>
    </article>
  )
}

export default function FreeAuditPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-audit-hero]", { opacity: 0, y: 56, rotateX: -50, transformPerspective: 900, transformOrigin: "50% 100%" }, { opacity: 1, y: 0, rotateX: 0, duration: 1.05, stagger: 0.13, ease: "back.out(1.6)", delay: 0.12 })
      gsap.utils.toArray<HTMLElement>("[data-audit-orb]").forEach((orb, i) => {
        gsap.to(orb, { scale: 1.2, y: i % 2 ? 44 : -44, duration: 5 + i, ease: "sine.inOut", yoyo: true, repeat: -1 })
      })
      gsap.utils.toArray<HTMLElement>("[data-audit-float]").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? -3 : 3, duration: 2.8 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 })
      })
    })
    return () => ctx.revert()
  }, [])

  const [url, setUrl] = useState("")
  const [competitorUrl, setCompetitorUrl] = useState("")
  const [email, setEmail] = useState("")
  const [businessGoal, setBusinessGoal] = useState("")
  const [requestReauditFollowUp, setRequestReauditFollowUp] = useState(false)
  const [marketingConsent, setMarketingConsent] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState("")
  const [result, setResult] = useState<AuditResult | null>(null)
  const [auditState, setAuditState] = useState<AuditState>("idle")
  const [auditError, setAuditError] = useState("")
  const [leadState, setLeadState] = useState<LeadState>("idle")
  const [leadError, setLeadError] = useState("")
  const [recentAudits, setRecentAudits] = useState<AuditResult[]>([])
  const [shareMessage, setShareMessage] = useState("")
  const [isSharedReport, setIsSharedReport] = useState(false)
  const [completedChecklistItems, setCompletedChecklistItems] = useState<Record<string, boolean>>({})
  const [completionNotice, setCompletionNotice] = useState(false)
  const resultSectionRef = useRef<HTMLElement>(null)

  const saveAudit = useCallback((audit: AuditResult) => {
    const savedAudit = { ...audit, savedAt: new Date().toISOString() }
    setResult(savedAudit)
    setRecentAudits((current) => {
      const next = [savedAudit, ...current].slice(0, 8)
      window.localStorage.setItem(auditHistoryKey, JSON.stringify(next))
      return next
    })
  }, [])

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(auditHistoryKey) ?? "[]")
      if (Array.isArray(stored)) setRecentAudits(stored.filter(isAuditResult).slice(0, 8))

      const encodedReport = new URLSearchParams(window.location.search).get("report")
      if (encodedReport) {
        const sharedReport = JSON.parse(decodeURIComponent(atob(encodedReport)))
        if (isAuditResult(sharedReport)) {
          setResult(sharedReport)
          setUrl(sharedReport.url)
          setIsSharedReport(true)
        }
      }
    } catch {
      // A malformed shared link or expired browser storage should not affect the audit page.
    }
  }, [])

  useEffect(() => {
    if (!result) return
    try {
      const saved = JSON.parse(window.localStorage.getItem(`${auditChecklistPrefix}${auditKey(result.url)}`) ?? "{}")
      setCompletedChecklistItems(typeof saved === "object" && saved !== null ? saved as Record<string, boolean> : {})
    } catch {
      setCompletedChecklistItems({})
    }
  }, [result?.url])

  const handleAudit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAuditState("loading")
    setIsSharedReport(false)
    setCompletionNotice(false)
    setAuditError("")
    setLeadState("idle")
    setLeadError("")

    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, competitorUrl }),
      })
      const data = await response.json()

      if (!response.ok) throw new Error(data.error || "We could not complete the audit. Please try again.")

      saveAudit(data)
      setEmail("")
      setTurnstileToken("")
      setAuditState("idle")
      setCompletionNotice(true)
      window.setTimeout(() => resultSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150)
    } catch (error) {
      setResult(null)
      setAuditError(error instanceof Error ? error.message : "We could not complete the audit. Please try again.")
      setAuditState("error")
    }
  }

  const handleLead = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!result) return

    if (!turnstileToken) {
      setLeadState("error")
      setLeadError("Please complete the security check before sending your report.")
      return
    }

    setLeadState("sending")
    setLeadError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Free audit visitor",
          email,
          service: "Something else",
          message: `Free website audit requested for ${result.url}. ${result.source === "pagespeed" ? `Performance score: ${result.performance}.` : `Direct availability check: HTTP ${result.status}, response time: ${result.loadTime}ms.`} SEO score: ${result.seo}.`,
          audit: {
            url: result.url,
            source: result.source,
            performance: result.performance,
            seo: result.seo,
            status: result.status,
            loadTime: result.loadTime,
            findings: result.findings ?? [],
            checks: result.checks ?? [],
            conversion: result.conversion ?? [],
            competitor: result.competitor,
          },
          businessGoal,
          reAuditFollowUp: requestReauditFollowUp,
          leadType: "Audit",
          leadSource: "Free audit",
          marketingConsent,
          turnstileToken,
        }),
      })
      const data = await response.json()

      if (!response.ok) throw new Error(data.error || "We could not send your report. Please try again.")

      setLeadState("success")
    } catch (error) {
      setLeadState("error")
      setLeadError(error instanceof Error ? error.message : "We could not send your report. Please try again.")
    }
  }

  const handleTurnstileVerify = useCallback((token: string) => setTurnstileToken(token), [])
  const handleTurnstileExpire = useCallback(() => setTurnstileToken(""), [])
  const isAuditing = auditState === "loading"
  const isSending = leadState === "sending"

  const downloadReport = () => {
    if (!result) return
    const lines = [
      "Website audit report",
      `Website: ${result.url}`,
      result.source === "pagespeed" ? `Mobile performance: ${result.performance}/100` : `Website response: HTTP ${result.status} in ${result.loadTime}ms`,
      `SEO essentials: ${result.seo}/100`,
      ...(result.competitor ? ["", "Competitor comparison:", `Competitor: ${result.competitor.url}`, `Your mobile performance: ${result.performance ?? "Not available"}/100 | Competitor: ${result.competitor.performance}/100`, `Your SEO: ${result.seo}/100 | Competitor: ${result.competitor.seo}/100`] : []),
      "",
      "Priority improvements:",
      ...(result.findings?.map((finding) => `- ${finding.title}: ${finding.action}`) ?? ["- No major automated issues were flagged."]),
      "",
      "Website health checks:",
      ...(result.checks?.map((check) => `- ${check.label}: ${check.status === "pass" ? "Looks good" : check.detail}`) ?? []),
    ]
    const file = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })
    const fileUrl = URL.createObjectURL(file)
    const link = document.createElement("a")
    link.href = fileUrl
    link.download = "website-audit-report.txt"
    link.click()
    URL.revokeObjectURL(fileUrl)
  }

  const downloadPdfReport = () => {
    if (!result) return
    const sanitise = (value: string) => value.normalize("NFKD").replace(/[^\x20-\x7E]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")
    const colour = (hex: string) => `${parseInt(hex.slice(1, 3), 16) / 255} ${parseInt(hex.slice(3, 5), 16) / 255} ${parseInt(hex.slice(5, 7), 16) / 255}`
    const text = (value: string, x: number, y: number, size = 10, hex = "#10233f", bold = false) => `${colour(hex)} rg BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${y} Td (${sanitise(value)}) Tj ET`
    const box = (x: number, y: number, width: number, height: number, hex: string) => `${colour(hex)} rg ${x} ${y} ${width} ${height} re f`
    const border = (x: number, y: number, width: number, height: number, hex: string) => `${colour(hex)} RG 0.7 w ${x} ${y} ${width} ${height} re S`
    const wrap = (value: string, length = 74) => {
      const words = sanitise(value).split(/\s+/)
      const lines: string[] = []
      let line = ""
      for (const word of words) {
        if ((line ? `${line} ${word}` : word).length > length) { if (line) lines.push(line); line = word } else line = line ? `${line} ${word}` : word
      }
      if (line) lines.push(line)
      return lines
    }
    const pages: string[][] = []
    let commands: string[] = []
    let y = 0
    const startPage = () => {
      commands = [box(0, 0, 612, 792, "#ffffff"), box(0, 702, 612, 90, "#081426"), text("LEON ISLAM", 48, 756, 11, "#7dd3fc", true), text("Website audit report", 48, 728, 22, "#ffffff", true), text(`Page ${pages.length + 1}`, 510, 756, 9, "#cbd5e1")]
      y = 670
    }
    const finishPage = () => { commands.push(text("leonislam.com  |  Automated public-page snapshot", 48, 34, 8, "#64748b")); pages.push(commands) }
    const nextPage = () => { finishPage(); startPage() }
    const ensure = (height: number) => { if (y - height < 62) nextPage() }
    const section = (label: string) => { ensure(34); commands.push(text(label.toUpperCase(), 48, y, 9, "#0369a1", true)); y -= 22 }
    const paragraph = (value: string, size = 10, hex = "#475569", bold = false) => { const lines = wrap(value); ensure(lines.length * 14 + 8); lines.forEach((line) => { commands.push(text(line, 48, y, size, hex, bold)); y -= 14 }); y -= 6 }
    const scoreColour = (score: number) => score >= 90 ? "#059669" : score >= 50 ? "#d97706" : "#dc2626"

    startPage()
    commands.push(text(result.url, 48, y, 11, "#475569"), text(`Generated ${new Date().toLocaleDateString()}`, 48, y - 18, 9, "#64748b"))
    y -= 58
    const performanceValue = result.source === "pagespeed" ? result.performance ?? 0 : result.status ?? 0
    const scoreCards = [{ label: result.source === "pagespeed" ? "MOBILE PERFORMANCE" : "WEBSITE RESPONSE", value: result.source === "pagespeed" ? `${performanceValue}/100` : `HTTP ${performanceValue}`, detail: result.source === "pagespeed" ? "Mobile visitor experience" : `Reached in ${result.loadTime ?? "-"} ms`, score: result.source === "pagespeed" ? performanceValue : 100 }, { label: "SEO ESSENTIALS", value: `${result.seo}/100`, detail: "Search visibility basics", score: result.seo }]
    scoreCards.forEach((card, index) => { const x = 48 + index * 260; commands.push(box(x, y - 112, 238, 112, "#f8fafc"), border(x, y - 112, 238, 112, "#dbe6ef"), text(card.label, x + 16, y - 24, 8, "#64748b", true), text(card.value, x + 16, y - 62, 25, "#10233f", true), text(card.detail, x + 16, y - 84, 9, "#64748b"), box(x + 16, y - 101, 202, 5, "#e2e8f0"), box(x + 16, y - 101, Math.max(8, 202 * card.score / 100), 5, scoreColour(card.score))) })
    y -= 142
    if (result.metrics?.length) {
      commands.push(text("MOBILE EXPERIENCE METRICS", 48, y, 9, "#0369a1", true))
      y -= 15
      result.metrics.slice(0, 3).forEach((metric, index) => { const x = 48 + index * 174; commands.push(box(x, y - 48, 160, 48, "#eff6ff"), border(x, y - 48, 160, 48, "#bfdbfe"), text(metric.label.toUpperCase(), x + 12, y - 17, 7, "#475569", true), text(metric.value, x + 12, y - 36, 13, "#10233f", true)) })
      y -= 70
    }
    const priority = getAuditPriority(result)
    commands.push(box(48, y - 72, 516, 72, priority.score >= 7 ? "#fff1f2" : priority.score >= 4 ? "#fffbeb" : "#f0fdf4"), border(48, y - 72, 516, 72, priority.score >= 7 ? "#fecdd3" : priority.score >= 4 ? "#fde68a" : "#bbf7d0"), text("AUDIT PRIORITY", 64, y - 22, 8, "#64748b", true), text(`${priority.label} - ${priority.score}/10`, 64, y - 47, 16, "#10233f", true))
    y -= 102
    section("Priority improvements")
    const findings = result.findings?.length ? result.findings : [{ title: "No major automated issues were flagged", detail: "The automated checks did not find a major blocker.", action: "Keep the main offer clear, fast, and easy to act on.", category: "Technical" as const, priority: "low" as const }]
    findings.forEach((finding) => {
      const titleLines = wrap(finding.title, 62)
      const actionLines = wrap(finding.action, 66)
      const height = 46 + titleLines.length * 14 + actionLines.length * 13
      ensure(height + 14)
      const bottom = y - height
      const accent = finding.priority === "high" ? "#dc2626" : finding.priority === "medium" ? "#d97706" : "#0284c7"
      const tint = finding.priority === "high" ? "#fff7f7" : finding.priority === "medium" ? "#fffbeb" : "#f0f9ff"
      commands.push(box(48, bottom, 516, height, tint), border(48, bottom, 516, height, finding.priority === "high" ? "#fecaca" : finding.priority === "medium" ? "#fde68a" : "#bae6fd"), box(48, bottom, 7, height, accent), box(66, y - 24, 68, 15, accent), text(finding.priority.toUpperCase(), 73, y - 19, 7, "#ffffff", true))
      titleLines.forEach((line, index) => commands.push(text(line, 66, y - 43 - index * 14, 11, "#10233f", true)))
      const actionY = y - 50 - titleLines.length * 14
      commands.push(text("RECOMMENDED FIX", 66, actionY, 8, "#0369a1", true))
      actionLines.forEach((line, index) => commands.push(text(line, 66, actionY - 15 - index * 13, 9, "#475569")))
      y -= height + 14
    })
    section("Website health checks")
    ;(result.checks ?? []).forEach((check) => {
      const detailLines = wrap(check.status === "pass" ? "Looks good in this automated check." : check.detail, 65)
      const height = 34 + detailLines.length * 13
      ensure(height + 10)
      const bottom = y - height
      const accent = check.status === "pass" ? "#059669" : "#d97706"
      commands.push(box(48, bottom, 516, height, "#f8fafc"), border(48, bottom, 516, height, "#dbe6ef"), box(48, bottom, 6, height, accent), text(check.status === "pass" ? "PASS" : "ATTENTION", 66, y - 18, 8, accent, true), text(check.label, 142, y - 18, 10, "#10233f", true))
      detailLines.forEach((line, index) => commands.push(text(line, 66, y - 36 - index * 13, 9, "#475569")))
      y -= height + 10
    })
    if (result.competitor) { section("Competitor comparison"); paragraph(`Compared website: ${result.competitor.url}`, 10, "#334155", true); paragraph(`Mobile performance: you ${result.performance ?? "not available"}/100 vs competitor ${result.competitor.performance}/100. SEO essentials: you ${result.seo}/100 vs competitor ${result.competitor.seo}/100.`) }
    section("Recommended next step")
    paragraph("Use the priority action plan to make the most important fixes first, test the visitor journey on a phone, then run a fresh audit to compare the result.", 10, "#334155")
    finishPage()

    const pageIds = pages.map((_, index) => 5 + index * 2)
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
      ...pages.flatMap((page, index) => {
        const content = page.join("\n")
        return [
          `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${pageIds[index] + 1} 0 R >>`,
          `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
        ]
      }),
    ]
    let pdf = "%PDF-1.4\n"
    const offsets = [0]
    objects.forEach((object, index) => {
      offsets.push(pdf.length)
      pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
    })
    const xrefOffset = pdf.length
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n `).join("\n")}\ntrailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`
    const fileUrl = URL.createObjectURL(new Blob([pdf], { type: "application/pdf" }))
    const link = document.createElement("a")
    link.href = fileUrl
    link.download = "website-audit-report.pdf"
    link.click()
    URL.revokeObjectURL(fileUrl)
  }

  const shareReport = async () => {
    if (!result) return
    try {
      const report = encodeURIComponent(btoa(encodeURIComponent(JSON.stringify(result))))
      await navigator.clipboard.writeText(`${window.location.origin}/free-audit?report=${report}`)
      setShareMessage("Share link copied")
    } catch {
      setShareMessage("Unable to copy the share link")
    }
  }

  const resultSavedAt = result?.savedAt
  const previousAudit = result && resultSavedAt ? recentAudits.find((audit) => auditKey(audit.url) === auditKey(result.url) && audit.savedAt && new Date(audit.savedAt).getTime() < new Date(resultSavedAt).getTime()) : undefined
  const actionPlan = result ? buildActionPlan(result) : null
  const mobileChecks = result?.checks?.filter((check) => mobileCheckLabels.includes(check.label)) ?? []
  const auditPriority = result ? getAuditPriority(result) : null
  const opportunitySignals = result ? buildOpportunitySignals(result) : []
  const serviceRecommendation = result ? buildServiceRecommendation(result, businessGoal) : null
  const checklistItems = actionPlan ? [...actionPlan.urgent, ...actionPlan.next].filter((item, index, items) => items.findIndex((candidate) => candidate.title === item.title) === index).slice(0, 4) : []
  const completedChecklistCount = checklistItems.filter((item) => completedChecklistItems[item.title]).length
  const toggleChecklistItem = (title: string) => {
    if (!result) return
    setCompletedChecklistItems((current) => {
      const next = { ...current, [title]: !current[title] }
      window.localStorage.setItem(`${auditChecklistPrefix}${auditKey(result.url)}`, JSON.stringify(next))
      return next
    })
  }
  const savedAudits = recentAudits.slice(0, 8)
  const sameSiteHistory = result ? savedAudits.filter((audit) => auditKey(audit.url) === auditKey(result.url)) : []
  const earlierSiteAudit = sameSiteHistory.find((audit) => audit.savedAt && audit.savedAt !== result?.savedAt)
  const performanceTrend = result?.source === "pagespeed" && earlierSiteAudit?.performance !== undefined ? changeLabel(result.performance ?? 0, earlierSiteAudit.performance) : null
  const seoTrend = result && earlierSiteAudit ? changeLabel(result.seo, earlierSiteAudit.seo) : null

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#04121f] pb-24 text-slate-50 xl:pb-0">
      <div className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 pt-5 sm:px-8">
        <a href="/" className="text-xl font-black tracking-tight">LEON<span className="text-amber-400">.</span>ISLAM</a>
        <MobileMenu accent="#0284c7" accent2="#f59e0b" />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(56,189,248,.3) 1.5px, transparent 0)", backgroundSize: "34px 34px" }} />
      <div data-audit-orb className="pointer-events-none absolute -left-40 -top-40 h-[480px] w-[480px] rounded-full bg-sky-600/30 blur-[130px]" />
      <div data-audit-orb className="pointer-events-none absolute -right-48 top-[520px] h-[520px] w-[520px] rounded-full bg-amber-500/20 blur-[140px]" />
      <div data-audit-orb className="pointer-events-none absolute -left-48 bottom-0 h-[440px] w-[440px] rounded-full bg-emerald-500/20 blur-[140px]" />
      <div className="border-b border-white/10 bg-[#04121f]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="text-sm font-bold tracking-tight text-white">Leon Islam</a>
          <a href="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition hover:text-sky-300">
            <ChevronLeft className="size-4" /> Back to site
          </a>
        </div>
      </div>

      <section className="relative overflow-hidden px-5 pb-14 pt-14 sm:px-8 sm:pt-20">
        <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,.35),transparent_65%)]" />
        <div className="mx-auto max-w-3xl text-center">
          <p data-audit-hero className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sky-200">
            <Zap className="size-3.5 fill-current" /> Free instant check
          </p>
          <h1 data-audit-hero className="mt-6 text-balance text-4xl font-black tracking-tight text-white sm:text-6xl">See what is holding <span className="bg-gradient-to-r from-sky-300 via-amber-300 to-emerald-300 bg-clip-text text-transparent">your website</span> back.</h1>
          <p data-audit-hero className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-300 sm:text-lg">Get a quick, mobile-first view of your website&apos;s performance and SEO health — powered by Google PageSpeed Insights.</p>
        </div>

        <div data-audit-hero className="relative mx-auto mt-2 max-w-[280px]">
            <div className="absolute inset-8 rounded-full bg-sky-500/30 blur-[60px]" />
            <PageMascot kind="browser" />
          </div>
          <div data-audit-hero className="mt-2 flex flex-wrap justify-center gap-3">
            <span data-audit-float className="rounded-2xl border border-sky-300/30 bg-sky-400/10 px-4 py-2 text-sm font-bold text-sky-200">⚡ Mobile-first scores</span>
            <span data-audit-float className="rounded-2xl border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-200">🔍 SEO health</span>
            <span data-audit-float className="rounded-2xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-2 text-sm font-bold text-emerald-200">🔒 Private by design</span>
          </div>
          <form id="audit-form" onSubmit={handleAudit} data-audit-hero className="mx-auto mt-8 max-w-2xl rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:flex sm:flex-wrap sm:gap-3">
          <label className="sr-only" htmlFor="website-url">Website address</label>
          <input id="website-url" type="url" required value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://yourwebsite.com" className="min-h-12 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 text-base text-white outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-400/30" />
          <button type="submit" disabled={isAuditing} className="mt-3 inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-amber-500 px-5 font-bold text-white shadow-lg shadow-sky-600/30 transition hover:-translate-y-0.5 hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70 sm:mt-0 sm:w-auto">
            {isAuditing ? "Checking site…" : "Run free audit"}
            {!isAuditing && <ArrowRight className="size-4" />}
          </button>
          <label className="block w-full text-left" htmlFor="competitor-url"><span className="text-xs font-semibold text-slate-300">Optional: compare one competitor</span><input id="competitor-url" type="url" value={competitorUrl} onChange={(event) => setCompetitorUrl(event.target.value)} placeholder="https://competitor.com" className="mt-1 min-h-11 w-full rounded-xl border border-white/10 bg-[#04121f] px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-400/30" /></label>
        </form>
        {auditError && <p role="alert" className="mx-auto mt-4 max-w-2xl rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">{auditError}</p>}
        {completionNotice && result ? <div role="status" className="mx-auto mt-4 flex max-w-2xl flex-col items-center gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4 text-center shadow-sm sm:flex-row sm:text-left"><span className="rounded-full bg-emerald-400/100 p-2 text-white"><CircleCheck className="size-5" /></span><div className="flex-1"><p className="font-bold text-emerald-100">Your audit is complete.</p><p className="mt-1 text-sm text-emerald-200">Your personalised report is ready just below, including scores, issues, and recommended next steps.</p></div><button type="button" onClick={() => resultSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">View report <ArrowRight className="size-4" /></button></div> : null}
        <p className="mt-4 text-center text-xs text-slate-400">No account required. We only check the public URL you enter.</p>
      </section>

      <section className="border-y border-white/10 bg-white/[0.06] px-5 py-10 sm:px-8">
        <div className="mx-auto grid max-w-4xl gap-7 text-center sm:grid-cols-3 sm:text-left">
          {[
            [Gauge, "Mobile-first scores", "Performance measured as a visitor experiences it on mobile."],
            [Search, "Essential SEO signal", "A focused snapshot of page discoverability basics."],
            [LockKeyhole, "Private by design", "Your email is only used if you ask us to send your report."],
          ].map(([Icon, title, description]) => {
            const FeatureIcon = Icon as typeof Gauge
            return <div key={title as string}><FeatureIcon className="mx-auto size-5 text-sky-300 sm:mx-0" /><h2 className="mt-3 font-semibold text-white">{title as string}</h2><p className="mt-1 text-sm leading-6 text-slate-400">{description as string}</p></div>
          })}
        </div>
      </section>

      {result && (
        <section ref={resultSectionRef} aria-live="polite" tabIndex={-1} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 px-5 py-14 duration-700 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-4xl">
            {isSharedReport ? <section className="mb-7 rounded-2xl border border-violet-400/30 bg-violet-400/10 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-violet-300">Shared website audit</p><h2 className="mt-2 text-xl font-bold text-white">A colleague shared this public audit snapshot with you.</h2><p className="mt-2 text-sm leading-6 text-slate-300">It contains website scores and public-page findings only—no email address or private lead details are included.</p></div><a href="/free-audit" className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 sm:mt-0">Run your own audit <ArrowRight className="size-4" /></a></section> : null}
            <div className="flex flex-col gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-emerald-300"><CircleCheck className="size-4" />Report ready</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">Your website audit is ready.</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:justify-end"><p className="max-w-64 truncate text-sm text-slate-400" title={result.url}>{result.url}</p><button type="button" onClick={downloadPdfReport} className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-800"><Download className="size-4" />PDF report</button><button type="button" onClick={downloadReport} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-300 hover:bg-sky-400/10"><Download className="size-4" />Text</button><button type="button" onClick={shareReport} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-sky-300 hover:bg-sky-400/10"><Copy className="size-4" />Share</button></div>
            </div>
            {shareMessage && <p role="status" className="mt-3 text-sm font-medium text-emerald-300">{shareMessage}</p>}

            {result.source === "pagespeed" ? (
              <>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <ScoreCard label="Performance" score={result.performance ?? 0} detail="How quickly your page loads and responds on a mobile connection." icon={<Gauge className="size-4" />} />
                  <ScoreCard label="SEO" score={result.seo} detail="Fundamental checks that help search engines understand your page." icon={<Search className="size-4" />} />
                </div>
                {result.metrics?.length ? <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">{result.metrics.map((metric) => <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.06] p-4 text-center shadow-sm"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{metric.label}</p><p className="mt-2 text-lg font-bold text-white">{metric.value}</p></div>)}</div> : null}
                <p className="mt-5 text-sm text-slate-400">Scores are from Google PageSpeed Insights. A score of 90 or above is generally considered strong.</p>
              </>
            ) : (
              <>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-4"><div><div className="flex items-center gap-2 text-sm font-semibold text-slate-200"><span className="text-sky-300"><Gauge className="size-4" /></span>Website response</div><p className="mt-2 text-sm leading-6 text-slate-400">Direct check of the public website when Google PageSpeed cannot run.</p></div><span className="text-3xl font-bold tracking-tight text-white">{result.status}</span></div>
                    <p className="mt-5 text-sm font-medium text-emerald-300">Reached in {result.loadTime} ms</p>
                  </article>
                  <ScoreCard label="SEO essentials" score={result.seo} detail="Checks for title, description, viewport, language, canonical URL, and main heading." icon={<Search className="size-4" />} />
                </div>
                <p className="mt-5 rounded-xl border border-sky-400/30 bg-sky-400/10 px-4 py-3 text-sm leading-6 text-sky-100">{result.notice}</p>
              </>
            )}

            {auditPriority ? <section className={`mt-7 rounded-2xl border p-5 ${auditPriority.tone}`}><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[.16em]">Audit priority</p><h3 className="mt-2 text-2xl font-bold text-white">{auditPriority.label}</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-200">{auditPriority.detail}</p></div><div className="rounded-2xl bg-white/[0.06] px-5 py-4 text-center shadow-sm"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">Priority score</p><p className="mt-1 text-3xl font-bold text-white">{auditPriority.score}<span className="text-base text-slate-400">/10</span></p></div></div></section> : null}

            {result.competitor ? <section className="mt-8 rounded-2xl border border-violet-400/30 bg-violet-400/10 p-5"><p className="text-sm font-bold uppercase tracking-[.16em] text-violet-300">Competitor comparison</p><h3 className="mt-2 text-xl font-bold text-white">See how the public mobile scores compare</h3><p className="mt-1 truncate text-sm text-slate-300" title={result.competitor.url}>{result.competitor.url}</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">Mobile performance</p><p className="mt-2 text-lg font-bold text-white">You: {result.performance ?? "—"} <span className="text-slate-400">vs</span> Competitor: {result.competitor.performance}</p><p className="mt-1 text-sm text-slate-300">{(result.performance ?? 0) >= result.competitor.performance ? "Your site is matching or ahead on this score." : `Opportunity: ${result.competitor.performance - (result.performance ?? 0)} points behind.`}</p></div><div className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">SEO essentials</p><p className="mt-2 text-lg font-bold text-white">You: {result.seo} <span className="text-slate-400">vs</span> Competitor: {result.competitor.seo}</p><p className="mt-1 text-sm text-slate-300">{result.seo >= result.competitor.seo ? "Your site is matching or ahead on this score." : `Opportunity: ${result.competitor.seo - result.seo} points behind.`}</p></div></div></section> : null}

            <section className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5"><p className="text-sm font-bold uppercase tracking-[.16em] text-emerald-300">Business opportunity</p><h3 className="mt-2 text-xl font-bold text-white">Where improvements could help the most</h3><p className="mt-1 text-sm leading-6 text-slate-300">These are practical impact signals from the automated checks—not a forecast of leads, sales, or revenue.</p><div className="mt-4 grid gap-3 lg:grid-cols-3">{opportunitySignals.map((signal) => <div key={signal.title} className="rounded-xl bg-white/[0.06] p-4"><p className="font-semibold text-white">{signal.title}</p><p className="mt-2 text-sm leading-6 text-slate-300">{signal.detail}</p></div>)}</div></section>

            {serviceRecommendation ? <section className="mt-8 rounded-2xl bg-sky-600 p-6 text-white"><p className="text-sm font-bold uppercase tracking-[.16em] text-sky-300">Recommended support</p><h3 className="mt-2 text-2xl font-bold">{serviceRecommendation.title}</h3><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{serviceRecommendation.detail}</p><div className="mt-5 flex flex-wrap gap-3"><BookingLink placement="free_audit" bookingDetails={serviceRecommendation.bookingDetails} className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400/10"><CalendarDays className="size-4" />Book a free review</BookingLink><a href="/services/website-management" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.06]/10">See support options <ArrowRight className="size-4" /></a></div></section> : null}

            {mobileChecks.length ? <section className="mt-8 rounded-2xl border border-sky-400/30 bg-sky-400/10 p-5"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-sky-300">Mobile usability</p><h3 className="mt-2 text-xl font-bold text-white">How the site behaves on a phone</h3><p className="mt-1 text-sm leading-6 text-slate-300">These checks focus on whether visitors can read, tap, and view the page comfortably on a small screen.</p></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{mobileChecks.map((check) => <div key={check.label} className="rounded-xl bg-white/[0.06] p-4"><div className="flex items-center gap-2 text-sm font-semibold text-white">{check.status === "pass" ? <Check className="size-4 text-emerald-600" /> : <X className="size-4 text-amber-600" />}{check.label}</div><p className="mt-2 text-sm leading-6 text-slate-300">{check.status === "pass" ? "Looks good in this automated check." : check.detail}</p></div>)}</div></section> : null}

            {previousAudit ? <section className="mt-8 rounded-2xl border border-sky-400/30 bg-sky-400/10 p-5"><div className="flex items-center gap-2"><Gauge className="size-5 text-sky-300" /><h3 className="font-bold text-white">Improvement since your previous check</h3></div><p className="mt-1 text-sm text-slate-300">Compared with the saved audit from {previousAudit.savedAt ? new Date(previousAudit.savedAt).toLocaleDateString() : "an earlier visit"}.</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{result.source === "pagespeed" && previousAudit.performance !== undefined ? <div className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Performance</p><p className="mt-2 text-xl font-bold text-white">{result.performance}/100</p><p className={`mt-1 text-sm font-semibold ${changeLabel(result.performance ?? 0, previousAudit.performance).tone}`}>{changeLabel(result.performance ?? 0, previousAudit.performance).text}</p></div> : null}<div className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">SEO</p><p className="mt-2 text-xl font-bold text-white">{result.seo}/100</p><p className={`mt-1 text-sm font-semibold ${changeLabel(result.seo, previousAudit.seo).tone}`}>{changeLabel(result.seo, previousAudit.seo).text}</p></div><div className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Health issues</p><p className="mt-2 text-xl font-bold text-white">{attentionCount(result)}</p><p className={`mt-1 text-sm font-semibold ${changeLabel(attentionCount(result), attentionCount(previousAudit), true).tone}`}>{changeLabel(attentionCount(result), attentionCount(previousAudit), true).text}</p></div></div></section> : null}

            {result.conversion?.length ? <section className="mt-8 rounded-2xl border border-violet-400/30 bg-violet-400/10 p-5"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-violet-300">Conversion snapshot</p><h3 className="mt-2 text-xl font-bold text-white">How easy is it for a visitor to take the next step?</h3><p className="mt-1 text-sm leading-6 text-slate-300">This is an automated check of public page signals, not a full user test.</p></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{result.conversion.map((check) => <div key={check.label} className="rounded-xl bg-white/[0.06] p-4"><div className="flex items-center gap-2 text-sm font-semibold text-white">{check.status === "pass" ? <Check className="size-4 text-emerald-600" /> : <X className="size-4 text-violet-300" />}{check.label}</div><p className="mt-2 text-sm leading-6 text-slate-300">{check.status === "pass" ? "This signal is present in the page markup." : check.detail}</p></div>)}</div></section> : null}

            {actionPlan ? <section className="mt-8"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-sky-300">Your next steps</p><h3 className="mt-2 text-2xl font-bold tracking-tight text-white">A practical action plan</h3><p className="mt-2 text-sm leading-6 text-slate-300">Start with the items that remove the biggest visitor or search barrier, then work through the next layer.</p></div><div className="mt-5 grid gap-4 lg:grid-cols-3">{[{ title: "Fix this week", items: actionPlan.urgent, tone: "border-rose-400/30 bg-rose-400/10", empty: "No urgent automated issues were found. Keep the main page clear and fast." }, { title: "Improve next", items: actionPlan.next, tone: "border-amber-400/30 bg-amber-400/10", empty: "Use this time to strengthen your service message, proof, and calls to action." }, { title: "Keep monitoring", items: actionPlan.monitor, tone: "border-sky-400/30 bg-sky-400/10", empty: "Recheck the site after meaningful changes." }].map((column) => <div key={column.title} className={`rounded-2xl border p-5 ${column.tone}`}><h4 className="font-bold text-white">{column.title}</h4><div className="mt-4 space-y-4">{column.items.length ? column.items.map((item) => <div key={`${column.title}-${item.title}`}><p className="text-sm font-semibold text-white">{item.title}</p><p className="mt-1 text-sm leading-6 text-slate-300">{item.detail}</p></div>) : <p className="text-sm leading-6 text-slate-300">{column.empty}</p>}</div></div>)}</div></section> : null}

            {checklistItems.length ? <section className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-emerald-300">Improvement checklist</p><h3 className="mt-2 text-xl font-bold text-white">Track the fixes you complete</h3><p className="mt-1 text-sm leading-6 text-slate-300">{completedChecklistCount} of {checklistItems.length} priority actions marked complete. This progress is saved privately in this browser.</p></div><span className="rounded-full bg-white/[0.06] px-3 py-1 text-sm font-semibold text-emerald-200">{Math.round((completedChecklistCount / checklistItems.length) * 100)}% complete</span></div><div className="mt-4 space-y-3">{checklistItems.map((item) => <label key={item.title} className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/[0.06] p-4 transition hover:bg-emerald-400/10"><input type="checkbox" checked={Boolean(completedChecklistItems[item.title])} onChange={() => toggleChecklistItem(item.title)} className="mt-1 size-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" /><span><span className={`font-semibold ${completedChecklistItems[item.title] ? "text-slate-400 line-through" : "text-white"}`}>{item.title}</span><span className="mt-1 block text-sm leading-6 text-slate-300">{item.detail}</span></span></label>)}</div></section> : null}

            <section className="mt-8 rounded-2xl border border-sky-400/30 bg-sky-400/10 p-5"><p className="text-sm font-bold uppercase tracking-[.16em] text-sky-300">Before you re-audit</p><h3 className="mt-2 text-xl font-bold text-white">Make the next comparison count</h3><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Publish the changes", "Make sure updates are live on the public URL, not only in a preview or staging site."], ["Test the visitor journey", "On a phone, check the main message, call to action, contact path, and booking flow yourself."], ["Give changes time", "After a major release, allow caches and PageSpeed data time to refresh before comparing scores."]].map(([title, detail], index) => <div key={title} className="rounded-xl bg-white/[0.06] p-4"><p className="text-xs font-bold uppercase tracking-wide text-sky-300">Step {index + 1}</p><p className="mt-2 font-semibold text-white">{title}</p><p className="mt-1 text-sm leading-6 text-slate-300">{detail}</p></div>)}</div><a href="#audit-form" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-800">Run a fresh audit <ArrowRight className="size-4" /></a></section>

            {result.checks?.length ? <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-sm"><div className="flex items-center gap-2"><ShieldCheck className="size-5 text-sky-300" /><h3 className="font-bold text-white">Website health checks</h3></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{result.checks.map((check) => <div key={check.label} className="rounded-xl bg-[#04121f] p-3"><div className="flex items-center gap-2 text-sm font-semibold text-slate-50">{check.status === "pass" ? <Check className="size-4 text-emerald-600" /> : <X className="size-4 text-amber-600" />}{check.label}</div><p className="mt-1 text-xs leading-5 text-slate-400">{check.status === "pass" ? "Looks good in this check." : check.detail}</p></div>)}</div></div> : null}

            <div className="mt-7">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-sky-100 p-2 text-sky-200"><CircleAlert className="size-5" /></div>
                <div>
                  <h3 className="font-bold text-white">Priority improvements</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">These are the clearest issues found in this automated snapshot. They are practical starting points, not a substitute for a full manual review.</p>
                </div>
              </div>
              {result.findings?.length ? (
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {result.findings.map((finding) => (
                    <article key={`${finding.category}-${finding.title}`} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-sm">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-bold uppercase tracking-[.12em] text-sky-300">{finding.category}</span>
                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${finding.priority === "high" ? "bg-rose-400/10 text-rose-700" : "bg-amber-400/10 text-amber-200"}`}>{finding.priority} priority</span>
                      </div>
                      <h4 className="mt-3 font-bold text-white">{finding.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{finding.detail}</p>
                      <div className="mt-4 flex gap-2 border-t border-slate-100 pt-4 text-sm leading-6 text-slate-200"><Wrench className="mt-1 size-4 shrink-0 text-sky-300" />{finding.action}</div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 text-sm leading-6 text-emerald-900"><Check className="mr-2 inline size-4" />No major automated issues were flagged in this snapshot. A manual review can still uncover conversion, content, and user-journey improvements.</div>
              )}
            </div>

            <div className="mt-10 rounded-3xl bg-sky-600 p-6 text-white shadow-xl shadow-slate-900/15 sm:p-9">
              {leadState === "success" ? (
                <div className="max-w-xl py-2">
                  <CircleCheck className="size-9 text-emerald-400" />
                  <h3 className="mt-4 text-2xl font-bold">Your detailed report has been accepted for delivery.</h3>
                  <p className="mt-2 leading-7 text-slate-300">Check your inbox, Promotions, and Spam folders for the scores, issues found, and practical improvement ideas for your website.</p>
                  {requestReauditFollowUp && <p className="mt-2 text-sm leading-6 text-emerald-300">Your 30-day re-audit follow-up request has also been recorded.</p>}
                  <BookingLink placement="free_audit" bookingDetails={`Website audit: ${result.url}`} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400/10"><CalendarDays className="size-4" />Book a free audit review</BookingLink>
                </div>
              ) : (
                <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">What&apos;s next</p>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight">Want the practical next steps?</h3>
                    <p className="mt-3 leading-7 text-slate-300">Email yourself a clearer report with the issues found, SEO and content opportunities, plus ideas to improve trust and conversions.</p>
                    <ul className="mt-5 space-y-2 text-sm text-slate-300">
                      {["A copy of your scores", "A human review of the biggest opportunities", "No spam — just relevant follow-up"].map((item) => <li key={item} className="flex items-center gap-2"><Check className="size-4 text-emerald-400" />{item}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <BookingLink placement="free_audit" bookingDetails={`Website audit: ${result.url}`} className="inline-flex items-center gap-2 rounded-xl border border-sky-300/50 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.06]/10"><CalendarDays className="size-4" />Book a free 20-minute review</BookingLink>
                  <form onSubmit={handleLead} className="rounded-2xl bg-white/[0.06] p-5 text-slate-50 sm:p-6">
                    <label htmlFor="audit-email" className="text-sm font-semibold">Your email address</label>
                    <input id="audit-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className="mt-2 min-h-12 w-full rounded-xl border border-white/10 px-4 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-400/30" />
                    <fieldset className="mt-5">
                      <legend className="flex items-center gap-2 text-sm font-semibold"><Target className="size-4 text-sky-300" />What would you most like to improve? <span className="font-normal text-slate-400">(optional)</span></legend>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {businessGoals.map((goal) => <button key={goal} type="button" onClick={() => setBusinessGoal(goal === businessGoal ? "" : goal)} className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition ${businessGoal === goal ? "border-sky-700 bg-sky-400/10 text-sky-100" : "border-white/10 text-slate-300 hover:border-sky-300 hover:bg-sky-400/10"}`} aria-pressed={businessGoal === goal}>{goal}</button>)}
                      </div>
                    </fieldset>
                    <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#04121f] p-3 text-sm leading-5 text-slate-200"><input type="checkbox" checked={requestReauditFollowUp} onChange={(event) => setRequestReauditFollowUp(event.target.checked)} className="mt-0.5 size-4 rounded border-slate-300 text-sky-300 focus:ring-sky-500" /><span><strong className="text-white">Request a 30-day re-audit follow-up</strong><br />Leon will have this request recorded with your audit lead so you can review progress after updates.</span></label>
                    <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#04121f] p-3 text-sm leading-5 text-slate-200"><input type="checkbox" checked={marketingConsent} onChange={(event) => setMarketingConsent(event.target.checked)} className="mt-0.5 size-4 rounded border-slate-300 text-sky-300 focus:ring-sky-500" /><span>Send me occasional helpful website and marketing tips. You can unsubscribe anytime.</span></label>
                    <div className="mt-4"><Turnstile siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} onVerify={handleTurnstileVerify} onExpire={handleTurnstileExpire} /></div>
                    {leadError && <p role="alert" className="mt-3 text-sm text-rose-700">{leadError}</p>}
                    <button type="submit" disabled={isSending} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-amber-500 px-5 font-bold text-white shadow-lg shadow-sky-600/30 transition hover:-translate-y-0.5 hover:scale-[1.03] disabled:cursor-wait disabled:opacity-70">
                      {isSending ? "Sending…" : "Send my report"} <ArrowRight className="size-4" />
                    </button>
                    <p className="mt-3 text-xs leading-5 text-slate-400">By sending, you agree to receive audit-related follow-up from Leon Islam. You can opt out at any time.</p>
                  </form>
                  </div>
                </div>
              )}
            </div>
            {recentAudits.length > 1 ? <section className="mt-10 rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-sm sm:p-7"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-[.16em] text-sky-300">Saved on this device</p><h3 className="mt-2 text-2xl font-bold text-white">Audit history dashboard</h3><p className="mt-2 text-sm text-slate-300">Review up to eight saved reports in this browser and track progress for the current website.</p></div><p className="text-xs text-slate-400">Private to this browser</p></div><div className="mt-5 grid gap-3 sm:grid-cols-3"><div className="rounded-xl bg-[#04121f] p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">Saved reports</p><p className="mt-2 text-2xl font-bold text-white">{savedAudits.length}</p></div><div className="rounded-xl bg-[#04121f] p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">Checks for this site</p><p className="mt-2 text-2xl font-bold text-white">{sameSiteHistory.length}</p></div><div className="rounded-xl bg-[#04121f] p-4"><p className="text-xs font-bold uppercase tracking-wide text-slate-400">Latest trend</p><p className="mt-2 text-sm font-semibold text-white">{performanceTrend ? `Performance: ${performanceTrend.text}` : seoTrend ? `SEO: ${seoTrend.text}` : "Run another audit to compare"}</p></div></div><div className="mt-6"><h4 className="font-bold text-white">Saved reports</h4><div className="mt-3 grid gap-3 sm:grid-cols-2">{savedAudits.map((audit) => { const isCurrent = audit.savedAt === result.savedAt && auditKey(audit.url) === auditKey(result.url); const issues = attentionCount(audit); return <button key={`${audit.url}-${audit.savedAt}`} type="button" onClick={() => { setResult(audit); setUrl(audit.url); window.scrollTo({ top: 0, behavior: "smooth" }) }} className={`rounded-xl border p-4 text-left transition ${isCurrent ? "border-sky-300 bg-sky-400/10" : "border-white/10 bg-white/[0.06] hover:border-sky-300 hover:bg-sky-400/10"}`}><div className="flex items-start justify-between gap-3"><p className="truncate text-sm font-semibold text-white">{audit.url}</p>{isCurrent && <span className="shrink-0 rounded-full bg-sky-100 px-2 py-1 text-xs font-semibold text-sky-200">Open</span>}</div><p className="mt-2 text-sm text-slate-300">{audit.source === "pagespeed" ? `Performance ${audit.performance}/100` : `HTTP ${audit.status}`} · SEO {audit.seo}/100</p><p className="mt-1 text-xs text-slate-400">{issues} health issue{issues === 1 ? "" : "s"} · {audit.savedAt ? new Date(audit.savedAt).toLocaleDateString() : "Saved report"}</p><p className="mt-3 text-xs font-semibold text-sky-300">{isCurrent ? "Viewing this report" : "Open saved report"}</p></button> })}</div></div></section> : null}
          </div>
        </section>
      )}
    </main>
  )
}
