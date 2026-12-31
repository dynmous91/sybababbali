"use client";

import { SITE_CONFIG } from "@/config/site";
import { useLocale } from "@/context/LocaleContext";
import { withEnvironment } from "@/lib/wa-tracking/config";
import { TrackingChoicesButton, WhatsAppTracking } from "@/lib/wa-tracking/WhatsAppTracking";

const config = withEnvironment({
  website: "syababbalitour.com",
  productionHosts: ["syababbalitour.com", "www.syababbalitour.com"],
  phones: [SITE_CONFIG.whatsappNumber],
  pages: [
    "/",
    "/car-rental-with-driver",
    "/airport-transfer",
    "/bali-tours",
    "/atv-rafting",
    "/water-sports",
    "/about",
    "/contact",
    "/terms",
  ],
});

export function SiteTracking() {
  const { locale } = useLocale();
  return <WhatsAppTracking config={config} locale={locale} />;
}

export function SiteTrackingChoices() {
  const { locale } = useLocale();
  return <TrackingChoicesButton config={config} locale={locale} />;
}
