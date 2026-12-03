import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/sections";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site.url),
  title: {
    default: `${profile.name}, ${profile.title} | ${profile.focus}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.site.description,
  openGraph: {
    title: `${profile.name}, ${profile.title} | ${profile.focus}`,
    description: profile.site.description,
    type: "website",
    url: "/",
    images: [{ url: "/portrait.webp", width: 1254, height: 1254, alt: `Portrait of ${profile.fullName}` }],
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = { themeColor: "#0a0b0d", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
