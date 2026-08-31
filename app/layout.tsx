import type { Metadata } from "next";
import { Bodoni_Moda, Instrument_Sans, Tangerine } from "next/font/google";
import { SITE } from "./data";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE.name}, ${SITE.role}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.tagline,
  keywords: [
    "social media specialist Indonesia",
    "KOL specialist",
    "creator marketing Indonesia",
    "beauty brand social media",
    "digital marketing Bandung",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/assets/favicon-k.png",
    apple: "/assets/favicon-k.png",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${SITE.name} Portfolio`,
    title: `${SITE.name}, ${SITE.role}`,
    description: SITE.tagline,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}, ${SITE.role}`,
    description: SITE.tagline,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  description: SITE.tagline,
  email: SITE.email,
  url: siteUrl,
  image: `${siteUrl}/assets/karin-portrait.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressCountry: SITE.country,
  },
  areaServed: SITE.country,
  knowsAbout: ["Social Media Marketing", "KOL Management", "Creator Marketing", "Digital Marketing", "Beauty Industry Marketing"],
  sameAs: [SITE.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${instrumentSans.variable} ${tangerine.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
