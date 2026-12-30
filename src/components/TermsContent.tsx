"use client";

import React from "react";
import { InfoBlock, InfoPage } from "@/components/InfoPage";
import { useLocale } from "@/context/LocaleContext";
import { TERMS, TERMS_UPDATED } from "@/data/terms";

export function TermsContent() {
  const { locale } = useLocale();
  const terms = TERMS[locale];

  return (
    <InfoPage title={terms.title} intro={terms.intro}>
      <p className="text-sm">
        {terms.updatedLabel} <time dateTime={TERMS_UPDATED}>{TERMS_UPDATED}</time>
      </p>
      {terms.sections.map((section) => (
        <InfoBlock key={section.title} title={section.title}>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </InfoBlock>
      ))}
    </InfoPage>
  );
}
