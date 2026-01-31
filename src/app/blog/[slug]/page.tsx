"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { getBlogPost, blogPosts } from "@/data/blog";

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = getBlogPost(slug);
  const { locale, t } = useLanguage();

  if (!post) {
    notFound();
  }

  // Get related posts (excluding current)
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="pt-32 pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-slate-500">
              <li>
                <Link href="/" className="hover:text-solar-500 transition-colors">
                  {t("Home", "ទំព័រដើម")}
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/blog" className="hover:text-solar-500 transition-colors">
                  {t("Blog", "ប្លក់")}
                </Link>
              </li>
              <li>/</li>
              <li className="text-slate-400 truncate max-w-[200px]">
                {locale === "km" ? post.titleKh : post.title}
              </li>
            </ol>
          </nav>

          {/* Category & Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-3 py-1 bg-solar-500/10 text-solar-500 text-sm font-medium rounded-full">
              {locale === "km" ? post.categoryKh : post.category}
            </span>
            <span className="text-slate-500 text-sm">
              {new Date(post.date).toLocaleDateString(
                locale === "km" ? "km-KH" : "en-US",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }
              )}
            </span>
            <span className="text-slate-500 text-sm">•</span>
            <span className="text-slate-500 text-sm">
              {locale === "km" ? post.readTimeKh : post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-slate-50 mb-6">
            {locale === "km" ? post.titleKh : post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-slate-400 leading-relaxed mb-8">
            {locale === "km" ? post.excerptKh : post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-4 pb-8 border-b border-navy-800">
            <div className="relative w-14 h-14 rounded-full overflow-hidden">
              <Image
                src={post.authorImage}
                alt={post.author}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div>
              <div className="font-medium text-slate-200">{post.author}</div>
              <div className="text-sm text-slate-500">
                {locale === "km" ? post.authorRoleKh : post.authorRole}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden">
            <Image
              src={post.image}
              alt={locale === "km" ? post.imageAltKh : post.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-invert prose-lg max-w-none prose-headings:font-display prose-headings:text-slate-50 prose-p:text-slate-300 prose-a:text-solar-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-200 prose-ul:text-slate-300 prose-ol:text-slate-300 prose-li:marker:text-solar-500">
            <div
              dangerouslySetInnerHTML={{
                __html: (locale === "km" ? post.contentKh : post.content)
                  .split("\n")
                  .map((line) => {
                    if (line.startsWith("## ")) {
                      return `<h2>${line.slice(3)}</h2>`;
                    }
                    if (line.startsWith("### ")) {
                      return `<h3>${line.slice(4)}</h3>`;
                    }
                    if (line.startsWith("- **")) {
                      const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/)
                      if (match) {
                        return `<li><strong>${match[1]}</strong>${match[2] ? ': ' + match[2] : ''}</li>`;
                      }
                    }
                    if (line.startsWith("- ")) {
                      return `<li>${line.slice(2)}</li>`;
                    }
                    if (line.match(/^\d+\. \*\*/)) {
                      const match = line.match(/^\d+\. \*\*(.+?)\*\*\s*-?\s*(.*)/)
                      if (match) {
                        return `<li><strong>${match[1]}</strong>${match[2] ? ' - ' + match[2] : ''}</li>`;
                      }
                    }
                    if (line.trim() === "") {
                      return "<br />";
                    }
                    return `<p>${line}</p>`;
                  })
                  .join("\n"),
              }}
            />
          </article>
        </div>
      </section>

      {/* Share & CTA */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 border border-navy-700">
            <h3 className="font-display text-2xl font-bold text-slate-50 mb-4">
              {t("Ready to Start Your Project?", "ត្រៀមខ្លួនចាប់ផ្តើមគម្រោងរបស់អ្នក?")}
            </h3>
            <p className="text-slate-400 mb-6">
              {t(
                "Contact us today to discuss how we can help transform your digital presence.",
                "ទាក់ទងយើងថ្ងៃនេះដើម្បីពិភាក្សាពីរបៀបដែលយើងអាចជួយផ្លាស់ប្តូរវត្តមានឌីជីថលរបស់អ្នក។"
              )}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300"
            >
              {t("Get in Touch", "ទាក់ទងយើង")}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-16 px-6 bg-navy-900/30 border-t border-navy-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-slate-50 mb-8">
              {t("Related Articles", "អត្ថបទពាក់ព័ន្ធ")}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group"
                >
                  <article className="bg-navy-900/50 rounded-xl border border-navy-800 overflow-hidden hover:border-solar-500/50 transition-all duration-300">
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <Image
                        src={relatedPost.image}
                        alt={locale === "km" ? relatedPost.imageAltKh : relatedPost.imageAlt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-slate-50 group-hover:text-solar-500 transition-colors line-clamp-2">
                        {locale === "km" ? relatedPost.titleKh : relatedPost.title}
                      </h3>
                      <p className="text-slate-500 text-sm mt-2">
                        {locale === "km" ? relatedPost.readTimeKh : relatedPost.readTime}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
