import { SITE_CONFIG } from "@/config/site";
import { referenceRedirect, referenceResponse } from "@/lib/wa-tracking/reference-server";

const WEBSITE = "syababbalitour.com";

export const POST = () => referenceResponse(WEBSITE);

export const GET = (request: Request) => referenceRedirect(request, WEBSITE, [SITE_CONFIG.whatsappNumber]);
