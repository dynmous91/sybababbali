"use client";

import React from "react";
import { InfoPage } from "@/components/InfoPage";
import { SITE_CONFIG, createGeneralWhatsAppUrl } from "@/config/site";
import { useLocale } from "@/context/LocaleContext";
import { waLead } from "@/lib/wa-tracking/markers";

const linkClass =
  "font-semibold text-[#15262E] underline underline-offset-4 hover:text-[#C9963D]";

export function ContactContent() {
  const { locale, t } = useLocale();

  return (
    <InfoPage title={t("nav_contact")} intro={t("contact_subtitle")}>
      <a
        href={createGeneralWhatsAppUrl(locale)}
        {...waLead("contact")}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex bg-[#25D366] hover:bg-[#20ba59] text-[#15262E] font-bold px-8 py-4 rounded-full transition-colors shadow-md"
      >
        {t("contact_wa_cta")}
      </a>
      <address className="not-italic space-y-4">
        <p>
          {t("contact_call_label")}{" "}
          <a
            href={`tel:+${SITE_CONFIG.whatsappNumber}`}
            dir="ltr"
            className={`inline-block tabular-nums ${linkClass}`}
          >
            {SITE_CONFIG.phoneDisplay}
          </a>
        </p>
        <p>{t("about_map_placeholder")}</p>
        <a
          href={SITE_CONFIG.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block ${linkClass}`}
        >
          {t("about_map_cta")}
        </a>
      </address>
    </InfoPage>
  );
}
