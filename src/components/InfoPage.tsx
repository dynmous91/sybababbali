import React from "react";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

/** Layout of the about, contact and terms pages. The dark band sits behind the fixed header. */
export function InfoPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <div className="bg-[#15262E] text-white pt-32 pb-14 lg:pt-40 lg:pb-16">
          <div className="max-w-[820px] mx-auto px-5 md:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight tracking-tight mb-4">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {intro}
            </p>
          </div>
        </div>
        <div className="max-w-[820px] mx-auto px-5 md:px-8 py-14 lg:py-20 space-y-10 text-base text-[#5E6B73] leading-relaxed">
          {children}
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export function InfoBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl sm:text-2xl font-semibold text-[#15262E]">
        {title}
      </h2>
      {children}
    </section>
  );
}
