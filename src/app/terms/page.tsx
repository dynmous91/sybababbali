import type { Metadata } from "next";
import { TermsContent } from "@/components/TermsContent";

export const metadata: Metadata = {
  title: "الشروط والأحكام | SYABAB Bali Tour & Travel",
  description:
    "شروط حجز السيارات والأنشطة والجولات لدى SYABAB Bali Tour & Travel في بالي.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <TermsContent />;
}
