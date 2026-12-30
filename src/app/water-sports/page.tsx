import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ServicePage } from "@/components/ServicePage";
import { SERVICE_PAGES } from "@/data/servicePages";
import { servicePageJsonLd } from "@/lib/agent/structured-data";

export const metadata: Metadata = {
  ...SERVICE_PAGES["water-sports"].meta,
  alternates: { canonical: "/water-sports" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageJsonLd("water-sports")} />
      <ServicePage slug="water-sports" />
    </>
  );
}
