import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { siteSchema } from "@/lib/seo";
import { byRegion, LANG, REGION, SITE_URLS } from "@/lib/region";
import "./globals.css";

import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { AnalyticsEvents } from "@/components/analytics-events";

// Serif for headings and long-form reading (variable, with optical sizing:
// large sizes get the tighter display cut automatically). Italic is kept for
// Act titles in citations, as in legal writing.
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

// Sans for interface, labels and short copy.
const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const AU_METADATA: Metadata = {
  metadataBase: new URL(SITE_URLS.au),
  title: {
    default: "Grace Advisory — AFSL, Credit Licence & AML/CTF Compliance Consulting · Australia",
    template: "%s · Grace Advisory",
  },
  description:
    "Boutique AFSL, Australian Credit Licence (ACL) and AML/CTF compliance consulting in Australia. Tailored advisory from licence application to ongoing monitoring — for financial services firms, credit businesses and AML/CTF reporting entities.",
  keywords: [
    "AFSL compliance",
    "AFSL application",
    "Australian credit licence application",
    "ACL compliance consultant",
    "ASIC credit licence",
    "responsible manager credit licence",
    "responsible lending",
    "AML/CTF compliance",
    "AUSTRAC registration",
    "Tranche 2 reforms",
    "RG 105",
    "Responsible Manager",
    "compliance consulting Australia",
    "regulatory compliance",
    "Brisbane compliance consultant",
  ],
  authors: [{ name: "Grace Advisory" }],
  creator: "Grace Advisory",
  publisher: "Grace Advisory",
  formatDetection: { telephone: false, email: false, address: false },
  alternates: {
    canonical: "/",
    languages: {
      "en-AU": `${SITE_URLS.au}/`,
      "en-NZ": `${SITE_URLS.nz}/`,
      "x-default": `${SITE_URLS.au}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://graceadvisory.com.au/",
    siteName: "Grace Advisory",
    title: "Grace Advisory — AFSL, Credit Licence & AML/CTF Compliance Consulting · Australia",
    description:
      "Boutique AFSL, Australian Credit Licence and AML/CTF advisory for Australia's regulated firms — from licence application to ongoing monitoring.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Grace Advisory — Compliance, conducted with grace.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grace Advisory — AFSL, Credit Licence & AML/CTF Compliance Consulting",
    description:
      "Boutique AFSL, Australian Credit Licence and AML/CTF advisory for Australia's regulated firms.",
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "geo.region": "AU-QLD",
    "geo.placename": "Brisbane",
    "geo.position": "-27.481;153.011",
    ICBM: "-27.481, 153.011",
  },
};

const NZ_METADATA: Metadata = {
  metadataBase: new URL(SITE_URLS.nz),
  title: {
    default: "Grace Advisory — FMA Licensing & AML/CFT Compliance Consulting · New Zealand",
    template: "%s · Grace Advisory",
  },
  description:
    "Boutique compliance consulting for New Zealand's financial service providers — FSPR registration, FAP and market services licensing, AML/CFT programmes, independent audits and ongoing monitoring.",
  keywords: [
    "FAP licence",
    "financial advice provider licence",
    "FSPR registration",
    "FMA licensing",
    "AML/CFT compliance",
    "AML/CFT programme",
    "AML/CFT independent audit",
    "goAML reporting",
    "compliance consulting New Zealand",
    "regulatory compliance NZ",
  ],
  authors: [{ name: "Grace Advisory" }],
  creator: "Grace Advisory",
  publisher: "Grace Advisory",
  formatDetection: { telephone: false, email: false, address: false },
  alternates: {
    canonical: "/",
    languages: {
      "en-AU": `${SITE_URLS.au}/`,
      "en-NZ": `${SITE_URLS.nz}/`,
      "x-default": `${SITE_URLS.au}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_NZ",
    url: `${SITE_URLS.nz}/`,
    siteName: "Grace Advisory",
    title: "Grace Advisory — FMA Licensing & AML/CFT Compliance Consulting · New Zealand",
    description:
      "Boutique FMA licensing and AML/CFT advisory for New Zealand's regulated firms — from FSPR registration to ongoing monitoring.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Grace Advisory — Compliance, conducted with grace.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grace Advisory — FMA Licensing & AML/CFT Compliance Consulting",
    description:
      "Boutique FMA licensing and AML/CFT advisory for New Zealand's regulated firms.",
    images: ["/brand/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const metadata: Metadata = byRegion({ au: AU_METADATA, nz: NZ_METADATA });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={LANG[REGION]} className={`${sourceSerif.variable} ${plexSans.variable}`} suppressHydrationWarning>
      <body>
        {/* Skip-to-content for keyboard users — visible only on focus */}
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100]
                     focus-visible:px-4 focus-visible:py-2 focus-visible:bg-navy focus-visible:text-paper
                     focus-visible:font-sans focus-visible:font-medium focus-visible:text-sm"
        >
          Skip to content
        </a>
        <Nav />
        <div id="main" tabIndex={-1} className="outline-none">{children}</div>
        <Footer />
        <AnalyticsEvents />
        <Analytics />
        <Script
          id="ld-org"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </body>
    </html>
  );
}
