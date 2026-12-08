import { SITE_URL } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Pakuvie | Kuljetukset ja muutot",
  description: "Pakuvie hoitaa kuljetukset puolestasi. Paku- ja tavarakuljetukset, muutot ja kierrätys Riihimäellä, Hyvinkäällä, Järvenpäässä ja lähialueilla.",
  applicationName: "Pakuvie",
  icons: {
    icon: { url: "/images/pakuvie-tab-icon.png", type: "image/png", sizes: "480x480" },
    apple: "/images/pakuvie-tab-icon.png",
  },
  keywords: [
    "kuljetuspalvelu",
    "tavarakuljetus",
    "muuttopalvelu",
    "apuvälinekuljetus",
    "kierrätys",
  ],
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: SITE_URL,
    title: "Pakuvie | Kuljetukset ja muutot",
    description: "Pakuvie hoitaa kuljetukset puolestasi. Paku- ja tavarakuljetukset, muutot ja kierrätys Riihimäellä, Hyvinkäällä, Järvenpäässä ja lähialueilla.",
    siteName: "Pakuvie",
    images: [
      {
        url: "/images/paku2.png",
        width: 1200,
        height: 630,
        alt: "Pakuvie kuljetuspalvelu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pakuvie | Kuljetukset ja muutot",
    // description removed
  },
  robots: {
    index: true,
    follow: true,
  },
};
  

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi" data-scroll-behavior="smooth">
      <body className={`${montserrat.variable} antialiased min-h-screen flex flex-col`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RTNG5S3TSZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RTNG5S3TSZ');
          `}
        </Script>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
