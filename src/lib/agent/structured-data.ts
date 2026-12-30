import { SITE_CONFIG } from "@/config/site";
import { ACTIVITIES_DATA, WATERSPORT_PACKAGES } from "@/data/activities";
import { CARS_DATA } from "@/data/cars";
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

/** Cars, activities and tour routes shown on the homepage. */
export function catalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OfferCatalog",
        name: t.label_fleet,
        url: absoluteUrl("/#cars"),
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
      ...ACTIVITIES_DATA.map((activity) => ({
        "@type": "Service",
        name: t[activity.titleKey],
        description: activity.includesKeys.map((key) => t[key]).join("، "),
        image: absoluteUrl(activity.image),
        url: absoluteUrl("/#activities"),
        provider,
        offers: activity.pricing.map((tier) => perPersonOffer(tier.priceIdr, t[tier.labelKey])),
      })),
      {
        "@type": "Service",
        name: t.watersport_title,
        description: t.watersport_note,
        url: absoluteUrl("/#watersport"),
        provider,
        offers: WATERSPORT_PACKAGES.map((pkg) =>
          perPersonOffer(
            pkg.priceIdr,
            `${t.package_prefix} ${pkg.packageLetter}: ${pkg.activitiesAr}`
          )
        ),
      },
      ...TOUR_ROUTES_DATA.map((area) => ({
        "@type": "TouristTrip",
        name: area.nameAr,
        alternateName: area.nameEn,
        description: area.taglineAr,
        image: absoluteUrl(area.image),
        url: absoluteUrl("/#tours"),
        provider,
        itinerary: {
          "@type": "ItemList",
          itemListElement: area.spots.map((spot, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: spot.nameAr,
          })),
        },
      })),
    ],
  };
}
