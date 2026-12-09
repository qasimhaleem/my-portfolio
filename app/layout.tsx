import type { Metadata, Viewport } from "next";
import { Lato, Red_Hat_Mono, Yrsa } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site-url";
import { ThemeProvider } from "@/components/portfolio/ThemeProvider";
import { SplashScreen } from "@/components/portfolio/SplashScreen";
import { SmoothScrollProvider } from "@/components/portfolio/SmoothScrollProvider";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { Showcase3DModal } from "@/components/portfolio/Showcase3DModal";
import { PageTransition } from "@/components/portfolio/PageTransition";

const yrsa = Yrsa({
  subsets: ["latin"],
  variable: "--font-yrsa",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  variable: "--font-redhat-mono",
  display: "swap",
});

const SITE_URL = getSiteUrl();

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#13121b" },
    { media: "(prefers-color-scheme: light)", color: "#fcf8ff" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "./",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.subheadline,
  manifest: "/site.webmanifest",
  keywords: [
    "Muhammad Qasim",
    "Software Engineer",
    "Web Platforms",
    "Global Commerce",
    "Travel Booking Portals",
    "Real-Time Marketplaces",
    "AI Solutions",
    "SafeX Solution",
    "Peshawar",
  ],
  openGraph: {
    type: "website",
    siteName: PROFILE.name,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.subheadline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.role,
      url: SITE_URL,
      email: `mailto:${PROFILE.email}`,
      telephone: PROFILE.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Peshawar",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        name: "Aadil Digital Apex",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Islamia College University, Peshawar",
      },
      sameAs: [PROFILE.safexProfile],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${PROFILE.name} — Portfolio`,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${yrsa.variable} ${lato.variable} ${redHatMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-architect-grid selection:bg-[#4F46E5] selection:text-white">
        <noscript>
          <style>{`#splash-screen{display:none!important}html.spl-lock,html.spl-lock body{overflow:auto!important}`}</style>
        </noscript>
        <ThemeProvider>
          <SplashScreen />
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <Showcase3DModal />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
