import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Angkor Digital - Cambodia's AI-first digital agency delivering premium web development, branding, and digital marketing solutions.",
};

const values = [
  {
    title: "Excellence",
    description: "We deliver international-standard quality in everything we create.",
    icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
  },
  {
    title: "Innovation",
    description: "AI-first approach enables us to deliver faster and more efficiently.",
    icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
  },
  {
    title: "Partnership",
    description: "We work alongside our clients as true partners in their success.",
    icon: "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z",
  },
  {
    title: "Integrity",
    description: "Transparent communication and honest pricing in every engagement.",
    icon: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-slate-50 mb-6">
              Cambodia&apos;s AI-First Digital Agency
            </h1>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
              We combine cutting-edge AI tools with human creativity to deliver
              premium digital solutions at accessible prices. Our mission is to
              bring world-class digital capabilities to businesses in Cambodia
              and Southeast Asia.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 border-y border-navy-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-solar-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed">
                <p>
                  Angkor Digital was founded with a simple belief: premium digital
                  services shouldn&apos;t be reserved only for those with enterprise
                  budgets. Based in Cambodia, we&apos;ve built an agency that leverages
                  the latest AI development tools to deliver exceptional quality at
                  prices that make sense for growing businesses.
                </p>
                <p>
                  Our name pays homage to the magnificent Angkor temples - a
                  testament to Cambodian innovation and excellence that has inspired
                  the world for centuries. We carry that same spirit of ambition and
                  craftsmanship into every project we undertake.
                </p>
                <p>
                  Today, we serve clients across Cambodia, Southeast Asia, and
                  beyond, helping them transform their digital presence and compete
                  on the global stage.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=800&fit=crop"
                  alt="Team working together on digital projects"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-center">
                  <p className="text-slate-100 italic text-lg">
                    &quot;Excellence through innovation, inspired by heritage&quot;
                  </p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-solar-500/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-solar-500/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-navy-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-4">
              Our Values
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              These principles guide everything we do and define how we work with
              our clients and each other.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 rounded-2xl bg-navy-900/50 border border-navy-800"
              >
                <div className="w-12 h-12 rounded-xl bg-solar-500/10 flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-solar-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={value.icon} />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-50 mb-2">
                  {value.title}
                </h3>
                <p className="text-slate-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI-First Advantage */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 border border-navy-700">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-500/10 text-solar-500 text-sm font-medium mb-6">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  AI-First Development
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-50 mb-6">
                  The AI Advantage
                </h2>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  We leverage cutting-edge AI development tools to accelerate our
                  workflow without sacrificing quality. This means:
                </p>
                <ul className="space-y-4">
                  {[
                    "60-70% lower costs compared to traditional agencies",
                    "2x faster delivery times",
                    "International-standard code quality",
                    "Modern tech stack (Next.js, React, TypeScript)",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-300">
                      <svg
                        className="w-5 h-5 text-solar-500 flex-shrink-0 mt-0.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-72 h-72 rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=600&fit=crop"
                    alt="AI technology visualization"
                    fill
                    className="object-cover"
                    sizes="288px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/40 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <svg className="w-16 h-16 text-solar-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                      </svg>
                      <p className="text-slate-200 font-semibold mt-2">AI-Powered</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-navy-900/50 border-t border-navy-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-slate-50 mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-slate-400 mb-8">
            Let&apos;s discuss how we can help transform your digital presence.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-solar-500 hover:bg-solar-400 text-navy-950 font-semibold rounded-lg transition-all duration-300 hover:shadow-glow"
          >
            Start a Conversation
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
