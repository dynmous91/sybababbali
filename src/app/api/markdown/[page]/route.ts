import { renderPageMarkdown } from "@/lib/agent/markdown";

// Reached through src/proxy.ts when a page is requested with Accept: text/markdown.
export async function GET(_request: Request, { params }: { params: Promise<{ page: string }> }) {
  const markdown = renderPageMarkdown((await params).page);
  if (markdown === null) return new Response("Not found", { status: 404 });

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": "ar",
      // Keep shared caches from serving this to browsers at the same URL
      "Cache-Control": "no-store",
    },
  });
}
