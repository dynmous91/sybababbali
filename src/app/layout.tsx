import type { Metadata } from "next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { SiteTracking } from "@/components/SiteTracking";
import { WebMcpTools } from "@/components/WebMcpTools";
import { SITE_CONFIG } from "@/config/site";
import { LocaleProvider } from "@/context/LocaleContext";
import { businessJsonLd } from "@/lib/agent/structured-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: "جولات بالي وتأجير سيارات مع سائق خاص | SYABAB Bali",
  description:
    "جولات خاصة في بالي، استقبال من المطار، وسيارات مع سائق للعائلات والمجموعات. أسعار واضحة بالريال السعودي وتواصل مباشر عبر واتساب.",
  keywords: [
    "تأجير سيارات بالي",
    "سواق في بالي",
    "سياحة بالي",
    "BMW Rafting Bali",
    "Kuber ATV Bali",
    "Bali Car Rental SAR",
  ],
  icons: {
    icon: "/logo_icon_rounded.png",
    shortcut: "/logo_icon_rounded.png",
    apple: "/logo_icon_rounded.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-white text-[#10252B] antialiased">
        <JsonLd data={businessJsonLd()} />
        <LocaleProvider>
          {children}
          <SiteTracking />
        </LocaleProvider>
        <WebMcpTools />
      </body>
    </html>
  );
}
