import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { CookieConsentProvider } from "@/context/CookieConsentContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ReadyToPlanSection } from "@/components/common/ReadyToPlanSection";
import { FloatingReviewButtons } from "@/components/FloatingReviewButtons";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CookieConsent } from "@/components/CookieConsent";
import { DynamicBackground } from "@/components/DynamicBackground";
import { PageLoader } from "@/components/PageLoader";
import { COMPANY_INFO } from "@/data/company";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://3cceylontours.com"),
  title: {
    default: "3C Ceylon Tours | Sri Lanka Tours & Travel",
    template: "%s | 3C Ceylon Tours",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "apple-touch-icon-precomposed",
        url: "/apple-touch-icon-precomposed.png",
      },
    ],
  },
  manifest: "/site.webmanifest",
  description:
    "Discover Sri Lanka with 3C Ceylon Tours. Explore tailor-made tour packages, cultural heritage, wildlife safaris, beautiful beaches and unforgettable travel experiences.",
  keywords: [
    "Sri Lanka tour packages",
    "Sri Lanka travel agency",
    "Sri Lanka private tours",
    "Sri Lanka holiday packages",
    "Sri Lanka honeymoon tours",
    "Sri Lanka wildlife safari tours",
    "tailor-made Sri Lanka tours",
    "tailor-made tour packages",
    "best places to visit in Sri Lanka",
    "Sri Lanka tours and travel",
    "Sri Lanka chauffeur guide",
    "3C Ceylon Tours"
  ],
  authors: [{ name: "3C Ceylon Tours (Pvt) Ltd", url: "https://3cceylontours.com" }],
  creator: "3C Ceylon Tours",
  publisher: "3C Ceylon Tours (Pvt) Ltd",
  alternates: {
    canonical: "https://3cceylontours.com",
  },
  openGraph: {
    title: "3C Ceylon Tours | Sri Lanka Tours & Travel",
    description: "Discover Sri Lanka with 3C Ceylon Tours. Explore tailor-made tour packages, cultural heritage, wildlife safaris, beautiful beaches and unforgettable travel experiences.",
    url: "https://3cceylontours.com",
    siteName: "3C Ceylon Tours",
    images: [
      {
        url: "/images/welcome-srilanka.jpg",
        width: 1200,
        height: 630,
        alt: "3C Ceylon Tours - Discover the Soul of Sri Lanka",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "3C Ceylon Tours | Sri Lanka Tours & Travel",
    description: "Discover Sri Lanka with 3C Ceylon Tours. Explore tailor-made tour packages, cultural heritage, wildlife safaris, beautiful beaches and unforgettable travel experiences.",
    images: ["/images/welcome-srilanka.jpg"],
    creator: "@3cceylontours",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const travelAgencyJsonLd = {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "TouristInformationCenter"],
    "name": COMPANY_INFO.name,
    "legalName": COMPANY_INFO.legalName,
    "url": "https://3cceylontours.com",
    "logo": "https://3cceylontours.com/images/logo.png",
    "image": "https://3cceylontours.com/images/welcome-srilanka.jpg",
    "description": COMPANY_INFO.description,
    "slogan": COMPANY_INFO.slogan,
    "telephone": [COMPANY_INFO.phone, COMPANY_INFO.phoneSecondary],
    "email": COMPANY_INFO.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": COMPANY_INFO.address.street,
      "addressLocality": COMPANY_INFO.address.city,
      "addressRegion": COMPANY_INFO.address.province,
      "postalCode": COMPANY_INFO.address.postalCode,
      "addressCountry": "LK"
    }
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${manrope.variable} font-sans`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="apple-touch-icon-precomposed" sizes="180x180" href="/apple-touch-icon-precomposed.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="preload"
          as="video"
          type="video/mp4"
          href="/videos/loader.mp4"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero/triumphant-overlook-above-misty-valley.png"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(travelAgencyJsonLd) }}
        />
      </head>
      <body className="font-sans flex flex-col min-h-screen bg-[#FAF8F2] text-[#172334] antialiased selection:bg-[#18F000] selection:text-black">
        <PageLoader />
        <CookieConsentProvider>
          <LanguageProvider>
            <Header />
            <main className="flex-grow relative z-10">{children}</main>
            <TestimonialsSection />
            <ReadyToPlanSection />
            <Footer />
            <FloatingReviewButtons />
            <FloatingWhatsApp />
            <CookieConsent />
          </LanguageProvider>
        </CookieConsentProvider>
      </body>
    </html>
  );
}
