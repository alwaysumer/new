import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = "https://alwayssummer.com";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Always Summer | Luxury Kitesurf Lifestyle",
    template: "%s | Always Summer",
  },
  description:
    "Premium kitesurf lifestyle experiences with private coaching, elite destinations, and cinematic ocean adventures.",
  keywords: [
    "luxury kitesurf",
    "kitesurf destinations",
    "private kitesurf coaching",
    "cinematic ocean lifestyle",
    "kitesurf retreats",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Always Summer | Luxury Kitesurf Lifestyle",
    description:
      "Premium kitesurf lifestyle experiences with private coaching, elite destinations, and cinematic ocean adventures.",
    siteName: "Always Summer",
    images: [
      {
        url: "/Images/alex.jpg",
        width: 1200,
        height: 630,
        alt: "Kitesurf rider in premium ocean destination",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Always Summer | Luxury Kitesurf Lifestyle",
    description:
      "Premium kitesurf lifestyle experiences with private coaching, elite destinations, and cinematic ocean adventures.",
    images: ["/Images/alex.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "sports",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-slate-950 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
