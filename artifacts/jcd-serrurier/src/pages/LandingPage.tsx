import React from "react";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Avantages from "@/components/sections/Avantages";
import Services from "@/components/sections/Services";
import Tarifs from "@/components/sections/Tarifs";
import Avis from "@/components/sections/Avis";
import Galerie from "@/components/sections/Galerie";
import ZoneIntervention from "@/components/sections/ZoneIntervention";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import MobileCallBar from "@/components/sections/MobileCallBar";
import VideoPresentationSection from "@/components/sections/VideoPresentationSection";

export default function LandingPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col relative w-full overflow-hidden bg-background">
      <Header />
      <main className="flex-1 w-full pb-16 md:pb-0">
        <Hero />
        <VideoPresentationSection />
        <Avantages />
        <Services />
        <Tarifs />
        <Avis />
        <Galerie />
        <ZoneIntervention />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
