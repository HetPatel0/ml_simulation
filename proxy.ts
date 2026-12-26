import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const AGENT_LLMS_TXT = "https://mlsimulation.vercel.app/llms.txt";
const AGENT_SITEMAP = "https://mlsimulation.vercel.app/sitemap.xml";

const MARKDOWN_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  Vary: "Accept",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "public, max-age=0, must-revalidate",
  Link: `<${AGENT_LLMS_TXT}>; rel="llms", <${AGENT_SITEMAP}>; rel="sitemap"`,
};

function wantsMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  return accept
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .some((part) => part.startsWith("text/markdown"));
}

/**
 * Content negotiation for agents. Requests that explicitly ask for
 * `Accept: text/markdown` receive a Markdown document (and a Markdown 404 for
 * unknown paths). The Markdown builder is lazily imported so normal HTML
 * requests never eagerly parse site metadata/cheatsheet catalogs.
 */
export async function proxy(request: NextRequest) {
  if (wantsMarkdown(request.headers.get("accept"))) {
    const { markdownForPath } = await import("@/lib/agent-markdown");
    const document = markdownForPath(request.nextUrl.pathname);
    return new NextResponse(document.body, {
      status: document.status,
      headers: MARKDOWN_HEADERS,
    });
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
