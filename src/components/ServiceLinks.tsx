"use client";

import React from "react";
import Link from "next/link";
import { useLocale } from "@/context/LocaleContext";
import { trackCard } from "@/lib/wa-tracking/markers";
import { SERVICE_PAGES, SERVICE_SLUGS, type ServiceSlug } from "@/data/servicePages";

/** Links to service pages, all of them unless `slugs` is given. */
export function ServiceLinks({
  slugs = SERVICE_SLUGS,
  className = "",
}: {
  slugs?: ServiceSlug[];
  className?: string;
}) {
  const { locale } = useLocale();

  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {slugs.map((slug) => (
        <li key={slug}>
          <Link
            href={`/${slug}`}
            {...trackCard("page_card", slug)}
            className="inline-flex items-center bg-white border border-[#E6E2DA] hover:border-[#15262E] text-[#15262E] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            {SERVICE_PAGES[slug].copy[locale].linkLabel}
          </Link>
        </li>
      ))}
    </ul>
  );
}
