export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyPhase {
  name: string;
  date: string;
  score: number | null;
  rating: string | null;
  headline: string;
  shipped: string[];
}

export interface CaseStudy {
  slug: string;
  client: string;
  clientHref?: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  updatedAt: string;
  authorSlug: string;
  authorName: string;
  authorUrl?: string;
  summary: string;
  industry: string;
  servicesDelivered: string[];
  durationDays: number;
  headlineMetrics: CaseStudyMetric[];
  phases: CaseStudyPhase[];
  keyLessons: string[];
  coverImage?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "angkor-digital-geo-uplift",
    client: "Angkor Digital",
    clientHref: "https://www.angkordigital.co/",
    title:
      "Lifting our own GEO score from 27 to 48 in two working sessions",
    subtitle:
      "How we applied our Foundation and Content methodology to angkordigital.co before asking any client to do the same.",
    publishedAt: "2026-04-21",
    updatedAt: "2026-04-21",
    authorSlug: "william-mallett",
    authorName: "William Mallett",
    authorUrl: "https://www.linkedin.com/in/william-mall/",
    industry: "Digital Agency",
    servicesDelivered: [
      "GEO Implementation: Foundation",
      "GEO Implementation: Content (partial)",
    ],
    durationDays: 3,
    summary:
      "Before selling GEO audits as a service, we ran our own methodology against angkordigital.co. Baseline: 27/100 (Critical). Two sessions and 14 atomic commits later: 48/100 (Poor, upper range) — a 78% relative improvement. This page documents what was broken, what we fixed, and what we left for Phase 2.",
    headlineMetrics: [
      { value: "27 → 48", label: "Composite GEO score (+21 pts, 78% relative uplift)" },
      { value: "+50", label: "Technical GEO (35 → 85) — largest single-category jump" },
      { value: "+20", label: "Schema & Structured Data (65 → 85)" },
      { value: "14", label: "Atomic, revertable commits across two PRs" },
      { value: "~8 hrs", label: "Total Claude Code execution time" },
      { value: "30 min", label: "Total human input time (Phase 1B intake only)" },
    ],
    phases: [
      {
        name: "Baseline",
        date: "2026-04-15",
        score: 27,
        rating: "Critical",
        headline:
          "Critical-rated across the board. The single biggest gap was that server-rendered HTML arrived in Khmer by default — AI crawlers saw Khmer-only body content when the bilingual team intended English to be the canonical locale.",
        shipped: [
          "Identified 18 numbered issues across six GEO categories",
          "Published the baseline audit with severity-classified findings",
          "Agreed a 3-tier automation classification (🟢 fully automatable, 🟡 hybrid, 🔴 human-gated)",
        ],
      },
      {
        name: "Phase 1A — Structural uplift",
        date: "2026-04-16",
        score: 43,
        rating: "Poor",
        headline:
          "Pure-automation tier: 10 atomic commits, zero human input. The single highest-leverage change was flipping the SSR default locale in LanguageContext.tsx from 'km' to 'en' — a one-line change that unlocked ~4 KB of body content to AI crawlers.",
        shipped: [
          "Server-rendered HomePage, blog post page, and ServicesSection (Server/Client split with use-client child components)",
          "Added public/llms.txt (Jeremy Howard AI discovery standard)",
          "Added explicit Allow directives for 11 AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, CCBot)",
          "BreadcrumbList component emitting JSON-LD, wired on internal pages",
          "WebSite schema added to root layout; restructured JSON-LD as @graph with cross-referenced @id entities",
          "html lang='en' + hreflang alternates (en, km, x-default)",
          "Per-page lastmod in sitemap via git commit time (fs.statSync fallback)",
          "BlogPosting + Person + WebPage schemas on all 3 blog posts",
          "Generated 1200×630 PNG OG image from existing SVG via rsvg-convert",
          "Fixed navigation: replaced #anchor fragments with /services/[slug] routes",
        ],
      },
      {
        name: "Phase 1B/1C — Data layer",
        date: "2026-04-21",
        score: 48,
        rating: "Poor (upper range)",
        headline:
          "Data-dependent tier: resolved three disqualifying trust failures that AI retrievers were penalising heavily. Unblocked by a 30-minute intake form covering NAP, stats decision, and testimonials decision.",
        shipped: [
          "Replaced placeholder contact data (+855 000 000 000 → real mobile; 123 Street 51 → actual Siem Reap address)",
          "Pivoted all 'Phnom Penh' references to 'Siem Reap' across 9 source files + llms.txt",
          "Expanded Organization schema to [Organization, ProfessionalService, LocalBusiness] with full PostalAddress, GeoCoordinates (13.38575, 103.85579), and OpeningHoursSpecification",
          "Removed Brooklyn Simmons + Jenny Wilson stock testimonials (91 lines deleted)",
          "Reconciled conflicting home (4.8k/12+/2.5k+/120+) and about (50+/30+/5+/100%) stats via src/lib/company-stats.ts single source of truth",
          "Added Service + OfferCatalog schema on all 9 service category pages with provider @id back to Organization",
        ],
      },
      {
        name: "Phase 2 — Content (in progress)",
        date: "2026-04-21",
        score: null,
        rating: null,
        headline:
          "Currently shipping as part of the GEO-agency pivot. Expected exit score 58-65. Shifts scope from generalist-agency support content to GEO-specific proof: FAQ blocks on GEO service pages, team page, case studies (starting with this one), published audit reports.",
        shipped: [
          "GEO-first positioning across homepage, navigation, metadata, llms.txt",
          "New geo-audit-and-implementation category with 4 sub-services (free audit, 97 USD report, Foundation retainer, Content retainer)",
          "45+ FAQ Q&As drafted across the GEO service category with FAQPage JSON-LD emission",
          "/geo-audit landing page with 3-field form + /api/audit server proxy to the cloned n8n pipeline",
          "/work/[slug] case study route (this page)",
        ],
      },
    ],
    keyLessons: [
      "Measure before fixing. The baseline audit was what made the 78% lift legible.",
      "SSR content is the single highest-leverage technical fix. The one-line locale default change in LanguageContext.tsx moved more of the needle than any schema addition.",
      "Trust failures compound. Placeholder NAP + fake testimonials + conflicting stats together drove E-E-A-T below 35. Resolving all three together (not one at a time) is what makes the score jump.",
      "Atomic commits let you revert with confidence. Every change in this case study sits on an individually revertable commit — your audit trail, and your bail-out option.",
      "Automation caps at about 85% of effort. The last 15% — business decisions about pricing, stats, testimonials, brand positioning — is irreducibly human. Plan intake for it, don't try to automate through it.",
    ],
    coverImage: "/og-image.png",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
