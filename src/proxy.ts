import { NextResponse } from "next/server";

/**
 * Staging guard. When the server runs with NOINDEX=true (set only on the
 * staging app in Coolify, e.g. new.lith-onbharat.com), every response carries
 * an X-Robots-Tag header that tells search engines not to index or follow it.
 * Read at request time, so the same image serves staging and production.
 */
export function proxy() {
  const response = NextResponse.next();
  if (process.env.NOINDEX === "true") {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}
