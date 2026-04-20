import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import NavigationWrapper from "@/components/NavigationWrapper";
import SkipLink from "@/components/SkipLink";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const siteUrl = "https://angkordigital.co";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0f1a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Angkor Digital | GEO Agency Cambodia — Get Cited by AI",
    template: "%s | Angkor Digital",
  },
  description:
    "Generative Engine Optimization (GEO) agency based in Siem Reap, Cambodia. Free GEO audits, comprehensive reports, and full implementation service so ChatGPT, Claude, Perplexity, and Gemini can discover and cite your brand. Full-service web, mobile, and brand delivery available.",
  keywords: [
    "GEO audit",
    "generative engine optimization",
    "AI visibility audit",
    "llms.txt",
    "AI citation",
    "ChatGPT SEO",
    "Claude search optimization",
    "Perplexity optimization",
    "GEO agency Cambodia",
    "AI SEO Siem Reap",
    "digital agency Cambodia",
    "web development Siem Reap",
    "mobile app development Cambodia",
    "branding agency Siem Reap",
    "UX UI design",
  ],
  authors: [{ name: "Angkor Digital", url: siteUrl }],
  creator: "Angkor Digital",
  publisher: "Angkor Digital Co., Ltd.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "km_KH",
    url: siteUrl,
    siteName: "Angkor Digital",
    title: "Angkor Digital | Premium Digital Agency Cambodia",
    description:
      "Premium B2B digital agency delivering end-to-end solutions for ambitious brands. Web development, mobile apps, branding, UX/UI design, digital marketing, and AI automation.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Angkor Digital - Premium Digital Agency Cambodia",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Angkor Digital | Premium Digital Agency Cambodia",
    description:
      "Premium B2B digital agency delivering end-to-end solutions for ambitious brands.",
    images: ["/og-image.png"],
    creator: "@angkordigital",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en": siteUrl,
      "km": siteUrl,
      "x-default": siteUrl,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
};

// JSON-LD structured data — use @graph so Organization and WebSite can
// reference each other via @id. Additional schemas (BreadcrumbList,
// Service, FAQPage, BlogPosting, LocalBusiness) are attached per-page
// so they ride the same graph topology.
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
      "@id": organizationId,
      name: "Angkor Digital",
      alternateName: "Angkor Digital Co., Ltd.",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.svg`,
      },
      image: `${siteUrl}/og-image.png`,
      description:
        "Premium B2B digital agency delivering end-to-end solutions for ambitious brands. Based in Siem Reap, Cambodia.",
      telephone: "+855 76 277 5645",
      email: "hello@angkordigital.co",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "109 Venus St., Teaksen Khang Tbong",
        addressLocality: "Kok Chak Sangkat, Siem Reap Municipality",
        addressRegion: "Siem Reap Province",
        postalCode: "17000",
        addressCountry: "KH",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.38575122538493,
        longitude: 103.85579233722184,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+855 76 277 5645",
        email: "hello@angkordigital.co",
        availableLanguage: ["English", "Khmer"],
      },
      sameAs: [
        "https://www.linkedin.com/company/angkordigital",
        "https://twitter.com/angkordigital",
        "https://www.facebook.com/angkordigital",
      ],
      foundingDate: "2024",
      areaServed: ["Cambodia", "Southeast Asia", "Worldwide"],
      knowsAbout: [
        "Web Development",
        "Next.js",
        "React",
        "Mobile App Development",
        "UX/UI Design",
        "Brand Identity Design",
        "Digital Marketing",
        "SEO",
        "AI Integration",
        "Workflow Automation",
        "E-commerce",
      ],
      serviceType: [
        "Web Development",
        "Mobile App Development",
        "Brand Identity Design",
        "UX/UI Design",
        "Digital Marketing",
        "AI Automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "Angkor Digital",
      description:
        "Premium B2B digital agency delivering end-to-end solutions for ambitious brands. Web development, mobile apps, branding, UX/UI design, digital marketing, and AI automation.",
      publisher: { "@id": organizationId },
      inLanguage: ["en", "km"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""} />
        <LanguageProvider>
          <SkipLink />
          <NavigationWrapper />
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
