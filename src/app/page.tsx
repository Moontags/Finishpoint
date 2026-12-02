import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "Pienmuutot ja tavarakuljetukset pääkaupunkiseudulla | Pakuvie";
const description =
  "Tilaa pienmuutto tai tavarakuljetus Helsingissä, Espoossa ja Vantaalla. Pyydä tarjous sohvan, sängyn, pesukoneen tai muuttokuorman kuljetuksesta.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    locale: "fi_FI",
    url: "/",
    siteName: "Pakuvie",
    title,
    description,
    images: [{ url: "/images/paku2.png", width: 1200, height: 630, alt: "Pakuvie kuljetuspalvelu" }],
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function Home() {
  return (
    <main className="home-page min-h-screen text-slate-900">
      <SiteHeader />
      <HomeContent />
      <SiteFooter />
    </main>
  );
}
