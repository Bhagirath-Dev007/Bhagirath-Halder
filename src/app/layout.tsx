import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { site } from "@/content/site";
import "./globals.css";
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#050705",
};
const { title, description, url } = site;
const preview = {
  url: new URL("/portfolio-preview.jpg", url),
  width: 1200,
  height: 630,
  alt: "Bhagirath Halder, frontend developer, alongside a neon green hooded avatar",
};
export const metadata: Metadata = {
  title,
  description,
  metadataBase: url,
  alternates: { canonical: url },
  authors: [{ name: site.name }],
  openGraph: {
    title,
    description,
    type: "website",
    url,
    siteName: site.name,
    locale: "en_GB",
    images: [preview],
  },
  twitter: {
    card: "summary_large_image",
    images: [preview],
    title,
    description,
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // Extensions can annotate both document elements before React hydrates.
    <html lang="en-GB" className={GeistSans.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
