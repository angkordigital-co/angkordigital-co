import { MetadataRoute } from "next";
import { execSync } from "node:child_process";
import { statSync } from "node:fs";
import path from "node:path";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/case-studies";
import { serviceCategories as allServiceCategories } from "@/data/services";

// Return the most recent content-change time for a path, preferring the
// git committer date so builds from the same source produce identical
// lastmod values (no deploy-time churn). Falls back to filesystem mtime
// when git is unavailable (e.g. some CI environments) and finally to
// now — the fallback of last resort.
function lastModifiedFor(relativePath: string): Date {
  const fullPath = path.join(process.cwd(), relativePath);
  try {
    const iso = execSync(`git log -1 --format=%cI -- "${relativePath}"`, {
      cwd: process.cwd(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    if (iso) return new Date(iso);
  } catch {
    // fall through
  }
  try {
    return statSync(fullPath).mtime;
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://angkordigital.co";

  const mainPages = [
    {
      url: baseUrl,
      lastModified: lastModifiedFor("src/app/page.tsx"),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: lastModifiedFor("src/app/about/page.tsx"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: lastModifiedFor("src/app/services/page.tsx"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: lastModifiedFor("src/app/contact/page.tsx"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: lastModifiedFor("src/app/blog/page.tsx"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/geo-audit`,
      lastModified: lastModifiedFor("src/app/geo-audit/page.tsx"),
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: lastModifiedFor("src/data/case-studies.ts"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: lastModifiedFor("src/app/privacy/page.tsx"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: lastModifiedFor("src/app/terms/page.tsx"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  // Service category pages share a single template file, so their
  // lastmod tracks the template's mtime OR the services data file
  // (whichever is more recent — both can drive content changes).
  const servicesTemplateMtime = lastModifiedFor("src/app/services/[category]/page.tsx");
  const servicesDataMtime = lastModifiedFor("src/data/services.ts");
  const servicesLastMod =
    servicesTemplateMtime > servicesDataMtime ? servicesTemplateMtime : servicesDataMtime;

  const servicePages = allServiceCategories.map((category) => ({
    url: `${baseUrl}/services/${category.id}`,
    lastModified: servicesLastMod,
    changeFrequency: "monthly" as const,
    priority: category.id === "geo-audit-and-implementation" ? 0.9 : 0.7,
  }));

  // Case studies — lastmod from each case study's updatedAt field
  const casePages = caseStudies.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(study.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Blog posts — lastmod from each post's date field (authoritative)
  // rather than the shared blog.ts mtime, so individual posts surface
  // their own freshness to search engines and AI crawlers.
  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...mainPages, ...servicePages, ...blogPages, ...casePages];
}
