import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { ServicePage } from "@/components/ServicePage";
import { SERVICE_PAGES } from "@/data/servicePages";
import { servicePageJsonLd } from "@/lib/agent/structured-data";

export const metadata: Metadata = {
  ...SERVICE_PAGES["car-rental-with-driver"].meta,
  alternates: { canonical: "/car-rental-with-driver" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={servicePageJsonLd("car-rental-with-driver")} />
      <ServicePage slug="car-rental-with-driver" />
    </>
  );
}
