"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function HomePageContent() {
  const { locale, t } = useLanguage();

  return (
    <div className="min-h-screen bg-navy-950">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Gradient Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(135deg, #1e3a5f 0%, #2d1b4e 40%, #1a1a3e 70%, #0f172a 100%)',
          }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Decorative Stars */}
        <svg className="absolute top-32 left-8 w-6 h-6 text-slate-50 z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
        </svg>
        <svg className="absolute top-24 right-1/3 w-5 h-5 text-slate-50 z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
        </svg>
        <svg className="absolute bottom-1/3 right-12 w-6 h-6 text-slate-50 z-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2z" />
        </svg>

        <div className="mx-auto max-w-7xl relative z-10">
          <div className="relative min-h-[calc(100vh-200px)] flex items-center">

            {/* Main content layout */}
            <div className="w-full">
              {/* Tilted Badge */}
              <div className="mb-6 ml-4 lg:ml-20">
                <div className="inline-block transform -rotate-12 border-2 border-slate-400/50 px-6 py-2 rounded-lg">
                  <span className="text-slate-50 text-sm font-medium tracking-wider">
                    {t("World Class", "ជាថ្នាក់ពិភពលោក")}
                  </span>
                  {/* Spark decoration */}
                  <svg className="absolute -top-3 -right-2 w-4 h-4 text-slate-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3l4 4m0 0l-4 4m4-4H3m18 4l-4-4m4 4l-4 4m4-4h-6" />
                  </svg>
                </div>
              </div>

              {/* Main Headline */}
              <div className="relative">
                <h1 className="text-6xl sm:text-7xl lg:text-[120px] font-bold tracking-tight leading-[0.9] font-[family-name:var(--font-display)]">
                  <span className="text-slate-50 relative">
                    {t("Digital", "ឌីជីថល")}
                    {/* Dashed curved line decoration */}
                    <svg className="absolute -top-8 -right-12 w-32 h-32 hidden lg:block" viewBox="0 0 120 120" fill="none">
                      <path
                        d="M10 60 Q 60 10, 110 60 Q 60 110, 10 60"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1.5"
                        strokeDasharray="6 4"
                        fill="none"
                      />
                    </svg>
                  </span>
                  <br />
                  <span className="text-slate-50">{t("Agency", "ទីភ្នាក់ងារ")}</span>
                </h1>

                {/* Right side hero image with dashed circle */}
                <div className="absolute top-0 right-0 lg:right-12 w-72 lg:w-96 hidden lg:block">
                  <div className="relative">
                    {/* Dashed circle border */}
                    <svg className="absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)]" viewBox="0 0 400 400">
                      <ellipse
                        cx="200" cy="200" rx="180" ry="180"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="1.5"
                        strokeDasharray="8 6"
                      />
                    </svg>

                    {/* Main hero image */}
                    <div className="relative rounded-3xl overflow-hidden bg-slate-200 aspect-[4/5]">
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-300">
                        <div className="text-center text-slate-500">
                          <svg className="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-xs">{t("Team Photo", "រូបថតក្រុម")}</p>
                        </div>
                      </div>
                    </div>

                    {/* Circular rotating badge */}
                    <div className="absolute -bottom-8 -right-8 w-24 h-24">
                      <div className="relative w-full h-full">
                        <div className="absolute inset-0 rounded-full bg-slate-100 flex items-center justify-center">
                          <span className="text-xs text-navy-950 font-semibold">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                            </svg>
                          </span>
                        </div>
                        {/* Rotating text */}
                        <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                          <defs>
                            <path id="circlePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                          </defs>
                          <text fontSize="8" fill="#1e293b" fontWeight="500">
                            <textPath href="#circlePath">
                              {t("Digital Agency • Angkor • Digital Agency • Angkor •", "ទីភ្នាក់ងារឌីជីថល • អង្គរ • ទីភ្នាក់ងារឌីជីថល • អង្គរ •")}
                            </textPath>
                          </text>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-lg sm:text-xl text-slate-400 max-w-md leading-relaxed mt-8">
                {t(
                  "Full-service design support that growing B2B companies need. World leading agency.",
                  "ការគាំទ្រផ្នែករចនាសេវាកម្មពេញលេញដែលក្រុមហ៊ុន B2B កំពុងរីកចម្រើនត្រូវការ។ ទីភ្នាក់ងារឈានមុខគេលើពិភពលោក។"
                )}
              </p>

              {/* CTA Button */}
              <div className="mt-8">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-3 px-8 py-4 text-base font-semibold text-navy-950 bg-solar-500 rounded-full hover:bg-solar-400 hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  {t("Our Projects", "គម្រោងរបស់យើង")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>

              {/* Bottom left secondary image */}
              <div className="absolute bottom-0 left-0 w-52 lg:w-64 hidden lg:block">
                <div className="relative">
                  {/* Cyan/teal accent line pattern */}
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 z-0">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      {[...Array(8)].map((_, i) => (
                        <circle
                          key={i}
                          cx="50" cy="50"
                          r={20 + i * 5}
                          fill="none"
                          stroke="rgba(34, 211, 238, 0.4)"
                          strokeWidth="1"
                        />
                      ))}
                    </svg>
                  </div>

                  {/* Secondary image */}
                  <div className="relative rounded-2xl overflow-hidden bg-slate-200 aspect-[4/3] z-10">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-300">
                      <div className="text-center text-slate-500">
                        <svg className="w-10 h-10 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-xs">{t("Office Photo", "រូបថតការិយាល័យ")}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="text-slate-400 text-xs tracking-widest" style={{ writingMode: 'vertical-rl' }}>
            {t("Scroll Down", "រមូរចុះ")}
          </span>
          <svg className="w-4 h-4 text-slate-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-4xl sm:text-5xl font-bold text-navy-950 tracking-tight font-[family-name:var(--font-display)]">
                {t("We Are A Creative", "យើងជាក្រុមហ៊ុន")}
                <br />
                {t("Digital Agency", "ឌីជីថលច្នៃប្រឌិត")}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t(
                  "Angkor Digital started with a vision to help agencies solve the business problems of their clients. We are a marketing agency that validates on facts, and serves as a development shop that keeps your business running.",
                  "Angkor Digital បានចាប់ផ្តើមជាមួយនឹងចក្ខុវិស័យដើម្បីជួយទីភ្នាក់ងារដោះស្រាយបញ្ហាអាជីវកម្មរបស់អតិថិជនរបស់ពួកគេ។ យើងជាទីភ្នាក់ងារទីផ្សារដែលផ្ទៀងផ្ទាត់ផ្អែកលើការពិត និងបម្រើជាហាងអភិវឌ្ឍន៍ដែលរក្សាអាជីវកម្មរបស់អ្នកឱ្យដំណើរការ។"
                )}
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                {t(
                  "We start with human experience and layer in technology and marketing to deliver truly integrated digital solutions.",
                  "យើងចាប់ផ្តើមជាមួយបទពិសោធន៍របស់មនុស្ស និងបន្ថែមបច្ចេកវិទ្យា និងទីផ្សារដើម្បីផ្តល់ដំណោះស្រាយឌីជីថលដែលរួមបញ្ចូលគ្នាពិតប្រាកដ។"
                )}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-navy-950 bg-solar-500 rounded-full hover:bg-solar-400 hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                {t("Contact Us", "ទាក់ទងយើង")}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden bg-slate-200 aspect-[4/3]">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm">{t("Team Image", "រូបភាពក្រុម")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "4.8k", label: t("Job Completed", "ការងារបានបញ្ចប់") },
              { value: "12+", label: t("Industry Experience", "បទពិសោធន៍ឧស្សាហកម្ម") },
              { value: "2.5k+", label: t("World wide Clients", "អតិថិជនទូទាំងពិភពលោក") },
              { value: "120+", label: t("Won Awards", "រង្វាន់ដែលឈ្នះ") },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center py-4 ${
                  index < 3 ? "md:border-r md:border-slate-200" : ""
                }`}
              >
                <div className="text-4xl sm:text-5xl font-bold text-navy-950 mb-2 font-[family-name:var(--font-display)]">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Approach Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy-950">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Image */}
            <div className="relative order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden bg-navy-800 aspect-square">
                <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm">{t("Solution Image", "រូបភាពដំណោះស្រាយ")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Dark Card */}
            <div className="order-1 lg:order-2">
              <div className="bg-navy-900 rounded-3xl p-8 lg:p-12 border border-navy-800">
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 mb-8 font-[family-name:var(--font-display)]">
                  {t("Our Solution Approach", "វិធីសាស្រ្តដំណោះស្រាយរបស់យើង")}
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                      title: t("Data Analysis with problem factor", "ការវិភាគទិន្នន័យជាមួយកត្តាបញ្ហា"),
                      description: t(
                        "Delivering the spatial experience in the simple, most sophisticated performance marketing agencies.",
                        "ផ្តល់បទពិសោធន៍លំហក្នុងភាពសាមញ្ញ ភ្នាក់ងារទីផ្សារប្រតិបត្តិការដែលទំនើបបំផុត។"
                      ),
                    },
                    {
                      icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
                      title: t("Functionality solution for users", "ដំណោះស្រាយមុខងារសម្រាប់អ្នកប្រើប្រាស់"),
                      description: t(
                        "Creating great product experience in the simple, most sophisticated performance marketing agencies.",
                        "បង្កើតបទពិសោធន៍ផលិតផលដ៏អស្ចារ្យក្នុងភាពសាមញ្ញ ភ្នាក់ងារទីផ្សារប្រតិបត្តិការដែលទំនើបបំផុត។"
                      ),
                    },
                    {
                      icon: "M13 10V3L4 14h7v7l9-11h-7z",
                      title: t("Latest technology enabled", "បច្ចេកវិទ្យាចុងក្រោយបានបើក"),
                      description: t(
                        "Technology has shaped experience in the simple, most sophisticated performance marketing agencies.",
                        "បច្ចេកវិទ្យាបានរៀបចំបទពិសោធន៍ក្នុងភាពសាមញ្ញ ភ្នាក់ងារទីផ្សារប្រតិបត្តិការដែលទំនើបបំផុត។"
                      ),
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-solar-500 flex items-center justify-center">
                        <svg className="w-6 h-6 text-navy-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-50 mb-2">{item.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-navy-950 tracking-tight font-[family-name:var(--font-display)]">
                {t("Service We Can", "សេវាកម្មដែលយើង")}
                <br />
                {t("Help You", "អាចជួយអ្នក")}
              </h2>
            </div>
            <a
              href="#services"
              className="inline-flex items-center gap-2 text-navy-950 font-medium hover:text-solar-600 transition-colors"
            >
              {t("See All", "មើលទាំងអស់")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
                title: t("Content Writing", "ការសរសេរខ្លឹមសារ"),
                description: t(
                  "Professional content creation that engages your audience and drives conversions through compelling storytelling.",
                  "ការបង្កើតខ្លឹមសារប្រកបដោយវិជ្ជាជីវៈដែលទាក់ទាញទស្សនិកជនរបស់អ្នក និងជំរុញការបំប្លែងតាមរយៈការនិទានរឿងដ៏គួរឱ្យទាក់ទាញ។"
                ),
              },
              {
                icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                title: t("UX Research", "ការស្រាវជ្រាវ UX"),
                description: t(
                  "Deep user insights and behavioral analysis to create intuitive experiences that delight your customers.",
                  "ការយល់ដឹងពីអ្នកប្រើប្រាស់យ៉ាងស៊ីជម្រៅ និងការវិភាគអាកប្បកិរិយាដើម្បីបង្កើតបទពិសោធន៍ដែលងាយយល់ដែលធ្វើឱ្យអតិថិជនរបស់អ្នកពេញចិត្ត។"
                ),
              },
              {
                icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
                title: t("Branding", "ម៉ាកយីហោ"),
                description: t(
                  "Strategic brand development that establishes your unique identity and builds lasting emotional connections.",
                  "ការអភិវឌ្ឍម៉ាកយីហោជាយុទ្ធសាស្ត្រដែលបង្កើតអត្តសញ្ញាណពិសេសរបស់អ្នក និងបង្កើតទំនាក់ទំនងអារម្មណ៍យូរអង្វែង។"
                ),
              },
              {
                icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
                title: t("Web Design", "រចនាគេហទំព័រ"),
                description: t(
                  "Beautiful, responsive web designs that captivate visitors and convert them into loyal customers.",
                  "រចនាគេហទំព័រដ៏ស្រស់ស្អាត និងឆ្លើយតបដែលទាក់ទាញអ្នកទស្សនា និងបំប្លែងពួកគេទៅជាអតិថិជនស្មោះត្រង់។"
                ),
              },
            ].map((service, index) => (
              <div
                key={service.title}
                className="group p-8 bg-white rounded-2xl border border-slate-200 hover:border-solar-500/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-navy-950 flex items-center justify-center">
                    <svg className="w-7 h-7 text-solar-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={service.icon} />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-navy-950 mb-3 font-[family-name:var(--font-display)]">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 text-sm font-medium text-navy-950 hover:text-solar-600 transition-colors"
                    >
                      {t("Read More", "អានបន្ថែម")}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-navy-950">
        <div className="mx-auto max-w-7xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-50 tracking-tight font-[family-name:var(--font-display)]">
              {t("Our Latest Projects", "គម្រោងថ្មីៗរបស់យើង")}
            </h2>
            <div className="flex justify-center gap-6 mt-8">
              {[
                t("All", "ទាំងអស់"),
                "UI/UX",
                t("Web Design", "រចនាគេហទំព័រ"),
                t("Branding", "ម៉ាកយីហោ"),
                t("Interaction", "អន្តរកម្ម")
              ].map((filter, index) => (
                <button
                  key={filter}
                  className={`text-sm font-medium transition-colors ${
                    index === 0
                      ? "text-solar-500"
                      : "text-slate-400 hover:text-slate-50"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: t(
                  "Talent.com - Logo, Full Redesign and Branding",
                  "Talent.com - ស្លាកសញ្ញា ការរចនាឡើងវិញពេញលេញ និងម៉ាកយីហោ"
                ),
                description: t(
                  "Talent.com's brand identity using their core values of optimism, transparency and approachability.",
                  "អត្តសញ្ញាណម៉ាកយីហោរបស់ Talent.com ដោយប្រើតម្លៃស្នូលរបស់ពួកគេនៃការសុទិដ្ឋិនិយម តម្លាភាព និងភាពងាយស្រួលទាក់ទង។"
                ),
                image: t("Project 1", "គម្រោង ១"),
              },
              {
                title: t(
                  "Bonfire - Landing Page Design Webby Awards Nomination",
                  "Bonfire - ការរចនាទំព័រចុះចត ការតែងតាំងពានរង្វាន់ Webby"
                ),
                description: t(
                  "Finny platform for generation Z, nominated at the Webby Awards for innovative design approach.",
                  "វេទិកា Finny សម្រាប់ជំនាន់ Z ត្រូវបានតែងតាំងនៅពានរង្វាន់ Webby សម្រាប់វិធីសាស្រ្តរចនាច្នៃប្រឌិត។"
                ),
                image: t("Project 2", "គម្រោង ២"),
              },
            ].map((project, index) => (
              <div key={project.title} className="group">
                <div className="rounded-2xl overflow-hidden bg-navy-800 aspect-[4/3] mb-6 relative">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                    <div className="text-center">
                      <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm">{project.image}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-50 mb-2 font-[family-name:var(--font-display)] group-hover:text-solar-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-navy-950 bg-solar-500 rounded-full hover:bg-solar-400 hover:shadow-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              {t("Load More", "ផ្ទុកបន្ថែម")}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-navy-950 tracking-tight font-[family-name:var(--font-display)]">
              {t("What Say Happy Clients", "អ្វីដែលអតិថិជនពេញចិត្តនិយាយ")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: t(
                  "Working with Angkor Digital transformed our online presence completely. Their attention to detail and strategic approach exceeded our expectations.",
                  "ការធ្វើការជាមួយ Angkor Digital បានផ្លាស់ប្តូរវត្តមានអនឡាញរបស់យើងទាំងស្រុង។ ការយកចិត្តទុកដាក់របស់ពួកគេចំពោះព័ត៌មានលម្អិត និងវិធីសាស្រ្តជាយុទ្ធសាស្ត្រលើសពីការរំពឹងទុករបស់យើង។"
                ),
                name: "Brooklyn Simmons",
                role: t("Marketing Specialist", "អ្នកជំនាញទីផ្សារ"),
                rating: 5,
              },
              {
                quote: t(
                  "The team at Angkor Digital delivered exceptional results. Their creative solutions and professional service made our project a huge success.",
                  "ក្រុមការងារនៅ Angkor Digital បានផ្តល់លទ្ធផលពិសេស។ ដំណោះស្រាយច្នៃប្រឌិត និងសេវាកម្មប្រកបដោយវិជ្ជាជីវៈរបស់ពួកគេបានធ្វើឱ្យគម្រោងរបស់យើងជោគជ័យយ៉ាងធំ។"
                ),
                name: "Jenny Wilson",
                role: t("Design Manager", "អ្នកគ្រប់គ្រងការរចនា"),
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="relative p-8 bg-white rounded-2xl border border-slate-200"
              >
                {/* Quote Icon */}
                <svg
                  className="absolute top-8 right-8 w-10 h-10 text-slate-200"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-slate-600 leading-relaxed mb-6 pr-12">
                  {testimonial.quote}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-200" />
                    <div>
                      <div className="font-semibold text-navy-950">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-slate-500">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < testimonial.rating
                            ? "text-solar-500 fill-solar-500"
                            : "text-slate-300"
                        }`}
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-navy-950">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-50 tracking-tight font-[family-name:var(--font-display)]">
              {t("Blog From Insights", "ប្លក់ពីការយល់ដឹង")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                date: "Jan 03, 2025",
                title: t(
                  "A small business is only as good as its tools and it is totally true.",
                  "អាជីវកម្មតូចមួយល្អតែប៉ុណ្ណឹងអាស្រ័យលើឧបករណ៍របស់វា ហើយវាពិតជាពិត។"
                ),
                image: t("Blog 1", "ប្លក់ ១"),
              },
              {
                date: "Jun 14, 2024",
                title: t(
                  "Collaboration with team members that will help grow your business.",
                  "កិច្ចសហការជាមួយសមាជិកក្រុមដែលនឹងជួយពង្រីកអាជីវកម្មរបស់អ្នក។"
                ),
                image: t("Blog 2", "ប្លក់ ២"),
              },
            ].map((post, index) => (
              <div key={post.title} className="group">
                <div className="rounded-2xl overflow-hidden bg-navy-800 aspect-video mb-6 relative">
                  <div className="absolute inset-0 flex items-center justify-center text-slate-500">
                    <div className="text-center">
                      <svg className="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-sm">{post.image}</p>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mb-3">{post.date}</p>
                <h3 className="text-xl font-semibold text-slate-50 mb-4 font-[family-name:var(--font-display)] group-hover:text-solar-500 transition-colors">
                  {post.title}
                </h3>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-medium text-solar-500 hover:text-solar-400 transition-colors"
                >
                  {t("Read More", "អានបន្ថែម")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter & Footer */}
      <footer className="bg-navy-900 border-t border-navy-800">
        {/* Newsletter */}
        <div className="py-12 px-4 sm:px-6 lg:px-8 bg-solar-500">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-xl font-bold text-navy-950 font-[family-name:var(--font-display)]">
                  {t("Sign Up to Receive Product Updates and More", "ចុះឈ្មោះដើម្បីទទួលបានព័ត៌មានថ្មីៗអំពីផលិតផល និងច្រើនទៀត")}
                </h3>
                <p className="text-navy-800 text-sm">subscribe@angkordigital.co</p>
              </div>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder={t("Enter email address", "បញ្ចូលអាសយដ្ឋានអ៊ីមែល")}
                  className="px-4 py-3 rounded-full bg-navy-950 text-slate-50 placeholder:text-slate-500 border-none focus:outline-none focus:ring-2 focus:ring-navy-700 w-64"
                />
                <button className="px-6 py-3 bg-navy-950 text-slate-50 rounded-full font-semibold hover:bg-navy-800 transition-colors">
                  {t("Subscribe", "ជាវ")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid md:grid-cols-4 gap-12">
              {/* Company Info */}
              <div className="md:col-span-1">
                <span className="text-2xl font-bold text-slate-50 font-[family-name:var(--font-display)]">
                  Angkor Digital
                </span>
                <p className="mt-4 text-slate-400 text-sm leading-relaxed">
                  {t(
                    "Premium digital agency delivering end-to-end solutions for ambitious brands.",
                    "ទីភ្នាក់ងារឌីជីថលកម្រិតខ្ពស់ផ្តល់ដំណោះស្រាយពេញលេញសម្រាប់ម៉ាកយីហោដែលមានមហិច្ឆតា។"
                  )}
                </p>
              </div>

              {/* Office */}
              <div>
                <h4 className="text-sm font-semibold text-slate-50 uppercase tracking-wider mb-4">
                  {t("Office", "ការិយាល័យ")}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t("123, Street 51, Phnom Penh", "១២៣, ផ្លូវ ៥១, ភ្នំពេញ")}
                  <br />
                  {t("Cambodia, C.K.T", "កម្ពុជា")}
                </p>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-sm font-semibold text-slate-50 uppercase tracking-wider mb-4">
                  {t("Contact", "ទំនាក់ទំនង")}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  +855 000 000 000
                  <br />
                  hello@angkordigital.co
                </p>
              </div>

              {/* Social */}
              <div>
                <h4 className="text-sm font-semibold text-slate-50 uppercase tracking-wider mb-4">
                  {t("Follow Us", "តាមដានយើង")}
                </h4>
                <div className="flex gap-4">
                  {["M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z", "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z", "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"].map((path, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center text-slate-400 hover:text-solar-500 hover:bg-navy-700 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                © 2025 Angkor Digital. {t("All rights reserved.", "រក្សាសិទ្ធិគ្រប់យ៉ាង។")}
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                  {t("Terms of Conditions", "ល័ក្ខខ័ណ្ឌ")}
                </a>
                <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                  {t("Privacy Policy", "គោលការណ៍ឯកជនភាព")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
