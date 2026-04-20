import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { serviceCategories } from "@/data/services";
import Breadcrumbs from "@/components/Breadcrumbs";

const siteUrl = "https://angkordigital.co";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return serviceCategories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: categoryId } = await params;
  const category = serviceCategories.find((c) => c.id === categoryId);

  if (!category) {
    return { title: "Service Not Found" };
  }

  return {
    title: category.name.en,
    description: `Professional ${category.name.en.toLowerCase()} services. ${category.services.map((s) => s.name.en).join(", ")}.`,
  };
}

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { category: categoryId } = await params;
  const category = serviceCategories.find((c) => c.id === categoryId);

  if (!category) {
    notFound();
  }

  // Find index for navigation
  const currentIndex = serviceCategories.findIndex((c) => c.id === categoryId);
  const prevCategory = currentIndex > 0 ? serviceCategories[currentIndex - 1] : null;
  const nextCategory = currentIndex < serviceCategories.length - 1 ? serviceCategories[currentIndex + 1] : null;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/services/${category.id}#service`,
    name: category.name.en,
    serviceType: category.name.en,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: ["Cambodia", "Southeast Asia", "Worldwide"],
    description: `Professional ${category.name.en.toLowerCase()} services from Angkor Digital — ${category.services.map((s) => s.name.en).join(", ")}.`,
    url: `${siteUrl}/services/${category.id}`,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${category.name.en} offerings`,
      itemListElement: category.services.map((s, idx) => ({
        "@type": "Offer",
        position: idx + 1,
        itemOffered: {
          "@type": "Service",
          name: s.name.en,
          description: s.description,
        },
      })),
    },
  };

  const allFaqs = category.services.flatMap((s) => s.faqs ?? []);
  const faqSchema =
    allFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${siteUrl}/services/${category.id}#faq`,
          mainEntity: allFaqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  return (
    <div className="min-h-screen bg-navy-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {/* Breadcrumb */}
      <div className="pt-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            trail={[
              { name: "Home", url: `${siteUrl}/` },
              { name: "Services", url: `${siteUrl}/services` },
              { name: category.name.en, url: `${siteUrl}/services/${category.id}` },
            ]}
          />
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-8 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-50 mb-6">
            {category.name.en}
          </h1>
          <p className="text-lg text-slate-400 max-w-3xl">
            Explore our comprehensive {category.name.en.toLowerCase()} services
            designed to elevate your business and drive results.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {category.services.map((service) => (
              <div
                key={service.id}
                className="p-8 rounded-2xl bg-navy-900/50 border border-navy-800 hover:border-navy-700 transition-all"
              >
                {/* Service Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="font-display text-2xl font-bold text-slate-50">
                    {service.name.en}
                  </h2>
                  {service.priceLabel && (
                    <span className="inline-flex shrink-0 items-center px-3 py-1 text-xs font-semibold text-solar-500 bg-solar-500/10 border border-solar-500/30 rounded-full">
                      {service.priceLabel}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                    Deliverables
                  </h3>
                  <ul className="space-y-2">
                    {service.deliverables.map((deliverable, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-slate-400"
                      >
                        <svg
                          className="w-5 h-5 text-solar-500 flex-shrink-0 mt-0.5"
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
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Audience */}
                <div className="p-4 rounded-lg bg-navy-800/50 border border-navy-700">
                  <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Best For
                  </h3>
                  <p className="text-slate-400 text-sm">{service.targetAudience}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      {allFaqs.length > 0 && (
        <section className="py-16 px-6 border-t border-navy-800 bg-navy-900/40">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-8 text-center">
              Frequently asked questions
            </h2>
            <div className="space-y-4">
              {category.services.map((service) =>
                service.faqs && service.faqs.length > 0 ? (
                  <div key={service.id}>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-solar-500 mb-4 mt-8 first:mt-0">
                      {service.name.en}
                      {service.priceLabel ? ` · ${service.priceLabel}` : ""}
                    </h3>
                    <div className="space-y-3">
                      {service.faqs.map((faq, idx) => (
                        <details
                          key={idx}
                          className="group p-5 rounded-xl bg-navy-900/60 border border-navy-800 hover:border-navy-700 transition-colors"
                        >
                          <summary className="flex items-start justify-between gap-4 cursor-pointer font-semibold text-slate-50 list-none">
                            <span>{faq.question}</span>
                            <svg
                              className="w-5 h-5 flex-shrink-0 text-solar-500 transition-transform group-open:rotate-45"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6v12m6-6H6"
                              />
                            </svg>
                          </summary>
                          <p className="mt-4 text-slate-400 leading-relaxed">
                            {faq.answer}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="py-12 px-6 border-t border-navy-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {prevCategory ? (
            <Link
              href={`/services/${prevCategory.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-solar-500 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
              </svg>
              <span>{prevCategory.name.en}</span>
            </Link>
          ) : (
            <div />
          )}
          {nextCategory && (
            <Link
              href={`/services/${nextCategory.id}`}
              className="flex items-center gap-2 text-slate-400 hover:text-solar-500 transition-colors"
            >
              <span>{nextCategory.name.en}</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-navy-900/50 border-t border-navy-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-4">
            Ready to get started with {category.name.en}?
          </h2>
          <p className="text-slate-400 mb-8">
            Let&apos;s discuss your project and create something amazing together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-glow"
          >
            Get a Free Quote
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
