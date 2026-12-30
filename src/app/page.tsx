import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedCars } from "@/components/FeaturedCars";
import { FeaturedActivities } from "@/components/FeaturedActivities";
import { TourRoutesSection } from "@/components/TourRoutesSection";
import { PopularToursCarousel } from "@/components/PopularToursCarousel";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd } from "@/components/JsonLd";
import { catalogJsonLd } from "@/lib/agent/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={catalogJsonLd()} />
      <Header />
      <main className="flex-grow">
        <Hero />
        <PopularToursCarousel />
        <FeaturedCars />
        <FeaturedActivities />
        <TourRoutesSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
