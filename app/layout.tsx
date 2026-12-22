import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileCTA } from "@/components/MobileCTA";
import { Analytics } from "@/components/Analytics";
import { profile } from "@/data/profile";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  display: "swap",
});

const SITE_NAME = "Miguel Jarquín";
const SITE_TITLE = `${SITE_NAME} — Conferencias y consultoría de IA`;
const SITE_DESCRIPTION =
  "Conferencias, talleres y consultoría de inteligencia artificial aplicada a ventas, marketing y operación.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://migueljarquin.com"),
  title: {
    default: SITE_TITLE,
    template: "%s | Miguel Jarquín",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.summary,
  email: `mailto:${profile.contact.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.contact.location,
  },
  sameAs: [profile.contact.linkedin, profile.contact.tiktok].filter(Boolean),
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://migueljarquin.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable}>
      <body className="font-body">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileCTA />
      </body>
    </html>
  );
}
