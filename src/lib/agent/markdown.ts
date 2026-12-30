import { SITE_CONFIG, createGeneralWhatsAppUrl, formatIdr } from "@/config/site";
import { ACTIVITIES_DATA, WATERSPORT_PACKAGES } from "@/data/activities";
import { CARS_DATA } from "@/data/cars";
import { SERVICE_PAGES, SERVICE_SLUGS, type ServiceSlug } from "@/data/servicePages";
import { TERMS, TERMS_UPDATED } from "@/data/terms";
import { TOUR_ROUTES_DATA } from "@/data/tourRoutes";
import { TRANSLATIONS } from "@/data/translations";
import { PHONE_E164, PUBLIC_PAGES, absoluteUrl, type PageSlug } from "./site";

// Markdown pages are in Arabic, like the HTML served at the same URL. llms.txt is in English.
const t = TRANSLATIONS.ar;

const price = (sar: number, idr: number) => `${sar} ريال (${formatIdr(idr)})`;
const bullets = (lines: string[]) => lines.map((line) => `- ${line}`).join("\n");

const contact = bullets([
  `${t.nav_cta_wa}: [${SITE_CONFIG.phoneDisplay}](${createGeneralWhatsAppUrl("ar")})`,
  `${t.contact_call_label} [${SITE_CONFIG.phoneDisplay}](tel:${PHONE_E164})`,
  `${SITE_CONFIG.officeAddress} ([${t.about_map_cta}](${SITE_CONFIG.googleMapsUrl}))`,
]);

const carSection = () => [
  `## ${t.label_fleet}`,
  bullets([t.cars_included_note, t.cars_duration_note, t.cars_overtime_note]),
  ...CARS_DATA.map(
    (car) =>
      `### ${car.nameAr} (${car.name})\n\n${car.descriptionAr}\n\n- ${car.capacity} ${t.cars_passengers}\n- ${price(car.priceSar, car.priceIdr)} ${t.cars_per_day}`
  ),
];

const activitySection = () => [
  `## ${t.label_activities}`,
  ...ACTIVITIES_DATA.map(
    (activity) =>
      `### ${t[activity.titleKey]}\n\n${activity.includesKeys.map((key) => t[key]).join("، ")}\n\n${bullets(
        activity.pricing.map(
          (tier) =>
            `${t[tier.labelKey]}: ${price(tier.priceSar, tier.priceIdr)} ${t.activities_per_person}`
        )
      )}`
  ),
];

const watersportSection = () => [
  `## ${t.watersport_title}`,
  t.watersport_note,
  bullets(
    WATERSPORT_PACKAGES.map(
      (pkg) =>
        `${t.package_prefix} ${pkg.packageLetter}: ${pkg.activitiesAr}، ${price(pkg.priceSar, pkg.priceIdr)} ${t.activities_per_person}`
    )
  ),
];

const tourSection = () => [
  `## ${t.nav_tours}`,
  bullets([t.tours_car_note, t.tours_daily_limit_note]),
  ...TOUR_ROUTES_DATA.map(
    (area) =>
      `### ${area.nameAr} (${area.nameEn})\n\n${area.taglineAr}\n\n${bullets(area.spots.map((spot) => spot.nameAr))}`
  ),
];

const serviceLinks = (slugs: ServiceSlug[]) =>
  slugs.map((slug) => `[${SERVICE_PAGES[slug].copy.ar.linkLabel}](${absoluteUrl(`/${slug}`)})`);

function homePage(): string {
  return [
    `# ${SITE_CONFIG.name}`,
    `> ${t.hero_subheadline}`,
    ...carSection(),
    ...activitySection(),
    ...watersportSection(),
    ...tourSection(),
    `## ${t.nav_contact}`,
    contact,
    bullets([
      ...serviceLinks(SERVICE_SLUGS),
      `[${t.nav_about}](${absoluteUrl("/about")})`,
      `[${t.nav_contact}](${absoluteUrl("/contact")})`,
      `[${t.nav_terms}](${absoluteUrl("/terms")})`,
    ]),
  ].join("\n\n");
}

function servicePage(slug: ServiceSlug, section: string[]): string {
  const { copy, related } = SERVICE_PAGES[slug];
  return [
    `# ${copy.ar.title}`,
    copy.ar.intro,
    `## ${copy.ar.detailsTitle}`,
    bullets(copy.ar.details),
    ...section,
    `## ${t.faq_title}`,
    ...copy.ar.faq.map((item) => `### ${item.question}\n\n${item.answer}`),
    `## ${t.related_services}`,
    bullets(serviceLinks(related)),
    `## ${t.nav_contact}`,
    contact,
  ].join("\n\n");
}

const PAGES: Record<PageSlug, () => string> = {
  home: homePage,
  "car-rental-with-driver": () => servicePage("car-rental-with-driver", carSection()),
  "airport-transfer": () =>
    servicePage("airport-transfer", [
      `## ${t.label_fleet}`,
      bullets(CARS_DATA.map((car) => `${car.nameAr}: ${car.capacity} ${t.cars_passengers}`)),
    ]),
  "bali-tours": () => servicePage("bali-tours", tourSection()),
  "atv-rafting": () => servicePage("atv-rafting", activitySection()),
  "water-sports": () => servicePage("water-sports", watersportSection()),
  about: () =>
    [
      `# ${t.about_title}`,
      t.about_description_1,
      t.about_description_2,
      `## ${t.footer_services}`,
      bullets([
        t.bento_card1_check1,
        t.bento_card1_check2,
        t.bento_card1_check3,
        t.bento_stat_adventure,
      ]),
      `## ${t.nav_contact}`,
      contact,
    ].join("\n\n"),
  contact: () => [`# ${t.nav_contact}`, t.contact_subtitle, contact].join("\n\n"),
  terms: () =>
    [
      `# ${TERMS.ar.title}`,
      TERMS.ar.intro,
      `${TERMS.ar.updatedLabel} ${TERMS_UPDATED}`,
      ...TERMS.ar.sections.map(
        (section) => `## ${section.title}\n\n${section.paragraphs.join("\n\n")}`
      ),
    ].join("\n\n"),
};

/** Markdown version of a public page, or null if there is no such page. */
export function renderPageMarkdown(slug: string): string | null {
  const page = PUBLIC_PAGES.find((item) => item.slug === slug);
  return page ? `${PAGES[page.slug]()}\n` : null;
}

export function renderLlmsTxt(): string {
  const en = TRANSLATIONS.en;
  return `# ${SITE_CONFIG.name}

> ${en.about_description_1}

Pages are in Arabic by default, with English and Indonesian in the language menu. They return Markdown when requested with "Accept: text/markdown". Base prices are in Indonesian rupiah (IDR); prices in other currencies are approximate.

## Pages

${bullets(PUBLIC_PAGES.map((page) => `[${page.title}](${absoluteUrl(page.path)}): ${page.description}`))}

## Cars with driver

${en.cars_included_note}. ${en.cars_duration_note}. ${en.cars_overtime_note}

${bullets(CARS_DATA.map((car) => `${car.name}: ${car.capacity} passengers, ${formatIdr(car.priceIdr)} (SAR ${car.priceSar}) per day`))}

## Activities

${bullets([en.activity_rafting_title, en.activity_flying_fox_title, en.activities_tab_atv, en.watersport_title])}

## Tour routes

${bullets(TOUR_ROUTES_DATA.map((area) => `${area.nameEn}: ${area.taglineEn}`))}

## Contact

${bullets([
  `WhatsApp: [${SITE_CONFIG.phoneDisplay}](https://wa.me/${SITE_CONFIG.whatsappNumber})`,
  `Phone: ${PHONE_E164}`,
  `Address: ${SITE_CONFIG.officeAddress}`,
])}

## Tools

- [MCP server card](${absoluteUrl("/.well-known/mcp/server-card.json")}): read-only MCP server at ${absoluteUrl("/mcp")} for cars, activities, tour routes, business details and WhatsApp links

## Optional

- [Sitemap](${absoluteUrl("/sitemap.xml")}): all public pages
`;
}
