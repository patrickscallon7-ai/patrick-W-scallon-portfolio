import type { Metadata, Viewport } from "next";
import "./globals.css";
import { config } from "@/data/config";
import { Providers } from "@/components/providers";
import SiteHeader from "@/components/site/site-header";
import SiteFooter from "@/components/site/site-footer";
import EasterEggs from "@/components/easter-eggs";

export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: config.title,
  description: config.description,
  authors: [{ name: config.name }],
  openGraph: {
    title: config.title,
    description: config.description,
    url: config.site,
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f6f4ef",
  width: "device-width",
  initialScale: 1,
};

// Person schema with only Patrick's own profile.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.name,
  url: config.site,
  description: config.description,
  sameAs: [config.linkedin, config.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runtime font loading. Falls back to the system stacks in globals.css if blocked. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
          <EasterEggs />
        </Providers>
      </body>
    </html>
  );
}
