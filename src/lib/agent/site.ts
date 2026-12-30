import { SITE_CONFIG } from "@/config/site";
import { TERMS_UPDATED } from "@/data/terms";

/** Public pages, for the sitemap, llms.txt and Markdown versions. Update `updated` when a page's content changes. */
export const PUBLIC_PAGES = [
  {
    slug: "home",
    path: "/",
    title: "Home",
    description: "Cars with driver, activities, tour routes and prices",
    updated: "2026-12-31",
  },
  {
    slug: "about",
    path: "/about",
    title: "About",
    description: "Who we are and what we offer",
    updated: "2026-12-31",
  },
  {
    slug: "contact",
    path: "/contact",
    title: "Contact",
    description: "WhatsApp, phone and office address",
    updated: "2026-12-31",
  },
  {
    slug: "terms",
    path: "/terms",
    title: "Terms",
    description: "Booking, rental, price and cancellation terms",
    updated: TERMS_UPDATED,
  },
] as const;

export type PageSlug = (typeof PUBLIC_PAGES)[number]["slug"];

/** International format, for tel: links and structured data. */
export const PHONE_E164 = `+${SITE_CONFIG.whatsappNumber}`;

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_CONFIG.url).toString();
}
