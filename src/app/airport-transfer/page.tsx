import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ServicePage } from "@/components/ServicePage";
import { SERVICE_PAGES } from "@/data/servicePages";
import { servicePageJsonLd } from "@/lib/agent/structured-data";

export const metadata: Metadata = {
  ...SERVICE_PAGES["airport-transfer"].meta,
  alternates: { canonical: "/airport-transfer" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageJsonLd("airport-transfer")} />
      <ServicePage slug="airport-transfer" />
    </>
  );
}
