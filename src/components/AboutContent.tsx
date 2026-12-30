"use client";

import React from "react";
import Link from "next/link";
import { InfoBlock, InfoPage } from "@/components/InfoPage";
import { ServiceLinks } from "@/components/ServiceLinks";
import { useLocale } from "@/context/LocaleContext";

export function AboutContent() {
  const { t } = useLocale();

  return (
    <InfoPage title={t("about_title")} intro={t("about_description_1")}>
      <p>{t("about_description_2")}</p>
      <InfoBlock title={t("footer_services")}>
        <ul className="list-disc ps-5 space-y-2 marker:text-[#C9963D]">
          <li>{t("bento_card1_check1")}</li>
          <li>{t("bento_card1_check2")}</li>
          <li>{t("bento_card1_check3")}</li>
          <li>{t("bento_stat_adventure")}</li>
        </ul>
        <ServiceLinks className="pt-3" />
      </InfoBlock>
      <InfoBlock title={t("nav_contact")}>
        <p>{t("about_map_placeholder")}</p>
        <Link
          href="/contact"
          className="inline-block font-semibold text-[#15262E] underline underline-offset-4 hover:text-[#C9963D]"
        >
          {t("nav_contact")}
        </Link>
      </InfoBlock>
    </InfoPage>
  );
}
