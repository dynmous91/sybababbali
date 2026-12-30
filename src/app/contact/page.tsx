import type { Metadata } from "next";
import { ContactContent } from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "اتصل بنا | SYABAB Bali Tour & Travel",
  description:
    "تواصل مع SYABAB Bali Tour & Travel عبر واتساب أو الهاتف، وعنوان مكتبنا في دينباسار، بالي.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactContent />;
}
