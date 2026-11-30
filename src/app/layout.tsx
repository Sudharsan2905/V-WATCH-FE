import type { Metadata } from "next";
import Script from "next/script";
import { Geist_Mono, Lato, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/home/SmoothScroll";
import CookieConsent from "@/components/common/CookieConsent";

// Lato is the design's primary typeface (from Figma). It's not a variable
// font, so the weights used across the UI must be listed explicitly.
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  // Lato ships only 100/300/400/700/900 — Figma's "600" maps to 700.
  weight: ["400", "700", "900"],
});

// Plus Jakarta Sans — used for the numeric markers in the "Why we built this"
// timeline (Figma font-['Plus_Jakarta_Sans:Bold']).
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "V-Watch AI — Workforce Management & Site Safety for Infrastructure",
  description:
    "V-Watch AI delivers AI-powered workforce management and site safety for data centre and infrastructure projects — from construction handover to live operations.",
  icons: {
    icon: "/vwatch-logo-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" 
      className={`${lato.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="gtm-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            gtag('js', new Date());
          `}
        </Script>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-FVTW6PSJ"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-FVTW6PSJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <SmoothScroll />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
