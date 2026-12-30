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
    slug: "car-rental-with-driver",
    path: "/car-rental-with-driver",
    title: "Car rental with driver",
    description: "Seven cars and vans with daily prices, inclusions and FAQ",
    updated: "2026-12-31",
  },
  {
    slug: "airport-transfer",
    path: "/airport-transfer",
    title: "Airport transfer",
    description: "Private pickup from Ngurah Rai International Airport, priced on request",
    updated: "2026-12-31",
  },
  {
    slug: "bali-tours",
    path: "/bali-tours",
    title: "Bali tours",
    description: "Day tour areas with all suggested stops",
    updated: "2026-12-31",
  },
  {
    slug: "atv-rafting",
    path: "/atv-rafting",
    title: "ATV and rafting",
    description: "ATV, rafting and flying fox prices per person",
    updated: "2026-12-31",
  },
  {
    slug: "water-sports",
    path: "/water-sports",
    title: "Water sports",
    description: "Ten Tanjung Benoa water sports packages with prices",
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
