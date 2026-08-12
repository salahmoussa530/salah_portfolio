import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Salah Moussa | Flutter Developer",
  description:
    "Flutter developer based in Tripoli, Lebanon, building scalable cross-platform applications with Flutter, Dart, Riverpod, Supabase, and REST APIs.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Salah Moussa | Flutter Developer",
    description:
      "Flutter developer building maintainable cross-platform applications with Flutter, Dart, Riverpod, Supabase, and REST APIs.",
    siteName: "Salah Moussa Portfolio",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Salah Moussa Flutter developer portfolio featuring the Spot mobile application",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salah Moussa | Flutter Developer",
    description:
      "Flutter developer building maintainable cross-platform mobile applications.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
  },
  category: "technology",
  applicationName: "Salah Moussa Portfolio",
  authors: [{ name: portfolio.person.fullName }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070807",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
