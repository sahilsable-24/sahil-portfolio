import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import { site } from "@/data/site";
import Nav from "@/components/Nav";
import ScrollMotion from "@/components/ScrollMotion";
import "./globals.css";

// Apple devices use San Francisco; everything else falls back to Inter.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
  axes: ["opsz"], // sharper, tighter letter shapes at heading sizes
});

const title = `${site.name}, ${site.role}`;
const description = `${site.name} is an ${site.role} in ${site.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: { type: "website", siteName: site.name, title, description },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        <a
          href="#content"
          className="sr-only z-60 rounded-full bg-button px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <Nav />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Suspense>
          <ScrollMotion />
        </Suspense>
      </body>
    </html>
  );
}