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

  return (
    <div className="min-h-screen bg-navy-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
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
                <h2 className="font-display text-2xl font-bold text-slate-50 mb-4">
                  {service.name.en}
                </h2>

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
