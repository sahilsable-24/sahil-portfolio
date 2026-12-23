import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { site } from "@/data/site";
import Nav from "@/components/Nav";
import "./globals.css";

// Apple devices use San Francisco; everything else falls back to Inter.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  preload: false,
});

export const metadata: Metadata = {
  title: `${site.name}, ${site.role}`,
  description: `${site.name} is an ${site.role} in ${site.location}.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body><Nav />{children}</body>
    </html>
  );
}
