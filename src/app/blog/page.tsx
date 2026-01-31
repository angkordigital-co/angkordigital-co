"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-6">
              {t("Insights & Articles", "ការយល់ដឹង និងអត្ថបទ")}
            </h1>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
              {t(
                "Stay updated with the latest trends in digital technology, design, and business growth strategies for Cambodia and Southeast Asia.",
                "ទទួលបានព័ត៌មានថ្មីៗអំពីនិន្នាការចុងក្រោយបំផុតក្នុងបច្ចេកវិទ្យាឌីជីថល ការរចនា និងយុទ្ធសាស្រ្តកំណើនអាជីវកម្មសម្រាប់កម្ពុជា និងអាស៊ីអាគ្នេយ៍។"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <article className="bg-navy-900/50 rounded-2xl border border-navy-800 overflow-hidden hover:border-solar-500/50 transition-all duration-300">
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={locale === "km" ? post.imageAltKh : post.imageAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-solar-500/90 text-navy-950 text-sm font-medium rounded-full">
                        {locale === "km" ? post.categoryKh : post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString(
                          locale === "km" ? "km-KH" : "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )}
                      </time>
                      <span>•</span>
                      <span>
                        {locale === "km" ? post.readTimeKh : post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-xl font-semibold text-slate-50 mb-3 group-hover:text-solar-500 transition-colors line-clamp-2">
                      {locale === "km" ? post.titleKh : post.title}
                    </h2>

                    <p className="text-slate-400 text-sm line-clamp-3 mb-4">
                      {locale === "km" ? post.excerptKh : post.excerpt}
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-navy-800">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden">
                        <Image
                          src={post.authorImage}
                          alt={post.author}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-200">
                          {post.author}
                        </div>
                        <div className="text-xs text-slate-500">
                          {locale === "km"
                            ? post.authorRoleKh
                            : post.authorRole}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-navy-900/50 border-t border-navy-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-4">
            {t("Have a Project in Mind?", "មានគម្រោងក្នុងចិត្តទេ?")}
          </h2>
          <p className="text-slate-400 mb-8">
            {t(
              "Let's discuss how we can help bring your vision to life.",
              "សូមពិភាក្សាពីរបៀបដែលយើងអាចជួយធ្វើឱ្យចក្ខុវិស័យរបស់អ្នកក្លាយជាការពិត។"
            )}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-glow"
          >
            {t("Start a Conversation", "ចាប់ផ្តើមការសន្ទនា")}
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
