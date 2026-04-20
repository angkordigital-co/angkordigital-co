import { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/data/case-studies";

const siteUrl = "https://angkordigital.co";

export const metadata: Metadata = {
  title: "Case Studies — GEO uplift in the wild",
  description:
    "How Angkor Digital lifts GEO scores in practice. Starting with our own site: 27 → 48 in two working sessions.",
  alternates: { canonical: `${siteUrl}/work` },
};

export default function WorkIndexPage() {
  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      <section className="pt-32 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-6">
            GEO uplift, in the wild
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Every engagement starts with a baseline score and ends with a
            measured lift. These case studies document the methodology and the
            numbers.
          </p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/work/${study.slug}`}
              className="block p-8 md:p-10 rounded-2xl bg-navy-900/60 border border-navy-800 hover:border-solar-500/50 transition-all duration-300 group"
            >
              <div className="flex flex-wrap gap-2 mb-4 text-xs uppercase tracking-wider">
                <span className="px-3 py-1 rounded-full bg-solar-500/15 border border-solar-500/30 text-solar-500 font-semibold">
                  Case study
                </span>
                <span className="px-3 py-1 rounded-full bg-navy-800 border border-navy-700 text-slate-400">
                  {study.industry}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-slate-50 mb-3 group-hover:text-solar-400 transition-colors">
                {study.title}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                {study.summary}
              </p>
              <div className="flex items-center text-sm text-slate-500">
                <time dateTime={study.publishedAt}>{study.publishedAt}</time>
                <span className="mx-2">·</span>
                <span>{study.client}</span>
                <span className="mx-2">·</span>
                <span>{study.durationDays} days</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
