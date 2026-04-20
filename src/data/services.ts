export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  name: {
    en: string;
    km: string;
  };
  description: string;
  deliverables: string[];
  targetAudience: string;
  faqs?: FAQ[];
  priceLabel?: string;
}

export interface ServiceCategory {
  id: string;
  name: {
    en: string;
    km: string;
  };
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "geo-audit-and-implementation",
    name: {
      en: "GEO Audit & Implementation",
      km: "ការពិនិត្យ និងអនុវត្ត GEO",
    },
    services: [
      {
        id: "free-audit",
        name: {
          en: "Free GEO Audit",
          km: "ការពិនិត្យ GEO ឥតគិតថ្លៃ",
        },
        description:
          "A 2-3 minute automated audit that measures how visible your website is to AI systems like ChatGPT, Claude, Perplexity, and Gemini. Delivered by email with a 0-100 GEO score across six dimensions and a ranked list of quick wins.",
        deliverables: [
          "Overall GEO score (0-100) with rating band",
          "Six-dimension breakdown: AI Citability, Brand Authority, Content E-E-A-T, Technical GEO, Schema, Platform Optimization",
          "Executive summary and top findings",
          "Quick wins ranked by projected score impact",
          "AI platform readiness across ChatGPT, Claude, Perplexity, Gemini, Bing Copilot",
        ],
        targetAudience:
          "Business owners and marketing leaders curious about their AI visibility. No credit card required.",
        priceLabel: "Free",
        faqs: [
          {
            question: "What is a GEO audit?",
            answer:
              "Generative Engine Optimization (GEO) audits measure how well a website is discovered, understood, and cited by AI systems like ChatGPT, Claude, Perplexity, and Gemini. Traditional SEO optimises for search engine rankings; GEO optimises for AI citation and recommendation. Sites scoring high on GEO see 30-115% more visibility in AI-generated responses (Georgia Tech / Princeton / IIT Delhi 2024 study).",
          },
          {
            question: "How long does the audit take?",
            answer:
              "2-3 minutes. You submit the form, we crawl your homepage, robots.txt, llms.txt, sitemap, and a representative content page, then pass the signals through Claude Sonnet 4 for scoring. The report arrives in your inbox within three minutes.",
          },
          {
            question: "Do I need to pay or sign up?",
            answer:
              "No. The baseline audit is completely free. No credit card, no signup, just a name, URL, and email. You will also receive a follow-up email with personalised quick wins you can implement yourself.",
          },
          {
            question: "Does it audit the whole site or just the homepage?",
            answer:
              "The free audit samples five URLs: your homepage, robots.txt, llms.txt, sitemap.xml, and one representative content page. For deeper analysis across up to 50 pages, our Comprehensive GEO Report ($97) is the next step.",
          },
          {
            question: "Can I audit a competitor's website?",
            answer:
              "Yes. GEO audits run on any public URL. No authentication is required on the target site. Benchmarking against competitors is one of the most popular uses of the free audit.",
          },
          {
            question: "What happens to my email address?",
            answer:
              "We use it to send your report and one follow-up email with recommended next steps. We do not sell email addresses and we honour unsubscribe requests immediately.",
          },
        ],
      },
      {
        id: "comprehensive-report",
        name: {
          en: "Comprehensive GEO Report",
          km: "របាយការណ៍ GEO ពេញលេញ",
        },
        description:
          "A 30-page PDF deep-dive that audits up to 50 pages, validates schema against Google Rich Results, benchmarks brand visibility across five AI platforms, and delivers a 30-day prioritised action plan with before/after projections.",
        deliverables: [
          "Full 50-page site crawl with per-page scoring",
          "Per-page issue list (critical / high / medium / low severity)",
          "Schema validation against Google Rich Results + schema.org validator",
          "Brand benchmark across ChatGPT, Perplexity, Claude, Gemini, Bing Copilot with live query tests",
          "30-page PDF report with executive summary, category deep-dives, and 30-day action plan",
          "Projected score lift if quick wins are shipped",
          "60-minute consultation call to walk through findings",
        ],
        targetAudience:
          "Marketing leaders and agency owners who need a defensible GEO plan ready to hand to a development team or agency.",
        priceLabel: "$97 USD",
        faqs: [
          {
            question: "How is this different from the free audit?",
            answer:
              "The free audit samples five URLs and a single Claude scoring pass. The comprehensive report crawls up to 50 pages, runs live brand-visibility queries against ChatGPT, Perplexity, Claude, Gemini, and Bing Copilot, validates your schema against Google Rich Results, and packages everything into a 30-page PDF with a 30-day action plan. It also includes a 60-minute consultation call.",
          },
          {
            question: "How long does delivery take?",
            answer:
              "Within three business days of payment. You will receive the PDF by email plus a calendar link to book the 60-minute consultation.",
          },
          {
            question: "What payment methods do you accept?",
            answer:
              "Credit card (via Stripe) or bank transfer for Cambodian clients. Invoice available on request for organisations.",
          },
          {
            question: "Is it worth the money if we are too small to implement?",
            answer:
              "Only if you plan to act on it. For very small sites with <5 pages the free audit is usually sufficient. The comprehensive report pays back for sites with 20+ pages, multiple services, or meaningful search traffic to lose.",
          },
          {
            question: "Do you re-audit after I implement the fixes?",
            answer:
              "Yes. Every comprehensive report includes one complimentary re-audit 30-60 days after delivery to measure lift. Additional re-audits are $47.",
          },
          {
            question: "Can you implement the recommendations for me?",
            answer:
              "Yes — that is our GEO Implementation service (Foundation and Content tiers). The comprehensive report fully briefs our implementation team so there is no discovery cost on the retainer.",
          },
        ],
      },
      {
        id: "foundation",
        name: {
          en: "GEO Implementation: Foundation",
          km: "ការអនុវត្ត GEO: មូលដ្ឋាន",
        },
        description:
          "Structural uplift that takes a site from baseline to a 'GEO-ready' score (typically +20-30 points in 2-4 weeks). Fixes SSR rendering, schema, llms.txt, sitemap signals, AI crawler access, and canonical URLs. The same work we did on our own site (27 → 48 and climbing).",
        deliverables: [
          "Full Phase 1A structural uplift: SSR content, llms.txt, AI crawler allow directives",
          "Full JSON-LD @graph with Organization, LocalBusiness, WebSite, BreadcrumbList, Service schemas",
          "Per-page lastmod via git commit time, per-page canonical, hreflang alternates",
          "1200x630 PNG OG image generation and metadata",
          "Full Phase 1B data layer: NAP consistency, stats reconciliation, LocalBusiness with geo-coordinates and opening hours",
          "Service + OfferCatalog schema on every service page",
          "BlogPosting schema with Person (author) on every blog post",
          "Re-audit at completion confirming the score lift",
        ],
        targetAudience:
          "Businesses with an existing site scoring below 50/100 who need the structural foundations fixed before investing in content.",
        priceLabel: "Retainer · priced on enquiry",
        faqs: [
          {
            question: "How long does Foundation take?",
            answer:
              "Typical delivery is 2-4 weeks depending on site complexity and technology stack. We work in atomic, revertable commits so your team can review progressively rather than waiting for a big-bang handoff.",
          },
          {
            question: "Do you work on WordPress or only Next.js?",
            answer:
              "We specialise in Next.js, React, Astro, and static sites. For WordPress we partner with a specialist and project-manage the delivery. Happy to scope a WordPress engagement on request.",
          },
          {
            question: "What score lift should we expect?",
            answer:
              "Our own site moved from 27 to 48 in two sessions — a +21 point composite lift — almost entirely from Technical GEO and Schema work. Most Foundation retainers deliver +15-25 composite points on the exit re-audit. Lift depends on your starting point and how much placeholder / non-SSR content existed.",
          },
          {
            question: "Do you guarantee AI citations?",
            answer:
              "No one credibly can. AI citation depends on brand authority, third-party signals, and the model's own training data — factors outside any on-site fix. Foundation makes you technically eligible to be cited, which is the necessary-but-not-sufficient condition.",
          },
        ],
      },
      {
        id: "content",
        name: {
          en: "GEO Implementation: Content",
          km: "ការអនុវត្ត GEO: មាតិកា",
        },
        description:
          "Deep content programme that lifts a Foundation-ready site to a 'Good' or 'Excellent' GEO rating (typically 60-75+). Produces FAQ content, team and author pages, case studies, thought-leadership articles, and llms-full.txt — all with GEO-optimised structure.",
        deliverables: [
          "45-70 FAQ question/answer blocks across service pages with FAQPage schema",
          "/team page with Person schema for every team member and author attribution across the blog",
          "3-6 published case studies at /work/[slug] with Article + Person schema",
          "Expanded llms.txt + new llms-full.txt for AI discovery",
          "12+ thought-leadership blog posts tuned for AI citation (stats blocks, Q&A structure, stepped HowTo content)",
          "Knowledge hub and glossary pages for topical authority",
          "Monthly re-audit for 90 days tracking score trajectory",
        ],
        targetAudience:
          "Brands that have completed Foundation (or shipped it themselves) and want to move from 'AI-visible' to 'AI-preferred' in their category.",
        priceLabel: "Retainer · priced on enquiry",
        faqs: [
          {
            question: "How long does Content take?",
            answer:
              "Content runs as a 60-120 day programme depending on scope. The first 30 days focus on FAQ and team pages (highest-yield). Case studies and thought-leadership run across months 2-4.",
          },
          {
            question: "Do you write the content or do we?",
            answer:
              "Both models are available. Our writers draft everything in bilingual English/Khmer with AI-citability structure built in, or we train your team and review. Either way, all content ships with FAQ / Article / Person schema correctly wired.",
          },
          {
            question: "Can I see samples?",
            answer:
              "Yes — our own site is the working sample. See /work/angkor-digital-geo-uplift for the full case study of how we lifted our own GEO score, and /reports for the underlying audit data.",
          },
          {
            question: "What if our brand has zero presence (LinkedIn shell, no YouTube)?",
            answer:
              "Platform activation is optional add-on scope on the Content retainer. We help you activate LinkedIn, launch a YouTube channel, and build a Reddit/press cadence where appropriate. AI models need corroborating third-party sources; we help you create them.",
          },
        ],
      },
    ],
  },
  {
    id: "web-development",
    name: {
      en: "Web Development",
      km: "ការអភិវឌ្ឍន៍គេហទំព័រ",
    },
    services: [
      {
        id: "custom-website-design",
        name: {
          en: "Custom Website Design",
          km: "ការរចនាគេហទំព័រផ្ទាល់ខ្លួន",
        },
        description:
          "Transform your digital presence with bespoke website designs that captivate audiences and drive conversions.",
        deliverables: [
          "Custom responsive design",
          "Interactive prototypes",
          "Design system documentation",
          "Performance-optimized assets",
        ],
        targetAudience:
          "Mid-market to enterprise companies seeking differentiated digital experiences",
      },
      {
        id: "ecommerce-solutions",
        name: {
          en: "E-commerce Solutions",
          km: "ដំណោះស្រាយពាណិជ្ជកម្មអេឡិចត្រូនិក",
        },
        description:
          "Build scalable online stores that convert browsers into buyers with seamless checkout flows.",
        deliverables: [
          "Custom storefront development",
          "Payment gateway integration",
          "Inventory & order management",
          "Analytics dashboard setup",
        ],
        targetAudience: "Retail brands, D2C companies, and B2B wholesalers",
      },
      {
        id: "web-application-development",
        name: {
          en: "Web Application Development",
          km: "ការអភិវឌ្ឍន៍កម្មវិធីគេហទំព័រ",
        },
        description:
          "Engineer powerful web applications that solve complex business challenges using modern frameworks.",
        deliverables: [
          "Full-stack application development",
          "API design & integration",
          "Database architecture",
          "Security implementation & testing",
        ],
        targetAudience:
          "SaaS companies, enterprises, and startups with custom software needs",
      },
      {
        id: "landing-pages",
        name: {
          en: "Landing Pages & Microsites",
          km: "ទំព័រចុះភ្ជាប់",
        },
        description:
          "Launch high-converting landing pages optimized for measurable marketing results.",
        deliverables: [
          "Conversion-focused design",
          "A/B testing setup",
          "Lead capture integration",
          "Performance tracking",
        ],
        targetAudience:
          "Marketing teams running campaigns, product launches, or lead generation programs",
      },
    ],
  },
  {
    id: "mobile-development",
    name: {
      en: "Mobile Development",
      km: "ការអភិវឌ្ឍន៍កម្មវិធីទូរស័ព្ទ",
    },
    services: [
      {
        id: "ios-development",
        name: {
          en: "iOS App Development",
          km: "ការអភិវឌ្ឍន៍កម្មវិធី iOS",
        },
        description:
          "Create polished, native iOS applications that leverage the full power of Apple's ecosystem.",
        deliverables: [
          "Native iOS application",
          "App Store optimization",
          "Push notification setup",
          "Analytics integration",
        ],
        targetAudience:
          "Businesses targeting premium mobile users and Apple ecosystem integration",
      },
      {
        id: "android-development",
        name: {
          en: "Android App Development",
          km: "ការអភិវឌ្ឍន៍កម្មវិធី Android",
        },
        description:
          "Reach the world's largest mobile platform with performant Android applications using Kotlin.",
        deliverables: [
          "Native Android application",
          "Google Play Store optimization",
          "Material Design implementation",
          "Cross-device compatibility testing",
        ],
        targetAudience:
          "Companies seeking broad market reach and Android-first audiences",
      },
      {
        id: "cross-platform",
        name: {
          en: "Cross-Platform Apps",
          km: "កម្មវិធីឆ្លងវេទិកា",
        },
        description:
          "Maximize efficiency with cross-platform development using React Native or Flutter.",
        deliverables: [
          "Cross-platform codebase (iOS & Android)",
          "Native module integration",
          "CI/CD pipeline setup",
          "Over-the-air update system",
        ],
        targetAudience:
          "Startups and businesses optimizing development costs without sacrificing quality",
      },
    ],
  },
  {
    id: "brand-identity",
    name: {
      en: "Brand & Identity",
      km: "ម៉ាក និងអត្តសញ្ញាណ",
    },
    services: [
      {
        id: "brand-strategy",
        name: {
          en: "Brand Strategy",
          km: "យុទ្ធសាស្រ្តម៉ាក",
        },
        description:
          "Define your market position with strategic brand foundations that differentiate you from competitors.",
        deliverables: [
          "Brand positioning framework",
          "Competitive analysis",
          "Value proposition development",
          "Brand architecture",
        ],
        targetAudience:
          "Companies launching, repositioning, or scaling their brand presence",
      },
      {
        id: "visual-identity",
        name: {
          en: "Visual Identity Design",
          km: "ការរចនាអត្តសញ្ញាណមើលឃើញ",
        },
        description:
          "Craft distinctive visual identities that communicate your brand essence at every touchpoint.",
        deliverables: [
          "Logo design & variations",
          "Color palette & typography system",
          "Iconography & graphic elements",
          "Brand pattern library",
        ],
        targetAudience:
          "New ventures, rebranding initiatives, and companies seeking visual refresh",
      },
      {
        id: "brand-guidelines",
        name: {
          en: "Brand Guidelines",
          km: "គោលការណ៍ម៉ាក",
        },
        description:
          "Document your brand for consistent execution across teams and partners.",
        deliverables: [
          "Digital brand guidelines document",
          "Usage rules & examples",
          "Template library",
          "Asset management system setup",
        ],
        targetAudience:
          "Growing organizations with multiple stakeholders managing brand assets",
      },
    ],
  },
  {
    id: "ux-ui-design",
    name: {
      en: "UX/UI Design",
      km: "ការរចនា UX/UI",
    },
    services: [
      {
        id: "user-research",
        name: {
          en: "User Research & Strategy",
          km: "ការស្រាវជ្រាវអ្នកប្រើប្រាស់ និងយុទ្ធសាស្រ្ត",
        },
        description:
          "Ground your product decisions in real user insights through qualitative and quantitative research.",
        deliverables: [
          "User interviews & surveys",
          "Persona development",
          "Journey mapping",
          "Research insights report",
        ],
        targetAudience:
          "Product teams validating concepts or optimizing existing experiences",
      },
      {
        id: "interface-design",
        name: {
          en: "Interface Design",
          km: "ការរចនាចំណុចប្រទាក់",
        },
        description:
          "Design intuitive interfaces that users understand instantly, balancing business objectives with user needs.",
        deliverables: [
          "High-fidelity UI mockups",
          "Component specifications",
          "Interaction documentation",
          "Design handoff files",
        ],
        targetAudience:
          "Product companies building digital products and applications",
      },
      {
        id: "prototyping-testing",
        name: {
          en: "Prototyping & Testing",
          km: "ការបង្កើតគំរូ និងការសាកល្បង",
        },
        description:
          "Validate ideas before investing in development with interactive prototypes and usability tests.",
        deliverables: [
          "Interactive prototypes",
          "Usability test sessions",
          "Test results analysis",
          "Iteration recommendations",
        ],
        targetAudience:
          "Teams seeking validation before committing development resources",
      },
      {
        id: "design-systems",
        name: {
          en: "Design Systems",
          km: "ប្រព័ន្ធរចនា",
        },
        description:
          "Scale your design operations with systematic approaches that accelerate development.",
        deliverables: [
          "Component library (Figma)",
          "Documentation & usage guidelines",
          "Code-ready specifications",
          "Governance framework",
        ],
        targetAudience:
          "Product organizations managing multiple products or large design teams",
      },
    ],
  },
  {
    id: "social-media-marketing",
    name: {
      en: "Social Media Marketing",
      km: "ទីផ្សារប្រព័ន្ធផ្សព្វផ្សាយសង្គម",
    },
    services: [
      {
        id: "tiktok-marketing",
        name: {
          en: "TikTok Marketing & Ads",
          km: "ទីផ្សារ និងការផ្សាយពាណិជ្ជកម្ម TikTok",
        },
        description:
          "Capture attention on the world's fastest-growing platform with trends and creator partnerships.",
        deliverables: [
          "Content strategy & calendar",
          "Video production",
          "Paid campaign management",
          "Performance reporting",
        ],
        targetAudience:
          "Consumer brands targeting Gen Z and Millennial audiences",
      },
      {
        id: "instagram-strategy",
        name: {
          en: "Instagram Strategy & Content",
          km: "យុទ្ធសាស្រ្ត និងមាតិកា Instagram",
        },
        description:
          "Build engaged communities on Instagram with strategic content and growth tactics.",
        deliverables: [
          "Content strategy & planning",
          "Visual content creation",
          "Community management",
          "Growth & engagement reporting",
        ],
        targetAudience:
          "Lifestyle, fashion, food, and consumer brands building visual communities",
      },
      {
        id: "linkedin-b2b",
        name: {
          en: "LinkedIn B2B Marketing",
          km: "ទីផ្សារ B2B LinkedIn",
        },
        description:
          "Establish thought leadership and generate leads on the world's professional network.",
        deliverables: [
          "Executive thought leadership content",
          "Company page optimization",
          "Sponsored content campaigns",
          "Lead generation programs",
        ],
        targetAudience:
          "B2B companies, professional services, and executive personal branding",
      },
      {
        id: "influencer-partnerships",
        name: {
          en: "Influencer Partnerships",
          km: "ភាពជាដៃគូជាមួយ Influencer",
        },
        description:
          "Amplify your reach through strategic creator collaborations that authentically connect your brand.",
        deliverables: [
          "Influencer identification & vetting",
          "Partnership negotiation",
          "Campaign coordination",
          "ROI measurement & reporting",
        ],
        targetAudience:
          "Brands seeking authentic endorsements and expanded reach",
      },
    ],
  },
  {
    id: "digital-marketing",
    name: {
      en: "Digital Marketing",
      km: "ទីផ្សារឌីជីថល",
    },
    services: [
      {
        id: "seo",
        name: {
          en: "Search Engine Optimization (SEO)",
          km: "ការធ្វើឱ្យប្រសើរម៉ាស៊ីនស្វែងរក",
        },
        description:
          "Increase organic visibility and drive qualified traffic through technical and content SEO.",
        deliverables: [
          "Technical SEO audit & fixes",
          "Keyword strategy",
          "Content optimization",
          "Link building campaigns",
        ],
        targetAudience:
          "Companies seeking sustainable organic growth and reduced paid media dependency",
      },
      {
        id: "ppc",
        name: {
          en: "Paid Advertising (PPC)",
          km: "ការផ្សាយពាណិជ្ជកម្មបង់ប្រាក់",
        },
        description:
          "Maximize return on ad spend across Google, Meta, and programmatic channels.",
        deliverables: [
          "Campaign strategy & setup",
          "Ad creative development",
          "Bid management & optimization",
          "Conversion tracking & attribution",
        ],
        targetAudience:
          "Growth-focused companies with defined CAC targets and scaling ambitions",
      },
      {
        id: "email-marketing",
        name: {
          en: "Email Marketing Campaigns",
          km: "យុទ្ធនាការទីផ្សារអ៊ីមែល",
        },
        description:
          "Nurture leads and retain customers through strategic email programs and automated journeys.",
        deliverables: [
          "Email strategy & segmentation",
          "Template design & development",
          "Automation workflow setup",
          "A/B testing & optimization",
        ],
        targetAudience:
          "E-commerce, SaaS, and B2B companies with email subscriber bases",
      },
      {
        id: "analytics-reporting",
        name: {
          en: "Analytics & Reporting",
          km: "ការវិភាគ និងរបាយការណ៍",
        },
        description:
          "Transform data into actionable insights with comprehensive analytics implementations.",
        deliverables: [
          "Analytics implementation (GA4, etc.)",
          "Custom dashboard development",
          "Attribution modeling",
          "Monthly performance reports",
        ],
        targetAudience:
          "Marketing teams seeking clarity on performance and ROI",
      },
    ],
  },
  {
    id: "ai-automation",
    name: {
      en: "AI & Automation",
      km: "AI និងស្វ័យប្រវត្តិកម្ម",
    },
    services: [
      {
        id: "ai-chatbots",
        name: {
          en: "AI Chatbots & Virtual Assistants",
          km: "AI Chatbots និងជំនួយការនិម្មិត",
        },
        description:
          "Deploy intelligent conversational interfaces that serve customers 24/7 at scale.",
        deliverables: [
          "Custom chatbot development",
          "Natural language training",
          "Platform integration",
          "Performance monitoring dashboard",
        ],
        targetAudience:
          "Customer service teams and sales organizations seeking scale",
      },
      {
        id: "workflow-automation",
        name: {
          en: "Workflow Automation",
          km: "ស្វ័យប្រវត្តិកម្មលំហូរការងារ",
        },
        description:
          "Eliminate manual processes with intelligent automation that frees your team for higher-value work.",
        deliverables: [
          "Process audit & opportunity mapping",
          "Automation implementation",
          "Integration development",
          "Training & documentation",
        ],
        targetAudience: "Operations teams with repetitive manual processes",
      },
      {
        id: "ai-analytics",
        name: {
          en: "AI-Powered Analytics",
          km: "ការវិភាគដោយ AI",
        },
        description:
          "Unlock predictive insights with machine learning that forecast trends and surface opportunities.",
        deliverables: [
          "Predictive model development",
          "Data pipeline setup",
          "Insight dashboard",
          "Model maintenance plan",
        ],
        targetAudience:
          "Data-driven organizations seeking competitive advantage through AI",
      },
      {
        id: "custom-ai",
        name: {
          en: "Custom AI Solutions",
          km: "ដំណោះស្រាយ AI ផ្ទាល់ខ្លួន",
        },
        description:
          "Solve unique business challenges with bespoke AI applications from computer vision to NLP.",
        deliverables: [
          "Requirements analysis",
          "Custom model development",
          "API & integration",
          "Ongoing model optimization",
        ],
        targetAudience:
          "Enterprises with unique AI use cases requiring custom development",
      },
    ],
  },
  {
    id: "content-creative",
    name: {
      en: "Content & Creative",
      km: "មាតិកា និងការច្នៃប្រឌិត",
    },
    services: [
      {
        id: "video-production",
        name: {
          en: "Video Production",
          km: "ការផលិតវីដេអូ",
        },
        description:
          "Tell your story through compelling video content from concept to final cut.",
        deliverables: [
          "Creative concept development",
          "Professional production",
          "Post-production & editing",
          "Multi-format delivery",
        ],
        targetAudience:
          "Brands requiring brand films, product videos, testimonials, and social content",
      },
      {
        id: "motion-graphics",
        name: {
          en: "Motion Graphics & Animation",
          km: "ក្រាហ្វិកចលនា និង Animation",
        },
        description:
          "Bring concepts to life with dynamic motion design that explains complex ideas.",
        deliverables: [
          "Animation concept & storyboard",
          "2D/3D motion graphics",
          "Explainer videos",
          "Social media animations",
        ],
        targetAudience:
          "Companies communicating complex products, services, or concepts",
      },
      {
        id: "photography",
        name: {
          en: "Photography",
          km: "ការថតរូប",
        },
        description:
          "Capture your brand through professional photography that elevates your marketing materials.",
        deliverables: [
          "Photo shoot planning & direction",
          "Professional photography",
          "Post-processing & retouching",
          "Asset library organization",
        ],
        targetAudience:
          "E-commerce, hospitality, and brands requiring original imagery",
      },
      {
        id: "copywriting",
        name: {
          en: "Copywriting & Content Strategy",
          km: "ការសរសេរ និងយុទ្ធសាស្រ្តមាតិកា",
        },
        description:
          "Craft words that connect and convert with messaging frameworks that resonate.",
        deliverables: [
          "Messaging framework",
          "Website copy",
          "Marketing collateral",
          "Content calendar & production",
        ],
        targetAudience:
          "Companies refining their voice or scaling content production",
      },
    ],
  },
  {
    id: "consulting-strategy",
    name: {
      en: "Consulting & Strategy",
      km: "ការប្រឹក្សា និងយុទ្ធសាស្រ្ត",
    },
    services: [
      {
        id: "digital-transformation",
        name: {
          en: "Digital Transformation",
          km: "ការបំលែងឌីជីថល",
        },
        description:
          "Navigate the digital landscape with expert guidance and roadmaps for successful transformation.",
        deliverables: [
          "Digital maturity assessment",
          "Transformation roadmap",
          "Technology recommendations",
          "Change management plan",
        ],
        targetAudience:
          "Traditional businesses modernizing operations and customer experiences",
      },
      {
        id: "growth-strategy",
        name: {
          en: "Growth Strategy",
          km: "យុទ្ធសាស្រ្តកំណើន",
        },
        description:
          "Accelerate business growth with data-driven strategies and playbooks for sustainable scaling.",
        deliverables: [
          "Growth audit & opportunity analysis",
          "Channel strategy",
          "Experimentation framework",
          "Growth playbook",
        ],
        targetAudience:
          "Startups and scale-ups seeking structured growth approaches",
      },
      {
        id: "technology-consulting",
        name: {
          en: "Technology Consulting",
          km: "ការប្រឹក្សាបច្ចេកវិទ្យា",
        },
        description:
          "Make informed technology decisions with expert guidance that aligns with business objectives.",
        deliverables: [
          "Technology assessment",
          "Architecture recommendations",
          "Vendor evaluation",
          "Implementation oversight",
        ],
        targetAudience:
          "Organizations facing technology decisions or modernization needs",
      },
      {
        id: "workshops-training",
        name: {
          en: "Workshops & Training",
          km: "សិក្ខាសាលា និងការបណ្តុះបណ្តាល",
        },
        description:
          "Build internal capabilities through hands-on learning that transfers knowledge and develops skills.",
        deliverables: [
          "Custom workshop curriculum",
          "Interactive session facilitation",
          "Training materials",
          "Follow-up resources",
        ],
        targetAudience:
          "Teams seeking to develop digital, design, or marketing capabilities",
      },
    ],
  },
];

// Navigation menu items — link directly to dedicated /services/[slug] pages
// so AI crawlers can follow them to deep content rather than homepage anchors.
export const navigationItems = serviceCategories.map((category) => ({
  id: category.id,
  name: category.name,
  href: `/services/${category.id}`,
}));
