import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import NavigationWrapper from "@/components/NavigationWrapper";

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

export const metadata: Metadata = {
  title: "Angkor Digital | Premium Digital Agency Cambodia",
  description:
    "Premium B2B digital agency delivering end-to-end solutions for ambitious brands. Web development, mobile apps, branding, UX/UI design, digital marketing, and AI automation.",
  keywords: [
    "digital agency Cambodia",
    "web development Phnom Penh",
    "mobile app development",
    "branding agency",
    "UX UI design",
    "digital marketing",
    "AI automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <body
        className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <LanguageProvider>
          <NavigationWrapper />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
