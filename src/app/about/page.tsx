import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "من نحن | SYABAB Bali Tour & Travel",
  description:
    "تعرّف على SYABAB Bali Tour & Travel: تأجير سيارات خاصة بسائق وتنسيق الأنشطة والجولات السياحية في بالي.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <AboutContent />;
}
