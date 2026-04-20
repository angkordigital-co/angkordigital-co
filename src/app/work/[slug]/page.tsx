import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/data/case-studies";
import Breadcrumbs from "@/components/Breadcrumbs";

const siteUrl = "https://angkordigital.co";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case Study Not Found" };

  const pageUrl = `${siteUrl}/work/${study.slug}`;
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: pageUrl,
      type: "article",
      publishedTime: study.publishedAt,
      modifiedTime: study.updatedAt,
      authors: study.authorUrl ? [study.authorUrl] : undefined,
      images: study.coverImage
        ? [{ url: `${siteUrl}${study.coverImage}` }]
        : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const pageUrl = `${siteUrl}/work/${study.slug}`;
  const authorId = `${siteUrl}/team/${study.authorSlug}#person`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: study.title,
        description: study.summary,
        datePublished: study.publishedAt,
        dateModified: study.updatedAt,
        url: pageUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
        image: study.coverImage ? `${siteUrl}${study.coverImage}` : undefined,
        inLanguage: "en",
        author: { "@id": authorId },
        publisher: { "@id": `${siteUrl}/#organization` },
        about: study.servicesDelivered,
        articleSection: "Case Studies",
      },
      {
        "@type": "Person",
        "@id": authorId,
        name: study.authorName,
        url: study.authorUrl,
        worksFor: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#case-study`,
        name: study.title,
        about: study.client,
        keywords: study.servicesDelivered.join(", "),
      },
    ],
  };

  return (
    <article className="min-h-screen bg-navy-950 text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="pt-28 px-6">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            trail={[
              { name: "Home", url: `${siteUrl}/` },
              { name: "Work", url: `${siteUrl}/work` },
              { name: study.client, url: pageUrl },
            ]}
          />
        </div>
      </div>

      <header className="pt-8 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-4 text-xs uppercase tracking-wider">
            <span className="px-3 py-1 rounded-full bg-solar-500/15 border border-solar-500/30 text-solar-500 font-semibold">
              Case study
            </span>
            <span className="px-3 py-1 rounded-full bg-navy-800 border border-navy-700 text-slate-400">
              {study.industry}
            </span>
            <span className="px-3 py-1 rounded-full bg-navy-800 border border-navy-700 text-slate-400">
              {study.durationDays} days
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-4 leading-tight">
            {study.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed mb-6">
            {study.subtitle}
          </p>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span>
              By{" "}
              {study.authorUrl ? (
                <a
                  href={study.authorUrl}
                  className="text-slate-300 hover:text-solar-500 underline"
                >
                  {study.authorName}
                </a>
              ) : (
                <span className="text-slate-300">{study.authorName}</span>
              )}
            </span>
            <span>·</span>
            <time dateTime={study.publishedAt}>{study.publishedAt}</time>
          </div>
        </div>
      </header>

      <section className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {study.headlineMetrics.map((m) => (
              <div
                key={m.label}
                className="p-5 rounded-xl bg-navy-900/60 border border-navy-800"
              >
                <div className="font-display text-3xl font-bold text-solar-500 mb-1">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-4">
            Summary
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            {study.summary}
          </p>
        </div>
      </section>

      <section className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-8">
            The journey, phase by phase
          </h2>
          <div className="space-y-6">
            {study.phases.map((phase) => (
              <div
                key={phase.name}
                className="rounded-2xl bg-navy-900/60 border border-navy-800 overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 mb-3">
                    <h3 className="font-display text-2xl font-bold text-slate-50">
                      {phase.name}
                    </h3>
                    <time
                      dateTime={phase.date}
                      className="text-sm text-slate-500 font-mono"
                    >
                      {phase.date}
                    </time>
                  </div>
                  {phase.score !== null && (
                    <div className="flex items-center gap-3 mb-4">
                      <span className="inline-flex items-center px-3 py-1 text-sm font-bold text-navy-950 bg-solar-500 rounded-full">
                        {phase.score}/100
                      </span>
                      {phase.rating && (
                        <span className="text-sm text-slate-400">
                          {phase.rating}
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-slate-300 leading-relaxed mb-5">
                    {phase.headline}
                  </p>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-3">
                      What shipped
                    </h4>
                    <ul className="space-y-2">
                      {phase.shipped.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-slate-400 text-sm"
                        >
                          <svg
                            className="w-4 h-4 text-solar-500 flex-shrink-0 mt-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-6">
            Key lessons
          </h2>
          <ul className="space-y-4">
            {study.keyLessons.map((lesson, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 p-5 rounded-xl bg-navy-900/40 border border-navy-800"
              >
                <span className="font-display text-2xl font-bold text-solar-500 flex-shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-slate-300 leading-relaxed">{lesson}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-16 bg-navy-900/50 border-t border-navy-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-4">
            Want the same journey on your site?
          </h2>
          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Start with the free audit to see your baseline, then decide whether
            to DIY, buy the 97 USD comprehensive report, or bring us in on a
            Foundation or Content retainer.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/geo-audit"
              className="px-8 py-4 text-sm font-semibold text-navy-950 bg-solar-500 hover:bg-solar-400 rounded-full transition-colors"
            >
              Get your free GEO audit
            </Link>
            <Link
              href="/services/geo-audit-and-implementation"
              className="px-8 py-4 text-sm font-semibold text-slate-50 bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-full transition-colors"
            >
              See all GEO services
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
