import { absoluteUrl } from "@/lib/agent/site";

// A route instead of robots.ts because Next.js has no field for Content-Signal.
export function GET() {
  const body = `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
