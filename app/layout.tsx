import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Navbar } from "@/components/layout/navigation/navbar";
import { ThemeShortcut } from "@/components/theme/theme-shortcut";
import { EggListener } from "@/components/fun/egg-listener";
import { OfflineBanner } from "@/components/layout/overlays/offline-banner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import FooterSection from "@/components/layout/site-chrome/footer";
import { siteConfig } from "@/lib/metadata";
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ML Simulations - Interactive Machine Learning Education",
    template: "%s | ML Simulations",
  },
  description: siteConfig.description,
  keywords: [
    "machine learning",
    "interactive simulations",
    "gradient descent",
    "linear regression",
    "logistic regression",
    "ML education",
    "visual learning",
    "data science",
    "deep learning",
    "neural networks",
  ],
  authors: [{ name: "Keval" }],
  creator: "Keval",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "ML Simulations - Interactive Machine Learning Education",
    description:
      "Watch machine learning algorithms come alive through interactive visualizations. Adjust parameters, see results instantly.",
    images: [{ url: "/twitter-image.png", width: 1730, height: 909 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ML Simulations - Interactive Machine Learning Education",
    description:
      "Watch machine learning algorithms come alive through interactive visualizations.",
    images: ["/twitter-image.png"],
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data: Organization + WebSite for rich results / AI engines.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        description: siteConfig.description,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: `${siteConfig.url}/contact`,
            availableLanguage: ["English"],
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        sameAs: [
          "https://github.com/HetPatel0/ml_simulation",
          "https://x.com/Het1501",
          "https://www.linkedin.com/in/het-bhuva-b1330b332/",
        ],
        knowsAbout: [
          "machine learning simulations",
          "interactive machine learning",
          "gradient descent",
          "linear regression",
          "logistic regression",
          "decision trees",
          "naive bayes",
          "support vector regression",
          "kernel methods",
        ],
        keywords:
          "machine learning simulations, interactive machine learning, ML education, gradient descent visualization",
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:shadow-md"
            >
              Skip to content
            </a>
            <ThemeShortcut />
            <SmoothScroll />
            <EggListener />
            <OfflineBanner />
            <Navbar />
            <main id="main" className="flex-1">{children}</main>

            <FooterSection />
            <Toaster />
            <Analytics />
            <SpeedInsights />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
