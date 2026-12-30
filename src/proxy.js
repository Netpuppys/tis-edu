import { NextResponse } from "next/server";
import LEGACY_ASSETS from "@/lib/data/legacyAssetRedirects.json";

// Permanent (308) redirects that keep old, shared or indexed file URLs working.
// next.config redirects() don't run for /_next/* paths, hence this proxy (Next 16 name for middleware).

// PDFs used to be bundled through webpack and opened from
// /_next/static/files/public/<path>. They are now served straight from
// /public/<path>.
const LEGACY_FILES_PREFIX = "/_next/static/files/public/";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname.startsWith(LEGACY_FILES_PREFIX)) {
    url.pathname = "/" + pathname.slice(LEGACY_FILES_PREFIX.length);
    return NextResponse.redirect(url, 308);
  }

  // Images moved from scattered public/ folders into public/pages/ and
  // public/common/. The map's keys are the old paths, decoded (spaces etc.).
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // Malformed escape: use the raw path.
  }
  const target = LEGACY_ASSETS[decoded];
  if (target) {
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

// Only the old locations run the proxy; everything else is untouched.
// Keep in sync with the keys of legacyAssetRedirects.json.
export const config = {
  matcher: [
    "/_next/static/files/public/:path*",
    "/(Awards|Banner|Clubs|Confluence|Event|Header|Home|LandingPage|Music|ProminentPersonalities|awadh|backgrounds|boardingLife|delete-later|doodles|foundersDay|icons|infirmary|logos|mentor|national-games|ourMangement|ourhistory|parents-testimonial|pictures|raasta-students|sports-achievements|sportsDay|statsNew|tc|teachers|tieUps|vision|whyTIS|workstations)/:path*",
    "/MandatoryPDF/:file(Brochure|Calendar|Nov2024|Tattoo|TheVoice|theVoice2|Wisdom|PDFicon).png",
    "/:file(facebook|instagram|linkedin|loader|twitter|youtube).svg",
    "/phone_ringing.gif",
    "/logo.png",
    "/school_logo.png",
    "/thank-you.webp",
  ],
};
