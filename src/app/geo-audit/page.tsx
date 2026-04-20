import { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import GeoAuditForm from "@/components/GeoAuditForm";

const siteUrl = "https://angkordigital.co";

export const metadata: Metadata = {
  title: "Free GEO Audit — How visible is your brand to AI?",
  description:
    "Free 2-3 minute Generative Engine Optimization audit. Measures how well ChatGPT, Claude, Perplexity, Gemini, and Bing Copilot can discover and cite your site. 0-100 score + quick wins emailed within 3 minutes.",
  alternates: { canonical: `${siteUrl}/geo-audit` },
  openGraph: {
    title: "Free GEO Audit — How visible is your brand to AI?",
    description:
      "Free 2-3 minute audit: how well can ChatGPT, Claude, Perplexity, and Gemini discover and cite your site? 0-100 score emailed in 3 minutes.",
    url: `${siteUrl}/geo-audit`,
    type: "website",
  },
};

const dimensions = [
  {
    weight: "25%",
    name: "AI Citability",
    description:
      "How quotable and extractable your content is for AI systems. Structured answers, stats, Q&A blocks.",
  },
  {
    weight: "20%",
    name: "Brand Authority",
    description:
      "Third-party mentions: Wikipedia, LinkedIn, Reddit, press. The signals AI models trust to recognise an entity.",
  },
  {
    weight: "20%",
    name: "Content E-E-A-T",
    description:
      "Experience, Expertise, Authoritativeness, Trustworthiness. Author bios, source citations, content depth.",
  },
  {
    weight: "15%",
    name: "Technical GEO",
    description:
      "AI crawler access, llms.txt, server-side rendering, page speed, hreflang, canonical URLs.",
  },
  {
    weight: "10%",
    name: "Schema Markup",
    description:
      "JSON-LD quality: Organization, LocalBusiness, Article, FAQ, BreadcrumbList, Service.",
  },
  {
    weight: "10%",
    name: "Platform Optimization",
    description:
      "Presence on platforms AI models train on and cite: YouTube, Reddit, Wikipedia, G2, Clutch.",
  },
];

export default function GeoAuditPage() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      <div className="pt-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            trail={[
              { name: "Home", url: `${siteUrl}/` },
              { name: "Free GEO Audit", url: `${siteUrl}/geo-audit` },
            ]}
          />
        </div>
      </div>

      <section className="pt-12 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-solar-500/10 border border-solar-500/30 text-solar-500 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-solar-500 animate-pulse" />
            Free — No credit card required
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-slate-50 mb-6 tracking-tight">
            How visible is your brand to AI?
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto mb-8">
            Measure how well ChatGPT, Claude, Perplexity, Gemini, and Bing
            Copilot can discover and cite your site. Comprehensive 0&ndash;100
            GEO score and ranked quick wins, emailed to you within three
            minutes.
          </p>

          <GeoAuditForm />

          <p className="text-sm text-slate-500 mt-6">
            We audit your homepage, robots.txt, llms.txt, sitemap, and one
            content page. Report takes 2&ndash;3 minutes to generate.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-navy-900/40 border-y border-navy-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-4">
              Six dimensions, one score
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Your GEO score is a weighted average of six categories. AI systems
              weigh these differently from traditional search engines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dimensions.map((d) => (
              <div
                key={d.name}
                className="p-6 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-solar-500/40 transition-colors"
              >
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-display text-xl font-semibold text-slate-50">
                    {d.name}
                  </h3>
                  <span className="text-solar-500 font-mono text-sm font-bold">
                    {d.weight}
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-8 text-center">
            What you&apos;ll receive
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Overall GEO score with rating band",
                body: "0-100 composite + Critical / Poor / Fair / Good / Excellent rating.",
              },
              {
                title: "Per-category scores",
                body: "Individual score for each of the six weighted dimensions.",
              },
              {
                title: "Executive summary",
                body: "Plain-English narrative of where your biggest gaps are and why they matter.",
              },
              {
                title: "Quick wins",
                body: "Ranked by projected score impact. Typically 3-5 items you can ship this week.",
              },
              {
                title: "AI platform readiness",
                body: "Score for ChatGPT, Perplexity, Claude, Gemini, Bing Copilot.",
              },
              {
                title: "Follow-up with deeper insights",
                body: "A second email with personalised improvement paths and how we can help implement them.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-navy-900/40 border border-navy-800"
              >
                <h3 className="font-semibold text-slate-50 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-navy-900/40 border-t border-navy-800">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-50 mb-4">
            Want a deeper dive?
          </h2>
          <p className="text-slate-400 mb-6">
            The free audit samples five URLs. Our{" "}
            <strong>Comprehensive GEO Report</strong> ($97) crawls up to 50
            pages, validates schema against Google Rich Results, benchmarks
            your brand across five AI platforms with live queries, and
            includes a 60-minute consultation call.
          </p>
          <Link
            href="/services/geo-audit-and-implementation"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-50 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-full transition-colors"
          >
            See what&apos;s in the $97 comprehensive report
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
