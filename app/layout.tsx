import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import StructuredData from "@/components/StructuredData";
import { ThemeProvider } from "@/context/ThemeContext";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  getSiteUrl
} from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Vineel Dongri"
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Vineel Dongri",
    "Vinil Dongri",
    "Dongri Vinil",
    "vinildongri",
    "Yandu",
    "Yandu founder",
    "Full Stack Developer Hyderabad",
    "Android Developer Hyderabad",
    "Hyderabad freelancer",
    "Telangana freelancer",
    "AVN Institute of Engineering and Technology",
    "AVN college developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "Kotlin Developer",
    "Software Engineer India"
  ],
  authors: [{ name: "Vineel Dongri", url: siteUrl }],
  creator: "Vineel Dongri",
  publisher: "Vineel Dongri",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" }
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  },
  manifest: "/manifest.json",
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_NAME,
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: "/images/og-vineel-dongri.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Vineel Dongri — Full Stack Web & Android Developer, Founder of Yandu"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    creator: "@vinildongri",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/og-vineel-dongri.jpg"]
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8F3E8" },
    { media: "(prefers-color-scheme: dark)", color: "#14161A" }
  ]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}`
          }}
        />
        <StructuredData />
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
