import { SITE_CONFIG } from "@/config/site";
import { ACTIVITIES_DATA, WATERSPORT_PACKAGES } from "@/data/activities";
import { CARS_DATA } from "@/data/cars";
import { SERVICE_PAGES, type ServiceSlug } from "@/data/servicePages";
import { TOUR_ROUTES_DATA } from "@/data/tourRoutes";
import { TRANSLATIONS } from "@/data/translations";
import { PHONE_E164, absoluteUrl } from "./site";

// Structured data is in Arabic, the language pages are served in
const t = TRANSLATIONS.ar;
const BUSINESS_ID = absoluteUrl("/#business");
const provider = { "@id": BUSINESS_ID };

/** Business and website, included on every page. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "TravelAgency"],
        "@id": BUSINESS_ID,
        name: SITE_CONFIG.name,
        alternateName: ["SYABAB Bali", "شباب بالي"],
        description: t.about_description_1,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/logo.png"),
        image: absoluteUrl("/hero.png"),
        telephone: PHONE_E164,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Perumahan Pondok Citra Residence, Jl. Gn. Sari / Jl. Pulau Galang, Pemogan",
          addressLocality: "Denpasar Selatan",
          addressRegion: "Bali",
          addressCountry: "ID",
        },
        geo: { "@type": "GeoCoordinates", ...SITE_CONFIG.geo },
        hasMap: SITE_CONFIG.googleMapsUrl,
        areaServed: { "@type": "AdministrativeArea", name: "Bali, Indonesia" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "reservations",
          telephone: PHONE_E164,
          url: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          availableLanguage: ["ar", "en", "id"],
        },
        sameAs: SITE_CONFIG.profiles,
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: absoluteUrl("/"),
        name: SITE_CONFIG.name,
        inLanguage: "ar",
        publisher: provider,
      },
    ],
  };
}

function perPersonOffer(priceIdr: number, name?: string) {
  return {
    "@type": "Offer",
    ...(name && { name }),
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: priceIdr,
      priceCurrency: "IDR",
      unitText: t.tier_per_person,
    },
  };
}

function carNodes() {
  return [
    {
      "@type": "OfferCatalog",
      name: t.label_fleet,
      url: absoluteUrl("/car-rental-with-driver"),
      itemListElement: CARS_DATA.map((car) => ({
        "@type": "Offer",
        businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
        description: `${t.cars_included_note}. ${t.cars_duration_note}`,
        seller: provider,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: car.priceIdr,
          priceCurrency: "IDR",
          unitCode: "DAY",
        },
        itemOffered: {
          "@type": "Car",
          name: car.name,
          alternateName: car.nameAr,
          description: car.descriptionAr,
          brand: { "@type": "Brand", name: "Toyota" },
          vehicleSeatingCapacity: car.capacity,
          image: absoluteUrl(car.image),
        },
      })),
    },
  ];
}

function activityNodes() {
  return ACTIVITIES_DATA.map((activity) => ({
    "@type": "Service",
    name: t[activity.titleKey],
    description: activity.includesKeys.map((key) => t[key]).join("، "),
    image: absoluteUrl(activity.image),
    url: absoluteUrl(`/atv-rafting#${activity.category}`),
    provider,
    offers: activity.pricing.map((tier) => perPersonOffer(tier.priceIdr, t[tier.labelKey])),
  }));
}

function watersportNodes() {
  return [
    {
      "@type": "Service",
      name: t.watersport_title,
      description: t.watersport_note,
      url: absoluteUrl("/water-sports"),
      provider,
      offers: WATERSPORT_PACKAGES.map((pkg) =>
        perPersonOffer(
          pkg.priceIdr,
          `${t.package_prefix} ${pkg.packageLetter}: ${pkg.activitiesAr}`,
        ),
      ),
    },
  ];
}

function tourNodes() {
  return TOUR_ROUTES_DATA.map((area) => ({
    "@type": "TouristTrip",
    name: area.nameAr,
    alternateName: area.nameEn,
    description: area.taglineAr,
    image: absoluteUrl(area.image),
    url: absoluteUrl(`/bali-tours#${area.id}`),
    provider,
    itinerary: {
      "@type": "ItemList",
      itemListElement: area.spots.map((spot, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: spot.nameAr,
      })),
    },
  }));
}

/** Cars, activities and tour routes shown on the homepage. */
export function catalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [...carNodes(), ...activityNodes(), ...watersportNodes(), ...tourNodes()],
  };
}

const SERVICE_NODES: Record<ServiceSlug, () => object[]> = {
  "car-rental-with-driver": carNodes,
  "airport-transfer": () => {
    const { copy, image } = SERVICE_PAGES["airport-transfer"];
    return [
      {
        "@type": "Service",
        name: copy.ar.title,
        description: copy.ar.intro,
        image: absoluteUrl(image),
        url: absoluteUrl("/airport-transfer"),
        areaServed: { "@type": "AdministrativeArea", name: "Bali, Indonesia" },
        provider,
      },
    ];
  },
  "bali-tours": tourNodes,
  "atv-rafting": activityNodes,
  "water-sports": watersportNodes,
};

/** Service, breadcrumb and the FAQ shown on a service page. */
export function servicePageJsonLd(slug: ServiceSlug) {
  const copy = SERVICE_PAGES[slug].copy.ar;
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...SERVICE_NODES[slug](),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.nav_home, item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: copy.title, item: absoluteUrl(`/${slug}`) },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
