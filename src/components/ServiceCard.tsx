import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  locale?: "en" | "km";
}

export default function ServiceCard({
  service,
  locale = "km",
}: ServiceCardProps) {
  return (
    <div className="group relative p-8 glass rounded-2xl border border-navy-700/50 hover:border-solar-500/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Service Name */}
      <h3 className="text-xl font-semibold text-slate-50 mb-3 font-[family-name:var(--font-display)]">
        {locale === "km" ? service.name.km : service.name.en}
      </h3>

      {/* Description */}
      <p className="text-base text-slate-400 mb-4 leading-relaxed">
        {service.description}
      </p>

      {/* Deliverables */}
      <div className="mb-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          {locale === "km" ? "អ្វីដែលយើងផ្តល់ជូន" : "Key Deliverables"}
        </h4>
        <ul className="space-y-1.5">
          {service.deliverables.map((deliverable, index) => (
            <li
              key={index}
              className="flex items-start gap-2 text-sm text-slate-400"
            >
              <svg
                className="w-4 h-4 mt-0.5 text-solar-500 flex-shrink-0"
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
      <div className="pt-4 border-t border-navy-700/50">
        <p className="text-xs text-slate-500">
          <span className="font-medium text-slate-400">
            {locale === "km" ? "សម្រាប់៖" : "For:"}
          </span>{" "}
          {service.targetAudience}
        </p>
      </div>

      {/* Hover Arrow */}
      <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg
          className="w-5 h-5 text-solar-500"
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
    </div>
  );
}
