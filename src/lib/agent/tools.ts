import { SITE_CONFIG } from "@/config/site";
import { ACTIVITIES_DATA, WATERSPORT_PACKAGES } from "@/data/activities";
import { CARS_DATA } from "@/data/cars";
import { TERMS } from "@/data/terms";
import { TOUR_ROUTES_DATA } from "@/data/tourRoutes";
import { TRANSLATIONS } from "@/data/translations";
import { PHONE_E164, absoluteUrl } from "./site";

// Tool text is in English; agents translate for their user.
const t = TRANSLATIONS.en;
const ACTIVITY_CATEGORIES = ["rafting", "atv", "watersport"];
const PRICE_NOTE =
  "SAR prices are approximate and follow the exchange rate. The final price is confirmed on WhatsApp.";

const noInput = { type: "object", properties: {}, additionalProperties: false };
const text = (description: string) => ({ type: "string", maxLength: 200, description });

/** Read-only tools shared by the MCP server (/mcp) and in-browser WebMCP. */
export const agentTools = [
  {
    name: "list_cars",
    title: "List cars with driver",
    description:
      "List cars and vans available with a private driver in Bali, with passenger capacity and daily price. Does not check availability on a date.",
    inputSchema: {
      type: "object",
      properties: {
        min_passengers: {
          type: "integer",
          minimum: 1,
          description: "Only vehicles that seat at least this many passengers",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "list_activities",
    title: "List activities",
    description:
      "List rafting, flying fox, ATV and water sports packages in Bali, with inclusions and price per person.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ACTIVITY_CATEGORIES,
          description: "Only this kind of activity. Flying fox is under rafting.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "list_tour_routes",
    title: "List tour routes",
    description:
      "List day tour areas in Bali with suggested stops. Tours use a rented car with driver; see list_cars for prices.",
    inputSchema: noInput,
  },
  {
    name: "get_business_info",
    title: "Get business details and terms",
    description: "Get WhatsApp, phone, office address and booking terms.",
    inputSchema: noInput,
  },
  {
    name: "get_whatsapp_link",
    title: "Get a WhatsApp enquiry link",
    description:
      "Create a WhatsApp link with a prefilled enquiry. This does not send a message or make a booking: the customer opens the link and sends it.",
    inputSchema: {
      type: "object",
      properties: {
        service: text("Car, activity or tour route from the other tools"),
        travel_dates: text("Travel dates in Bali"),
        guests: text("Number of guests"),
        pickup_location: text("Hotel, address or area"),
      },
      additionalProperties: false,
    },
  },
];

class ToolInputError extends Error {}

function optionalText(args: Record<string, unknown>, key: string): string | undefined {
  const value = args[key];
  if (value === undefined) return undefined;
  if (typeof value !== "string" || value.length > 200) {
    throw new ToolInputError(`${key} must be text of up to 200 characters`);
  }
  return value.trim() || undefined;
}

function listActivities(category?: string) {
  const activities = ACTIVITIES_DATA.map((activity) => ({
    category: activity.category,
    name: t[activity.titleKey],
    includes: activity.includesKeys.map((key) => t[key]),
    prices_per_person: activity.pricing.map((tier) => ({
      applies_to: t[tier.labelKey],
      price_idr: tier.priceIdr,
      price_sar: tier.priceSar,
    })),
  }));
  const watersports = WATERSPORT_PACKAGES.map((pkg) => ({
    category: "watersport" as const,
    name: `${t.watersport_title}, ${t.package_prefix} ${pkg.packageLetter}: ${pkg.activitiesEn}`,
    includes: [t.watersport_note],
    prices_per_person: [
      { applies_to: t.tier_per_person, price_idr: pkg.priceIdr, price_sar: pkg.priceSar },
    ],
  }));
  return [...activities, ...watersports].filter((item) => !category || item.category === category);
}

function getResult(name: string, args: Record<string, unknown>): Record<string, unknown> {
  switch (name) {
    case "list_cars": {
      const min = args.min_passengers;
      if (min !== undefined && (!Number.isInteger(min) || (min as number) < 1)) {
        throw new ToolInputError("min_passengers must be a whole number of 1 or more");
      }
      return {
        included: t.cars_included_note,
        duration: t.cars_duration_note,
        overtime: t.cars_overtime_note,
        price_note: PRICE_NOTE,
        cars: CARS_DATA.filter((car) => min === undefined || car.capacity >= (min as number)).map(
          (car) => ({
            name: car.name,
            category: car.category,
            passengers: car.capacity,
            description: car.descriptionEn,
            price_per_day_idr: car.priceIdr,
            price_per_day_sar: car.priceSar,
          })
        ),
      };
    }
    case "list_activities": {
      const category = optionalText(args, "category");
      if (category && !ACTIVITY_CATEGORIES.includes(category)) {
        throw new ToolInputError(`category must be one of ${ACTIVITY_CATEGORIES.join(", ")}`);
      }
      return { price_note: PRICE_NOTE, activities: listActivities(category) };
    }
    case "list_tour_routes":
      return {
        note: t.tours_daily_limit_note,
        routes: TOUR_ROUTES_DATA.map((area) => ({
          name: area.nameEn,
          description: area.taglineEn,
          suggested_stops: area.spots.map((spot) => spot.nameEn),
        })),
      };
    case "get_business_info":
      return {
        name: SITE_CONFIG.name,
        description: t.about_description_1,
        whatsapp: PHONE_E164,
        phone: PHONE_E164,
        address: SITE_CONFIG.officeAddress,
        map_url: SITE_CONFIG.googleMapsUrl,
        terms: TERMS.en.sections,
        terms_url: absoluteUrl("/terms"),
      };
    case "get_whatsapp_link": {
      const details = [
        ["Service", "service"],
        ["Travel dates", "travel_dates"],
        ["Guests", "guests"],
        ["Pickup location", "pickup_location"],
      ].flatMap(([label, key]) => {
        const value = optionalText(args, key);
        return value ? [`${label}: ${value}`] : [];
      });
      const message = [`Hello ${SITE_CONFIG.name}, I would like to enquire about a booking.`, ...details];
      return {
        whatsapp_url: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message.join("\n"))}`,
      };
    }
    default:
      throw new ToolInputError(`Unknown tool: ${name}`);
  }
}

/** Runs a tool and returns an MCP tool result. Bad arguments are reported in the result. */
export function runAgentTool(name: string, args: unknown) {
  try {
    const input = typeof args === "object" && args !== null ? (args as Record<string, unknown>) : {};
    const result = getResult(name, input);
    return {
      content: [{ type: "text", text: JSON.stringify(result) }],
      structuredContent: result,
    };
  } catch (error) {
    if (!(error instanceof ToolInputError)) throw error;
    return { content: [{ type: "text", text: error.message }], isError: true };
  }
}
