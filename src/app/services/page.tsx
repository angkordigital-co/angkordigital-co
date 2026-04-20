import { Metadata } from "next";
import Link from "next/link";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "GEO Audits + Full-Service Digital",
  description:
    "GEO audits and implementation are our primary offering. We also deliver web development, mobile apps, branding, UX/UI design, digital marketing, AI automation, and more. Siem Reap, Cambodia.",
};

// Service category icons
const categoryIcons: Record<string, string> = {
  "web-development": "M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18",
  "mobile-development": "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
  "brand-identity": "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.39m3.421 3.415a3 3 0 00-5.78-1.128 2.25 2.25 0 01-2.4-2.245 4.5 4.5 0 018.4 2.245c0 .399-.078.78-.22 1.128m0 0c.435.569.907 1.108 1.415 1.614",
  "ux-ui-design": "M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z",
  "social-media-marketing": "M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z",
  "digital-marketing": "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z",
  "ai-automation": "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
  "content-creative": "M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z",
  "consulting-strategy": "M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-6">
            GEO audits first. Full-service everything else.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            Generative Engine Optimization is our primary practice — we measure
            how visible brands are to AI systems, and we fix the gaps. We also
            deliver end-to-end digital: web, mobile, brand, UX, marketing, and
            AI automation.
          </p>
        </div>
      </section>

      {/* Primary offering banner */}
      <section className="pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          {(() => {
            const geo = serviceCategories.find(
              (c) => c.id === "geo-audit-and-implementation"
            );
            if (!geo) return null;
            return (
              <Link
                href={`/services/${geo.id}`}
                className="block p-8 md:p-10 rounded-3xl bg-gradient-to-br from-solar-500/20 via-navy-900 to-navy-900 border border-solar-500/40 hover:border-solar-500 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="inline-flex items-center px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy-950 bg-solar-500 rounded-full">
                    Primary offering
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-3 group-hover:text-solar-400 transition-colors">
                  {geo.name.en}
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-4">
                  Free 2-3 minute automated audit, $97 comprehensive report,
                  and end-to-end implementation retainers so AI systems can
                  discover and cite your brand.
                </p>
                <ul className="flex flex-wrap gap-2 mb-6">
                  {geo.services.map((s) => (
                    <li
                      key={s.id}
                      className="text-xs px-3 py-1.5 rounded-full bg-navy-800 border border-navy-700 text-slate-300"
                    >
                      {s.name.en}
                      {s.priceLabel ? ` · ${s.priceLabel}` : ""}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center text-solar-500 font-semibold">
                  <span>Start with a free audit</span>
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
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
                </div>
              </Link>
            );
          })()}
        </div>
      </section>

      {/* Full-service delivery header */}
      <section className="pb-4 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-slate-50 mb-2">
            Full-service delivery
          </h2>
          <p className="text-slate-400">
            We also build websites, apps, brands, and marketing programmes
            end-to-end — informed by GEO from day one.
          </p>
        </div>
      </section>

      {/* Service Categories Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories
              .filter((c) => c.id !== "geo-audit-and-implementation")
              .map((category) => (
              <Link
                key={category.id}
                href={`/services/${category.id}`}
                className="group p-8 rounded-2xl bg-navy-900/50 border border-navy-800 hover:border-solar-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-solar-500/5"
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-solar-500/10 flex items-center justify-center mb-6 group-hover:bg-solar-500/20 transition-colors">
                  <svg
                    className="w-7 h-7 text-solar-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={categoryIcons[category.id] || "M12 4.5v15m7.5-7.5h-15"}
                    />
                  </svg>
                </div>

                {/* Category Name */}
                <h2 className="font-display text-xl font-bold text-slate-50 mb-3 group-hover:text-solar-400 transition-colors">
                  {category.name.en}
                </h2>

                {/* Service Count */}
                <p className="text-slate-400 mb-4">
                  {category.services.length} services available
                </p>

                {/* Service List Preview */}
                <ul className="space-y-2">
                  {category.services.slice(0, 3).map((service) => (
                    <li
                      key={service.id}
                      className="text-sm text-slate-500 flex items-center gap-2"
                    >
                      <svg
                        className="w-4 h-4 text-solar-500/50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                      {service.name.en}
                    </li>
                  ))}
                  {category.services.length > 3 && (
                    <li className="text-sm text-solar-500 flex items-center gap-2">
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
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      {category.services.length - 3} more services
                    </li>
                  )}
                </ul>

                {/* Arrow */}
                <div className="mt-6 flex items-center text-solar-500 font-medium">
                  <span>View services</span>
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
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
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-navy-900/50 border-t border-navy-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-4">
            Start with a free GEO audit
          </h2>
          <p className="text-slate-400 mb-8">
            Three fields, three minutes, a 0&ndash;100 score and ranked quick
            wins. No credit card. The natural first step for every engagement.
          </p>
          <Link
            href="/geo-audit"
            className="inline-flex items-center gap-2 px-8 py-4 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-glow"
          >
            Get your free GEO audit
            <svg
              className="w-5 h-5"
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
