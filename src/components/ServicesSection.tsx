import { serviceCategories } from "@/data/services";
import ServiceCard from "./ServiceCard";

interface ServicesSectionProps {
  locale?: "en" | "km";
}

export default function ServicesSection({ locale = "km" }: ServicesSectionProps) {
  return (
    <section className="py-24 bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 mb-4 font-[family-name:var(--font-display)]">
            {locale === "km" ? "សេវាកម្មរបស់យើង" : "Our Services"}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400">
            {locale === "km"
              ? "ដំណោះស្រាយឌីជីថលពេញលេញសម្រាប់ម៉ាកដែលមានមហិច្ឆតា"
              : "End-to-end digital solutions for ambitious brands"}
          </p>
        </div>

        {/* Service Categories */}
        <div className="space-y-20">
          {serviceCategories.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              {/* Category Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-50 mb-2 font-[family-name:var(--font-display)]">
                  {locale === "km" ? category.name.km : category.name.en}
                </h3>
                <div className="w-16 h-1 bg-solar-500 rounded-full"></div>
              </div>

              {/* Services Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {category.services.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    locale={locale}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
