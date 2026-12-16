import { SkipLink } from "@/components/SkipLink";
import { ClassMembershipSync } from "@/components/ClassMembershipSync";
import { SyncNotice } from "@/components/SyncNotice";
import { NonDashboardCheckoutRetry } from "@/components/CheckoutRetry";
import { GuestPurchaseReturn } from "@/components/GuestPurchaseReturn";
import { Suspense } from "react";
import { shareImageUrl } from "@/lib/shareImageUrl";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { ScrollToTopOnNavigate } from "@/components/ScrollToTopOnNavigate";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { SuperAmazingFireworks } from "@/components/SuperAmazingFireworks";
import { NativeAppShell } from "@/components/NativeAppShell";
import { THEME_INIT_SCRIPT } from "@/contexts/ThemeContext";
import { STALE_DEPLOY_RELOAD_SCRIPT } from "@/lib/staleDeployReload";
import { SITE_JSON_LD } from "@/lib/siteSchema";
import { SITE_URL } from "@/lib/siteUrl";
import { URL_LANG_INIT_SCRIPT } from "@/lib/urlLanguage";
import { ANALYTICS_INIT_SCRIPT, GA_ID } from "@/lib/privacyRegion";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { VercelPageAnalytics } from "@/components/VercelPageAnalytics";

// viewport-fit=cover (page extends behind the notch/home indicator) is
// only wanted inside the native app shell, where env(safe-area-inset-*)
// padding compensates (globals.css .native-app). On the mobile web it lets
// iOS browser chrome overlap the top of the page, so NativeAppShell adds
// it at runtime only when the TigerTestApp user agent is present.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Free Practice Tests for Driving, School & Work | Tigertest",
    template: "%s | Tigertest",
  },
  description:
    "Free practice tests for driving, school, healthcare, trades and professional exams. Learn with every answer and find the topics to work on next.",
  keywords: [
    "driving test practice",
    "DMV practice test",
    "driving knowledge test",
    "US driving test",
    "state driving test",
    "DMV test questions",
    "driving permit test",
    "driver license test",
    "free driving test",
    "driving test prep",
  ],
  authors: [{ name: "Tigertest" }],
  creator: "Tigertest",
  publisher: "Tigertest",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Tigertest",
    title: "Free Practice Tests for Driving, School & Work | Tigertest",
    description:
      "Free practice tests for driving, school, healthcare and work. Every answer explained.",
    images: [
      {
        url: shareImageUrl("home"),
        width: 1200,
        height: 630,
        alt: "Tigertest: free practice tests for DMV, CDL, nursing and more",
      },
    ],
  },
  // Card type only: X falls back to each page's og:title, og:description and
  // og:image, so a page that sets openGraph never shows this layout's DMV copy.
  twitter: {
    card: "summary_large_image",
  },
  // Small files: every visit fetches the favicon, and the 195 KB tiger.png
  // used here was about 4.6 GB of transfer a week (Nov 2026).
  icons: {
    icon: { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
    shortcut: "/favicon-48.png",
    apple: "/icon-192.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Reloads once when a tab left open across a deploy fails to load
            an old code chunk (lib/staleDeployReload.ts). First, so it is
            listening before any chunk loads. */}
        <script dangerouslySetInnerHTML={{ __html: STALE_DEPLOY_RELOAD_SCRIPT }} />
        {/* Applies the saved colour scheme before first paint so dark-mode
            readers never see a white flash. See contexts/ThemeContext.tsx. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Sets <html lang> for pages written in another language before
            first paint (lib/urlLanguage.ts). */}
        <script dangerouslySetInnerHTML={{ __html: URL_LANG_INIT_SCRIPT }} />
        {/* Google Analytics stays off until it is allowed here: consent in
            the EEA/UK/CH, never on children's tests or for class members
            (lib/privacyRegion.ts). Must run before the gtag script below. */}
        <script dangerouslySetInnerHTML={{ __html: ANALYTICS_INIT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }} />
      </head>
      {/* min-h-screen (100vh) rather than min-h-dvh: dvh resizes as the iOS
          browser toolbar collapses/expands while scrolling, which can leave
          the top of the page stuck behind the toolbar on scroll-up. */}
      <body className="antialiased flex flex-col min-h-screen">
        <NativeAppShell />
        <Providers>
          <SuperAmazingFireworks />
          <ClassMembershipSync />
          <SyncNotice />
          {/* Signs a buyer in when they come back from a guest checkout. */}
          <Suspense fallback={null}>
            <GuestPurchaseReturn />
          </Suspense>
          {/* New pages open at the top with the header in view. */}
          <ScrollToTopOnNavigate />
          <SkipLink />
          <SiteHeader />
          <Suspense fallback={null}><NonDashboardCheckoutRetry /></Suspense>
          <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col">{children}</main>
          <Footer />
          <AnalyticsConsent />
          <VercelPageAnalytics />
        </Providers>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            if (!window['ga-disable-${GA_ID}']) gtag('config', '${GA_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
