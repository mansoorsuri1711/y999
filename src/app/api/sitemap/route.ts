import { NextResponse } from "next/server";

/** Legacy endpoint — prefer /sitemap-index.xml */
export function GET() {
  return NextResponse.redirect(new URL("/sitemap-index.xml", "https://y9999games.com.pk"), 308);
}
