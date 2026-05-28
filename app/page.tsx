import { DestinationsSection } from "@/components/site/DestinationsSection";
import { ExperiencesSection } from "@/components/site/ExperiencesSection";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { LuxuryFooter } from "@/components/site/LuxuryFooter";
import { SocialProofSection } from "@/components/site/SocialProofSection";
import type { Metadata } from "next";

const siteUrl = "https://alwayssummer.com";

export const metadata: Metadata = {
  title: "Luxury Kitesurf Destinations and Experiences",
  description:
    "Discover curated luxury kitesurf destinations, private coaching experiences, social proof, and cinematic ocean lifestyle moments.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "Always Summer",
    url: siteUrl,
    logo: `${siteUrl}/next.svg`,
    sameAs: [],
    description:
      "Premium kitesurf lifestyle experiences with private coaching, elite destinations, and cinematic ocean adventures.",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Always Summer",
    url: siteUrl,
    inLanguage: "en",
    description:
      "Luxury kitesurf lifestyle website featuring destinations, experiences, and premium ocean adventures.",
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#020617_0%,#082f49_52%,#0f172a_100%)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Header />
      <main id="main-content" className="relative">
        <Hero />
        <DestinationsSection />
        <ExperiencesSection />
        <SocialProofSection />
      </main>
      <LuxuryFooter />
    </div>
  );
}
