import { NextResponse } from "next/server";

/** Legacy endpoint — prefer /robots.txt */
export function GET() {
  return NextResponse.redirect(new URL("/robots.txt", "https://y9999games.com.pk"), 308);
}
