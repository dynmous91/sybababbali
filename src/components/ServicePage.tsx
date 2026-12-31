"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ServiceLinks } from "@/components/ServiceLinks";
import {
  createServiceWhatsAppUrl,
  createTourWhatsAppUrl,
  createWhatsAppUrl,
  type Locale,
} from "@/config/site";
import { useLocale } from "@/context/LocaleContext";
import { ACTIVITIES_DATA, WATERSPORT_PACKAGES, type ActivityItem } from "@/data/activities";
import { CARS_DATA } from "@/data/cars";
import { SERVICE_PAGES, type ServiceSlug } from "@/data/servicePages";
import { TOUR_ROUTES_DATA } from "@/data/tourRoutes";
import { trackCard, waLead } from "@/lib/wa-tracking/markers";
import type { Placement } from "@/lib/wa-tracking/types";

const pick = (locale: Locale, ar: string, en: string, id: string) =>
  locale === "ar" ? ar : locale === "id" ? id : en;

const headingClass = "text-2xl sm:text-3xl font-semibold text-[#15262E] leading-tight";
const cardClass =
  "bg-white rounded-3xl border border-[#E6E2DA] overflow-hidden flex flex-col scroll-mt-24";
const buttonClass =
  "inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] font-bold text-sm px-6 py-3 rounded-full transition-colors";

function CardImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[16/10] bg-[#FAF7F2]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
        className="object-cover"
        loading="lazy"
      />
    </div>
  );
}

function WhatsAppButton({ href, label, placement }: { href: string; label: string; placement: Placement }) {
  return (
    <a href={href} {...waLead(placement)} target="_blank" rel="noopener noreferrer" className={buttonClass}>
      {label}
    </a>
  );
}

/** With `showPrices` off, cars show capacity only: daily prices do not apply to airport transfers. */
function CarList({ showPrices }: { showPrices: boolean }) {
  const { locale, idrToUsdRate, idrToSarRate, t, formatCurrency } = useLocale();

  return (
    <section className="space-y-6">
      <h2 className={headingClass}>{t("label_fleet")}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CARS_DATA.map((car) => {
          const name = locale === "ar" ? car.nameAr : car.name;
          return (
            <article key={car.id} id={car.id} {...trackCard("vehicle_card", car.id)} className={cardClass}>
              <CardImage src={car.image} alt={name} />
              <div className="p-5 flex flex-col flex-1 gap-3">
                <h3 className="text-lg font-bold text-[#15262E]">{name}</h3>
                <p className="text-sm">
                  {pick(locale, car.descriptionAr, car.descriptionEn, car.descriptionId)}
                </p>
                <p className="text-sm font-semibold text-[#15262E] tabular-nums">
                  {car.capacity} {t("cars_passengers")}
                  {showPrices &&
                    ` · ${formatCurrency(car.priceSar, car.priceIdr)} / ${t("cars_per_day")}`}
                </p>
                {showPrices && (
                  <div className="mt-auto pt-2">
                    <WhatsAppButton
                      placement="vehicle_card"
                      href={createWhatsAppUrl(
                        name,
                        car.priceSar,
                        locale,
                        car.priceIdr,
                        idrToUsdRate,
                        idrToSarRate
                      )}
                      label={t("cars_book_now")}
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ActivityList({ category }: { category: ActivityItem["category"] }) {
  const { locale, idrToUsdRate, idrToSarRate, t, formatCurrency } = useLocale();

  return (
    <section id={category} className="space-y-6 scroll-mt-24">
      <h2 className={headingClass}>{t(`activities_tab_${category}`)}</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {ACTIVITIES_DATA.filter((activity) => activity.category === category).map((activity) => {
          const name = t(activity.titleKey);
          return (
            <article key={activity.id} {...trackCard("activity_card", activity.id)} className={cardClass}>
              <CardImage src={activity.image} alt={name} />
              <div className="p-5 flex flex-col flex-1 gap-3">
                <h3 className="text-lg font-bold text-[#15262E]">{name}</h3>
                <p className="text-sm">
                  {activity.includesKeys.map((key) => t(key)).join(" · ")}
                </p>
                <ul className="text-sm text-[#15262E] space-y-1 tabular-nums">
                  {activity.pricing.map((tier) => (
                    <li key={tier.labelKey} className="flex justify-between gap-4">
                      <span>{t(tier.labelKey)}</span>
                      <span className="font-semibold">
                        {formatCurrency(tier.priceSar, tier.priceIdr)} /{" "}
                        {t("activities_per_person")}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <WhatsAppButton
                    placement="activity_card"
                    href={createWhatsAppUrl(
                      name,
                      activity.pricing[0].priceSar,
                      locale,
                      activity.pricing[0].priceIdr,
                      idrToUsdRate,
                      idrToSarRate
                    )}
                    label={t("activities_book_now")}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function WatersportList() {
  const { locale, idrToUsdRate, idrToSarRate, t, formatCurrency } = useLocale();

  return (
    <section className="space-y-6">
      <h2 className={headingClass}>{t("watersport_filter_all")}</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {WATERSPORT_PACKAGES.map((pkg) => {
          const name = `${t("package_prefix")} ${pkg.packageLetter}`;
          const activities = pick(locale, pkg.activitiesAr, pkg.activitiesEn, pkg.activitiesId);
          return (
            <article key={pkg.id} {...trackCard("activity_card", pkg.id)} className={`${cardClass} p-5 gap-3`}>
              <h3 className="text-lg font-bold text-[#15262E]">{name}</h3>
              <p className="text-sm">{activities}</p>
              <p className="text-sm font-semibold text-[#15262E] tabular-nums">
                {formatCurrency(pkg.priceSar, pkg.priceIdr)} / {t("activities_per_person")}
              </p>
              <div className="mt-auto pt-2">
                <WhatsAppButton
                  placement="activity_card"
                  href={createWhatsAppUrl(
                    `${t("watersport_title")}, ${name} (${activities})`,
                    pkg.priceSar,
                    locale,
                    pkg.priceIdr,
                    idrToUsdRate,
                    idrToSarRate
                  )}
                  label={t("activities_book_now")}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function TourList() {
  const { locale, t } = useLocale();

  return (
    <div className="space-y-8">
      {TOUR_ROUTES_DATA.map((area) => {
        const name = pick(locale, area.nameAr, area.nameEn, area.nameId);
        return (
          <section key={area.id} id={area.id} {...trackCard("tour_card", area.id)} className={`${cardClass} lg:flex-row`}>
            <div className="relative min-h-[240px] lg:w-2/5">
              <Image
                src={area.image}
                alt={name}
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6 sm:p-8 lg:w-3/5 space-y-4">
              <h2 className={headingClass}>{name}</h2>
              <p>{pick(locale, area.taglineAr, area.taglineEn, area.taglineId)}</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 list-disc ps-5 marker:text-[#C9963D] text-[#15262E]">
                {area.spots.map((spot) => (
                  <li key={spot.id}>{pick(locale, spot.nameAr, spot.nameEn, spot.nameId)}</li>
                ))}
              </ul>
              <WhatsAppButton placement="tour_card" href={createTourWhatsAppUrl(name, locale)} label={t("tours_cta_wa")} />
            </div>
          </section>
        );
      })}
    </div>
  );
}

function ServiceItems({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "car-rental-with-driver":
      return <CarList showPrices />;
    case "airport-transfer":
      return <CarList showPrices={false} />;
    case "bali-tours":
      return <TourList />;
    case "atv-rafting":
      return (
        <>
          <ActivityList category="atv" />
          <ActivityList category="rafting" />
        </>
      );
    case "water-sports":
      return <WatersportList />;
  }
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const { locale, t } = useLocale();
  const service = SERVICE_PAGES[slug];
  const copy = service.copy[locale];
  const waUrl = createServiceWhatsAppUrl(copy.title, locale);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow bg-[#FAF7F2]">
        <div className="relative bg-[#15262E] text-white pt-32 pb-14 lg:pt-40 lg:pb-20">
          <Image
            src={service.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#0B1419]/75" />
          <div className="relative max-w-[1120px] mx-auto px-5 md:px-8">
            <nav aria-label={t("breadcrumb_label")} className="text-sm text-slate-300 mb-5">
              <ol className="flex flex-wrap gap-2">
                <li>
                  <Link href="/" className="underline underline-offset-4 hover:text-white">
                    {t("nav_home")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{copy.title}</li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight tracking-tight mb-4">
              {copy.title}
            </h1>
            <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed mb-8">
              {copy.intro}
            </p>
            <WhatsAppButton placement="hero" href={waUrl} label={t("hero_cta_wa_subtle")} />
          </div>
        </div>

        <div className="max-w-[1120px] mx-auto px-5 md:px-8 py-14 lg:py-20 space-y-14 text-base text-[#5E6B73] leading-relaxed">
          <section className="space-y-4">
            <h2 className={headingClass}>{copy.detailsTitle}</h2>
            <ul className="list-disc ps-5 space-y-2 marker:text-[#C9963D]">
              {copy.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>

          <ServiceItems slug={slug} />

          <section className="space-y-6">
            <h2 className={headingClass}>{t("faq_title")}</h2>
            <dl className="space-y-6 max-w-3xl">
              {copy.faq.map((item) => (
                <div key={item.question}>
                  <dt className="font-semibold text-[#15262E] mb-1">{item.question}</dt>
                  <dd>{item.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-4">
            <h2 className={headingClass}>{t("related_services")}</h2>
            <ServiceLinks slugs={service.related} />
            <p>
              <Link
                href="/contact"
                className="font-semibold text-[#15262E] underline underline-offset-4 hover:text-[#C9963D]"
              >
                {t("nav_contact")}
              </Link>
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
