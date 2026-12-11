import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/site";

// Map browser language prefixes to our locales (Burmese browsers report "my").
function pickLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const prefs = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of prefs) {
    if ((LOCALES as readonly string[]).includes(lang)) return lang as Locale;
  }
  return DEFAULT_LOCALE;
}

const LEGACY_SERVICE_SLUGS = new Set([
  "move-in-move-out",
  "after-renovation",
  "house-cleaning",
  "office-cleaning",
  "condo-cleaning",
  "deep-cleaning",
  "junk-removal",
  "air-condition-services",
]);

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Redirect legacy /Home and /cleaning_services/* URLs before Next.js slash normalization.
  if (pathname === "/Home" || pathname === "/Home/") {
    return NextResponse.redirect(new URL(`/en${request.nextUrl.search}`, request.url), 301);
  }

  if (pathname.startsWith("/cleaning_services/")) {
    const slug = pathname.slice("/cleaning_services/".length).replace(/\/+$/, "");
    if (LEGACY_SERVICE_SLUGS.has(slug)) {
      const destination = new URL(
        `/en/services/${slug}${request.nextUrl.search}`,
        request.url,
      );
      return NextResponse.redirect(destination, 301);
    }
  }

  // Preserve the site's existing no-trailing-slash URL convention.
  if (pathname !== "/" && pathname.endsWith("/")) {
    const destination = request.nextUrl.clone();
    destination.pathname = pathname.slice(0, -1);
    return NextResponse.redirect(destination, 308);
  }

  if (pathname !== "/") return NextResponse.next();

  const locale = pickLocale(request.headers.get("accept-language"));
  return NextResponse.redirect(new URL(`/${locale}`, request.url));
}

export const config = {
  matcher: ["/", "/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
