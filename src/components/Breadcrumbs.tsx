import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  trail: BreadcrumbItem[];
  className?: string;
}

// Server Component that renders a visible breadcrumb nav AND emits the
// corresponding BreadcrumbList JSON-LD inline. The last trail item is
// rendered as plain text (current page) rather than a link.
export default function Breadcrumbs({ trail, className }: BreadcrumbsProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className={className ?? "flex items-center gap-2 text-sm text-slate-400"}
      >
        <ol className="flex items-center gap-2">
          {trail.map((item, i) => {
            const isLast = i === trail.length - 1;
            return (
              <li key={item.url} className="flex items-center gap-2">
                {isLast ? (
                  <span className="text-slate-200" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={item.url}
                      className="hover:text-solar-500 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
