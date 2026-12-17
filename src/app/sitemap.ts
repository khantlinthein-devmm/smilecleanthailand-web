import type { MetadataRoute } from "next";
import { LOCALES, LOCALE_META, SITE_URL, alternatesFor } from "@/lib/site";
import { AREA_LOCALES, AREAS } from "@/lib/areas";
import { SERVICES, POSTS } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; lastModified: Date; changeFrequency: "weekly" | "monthly"; priority: number; images?: string[] }[] = [
    ...["", "/about", "/services", "/faq", "/blog", "/testimonials", "/booking", "/contact", "/careers", "/privacy", "/terms"].map((path) => ({
      path,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
    })),
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7, images: [`${SITE_URL}${s.image}`] })),
  ];
  const localizedPages = LOCALES.flatMap((l) =>
    pages.map(({ path, ...rest }) => {
      const { canonical, languages } = alternatesFor(l, path);
      return { url: canonical, alternates: { languages }, ...rest };
    }),
  );
  const localizedPosts = POSTS.flatMap((post) => {
    const availableLocales = LOCALES.filter((locale) => Boolean(post[locale]));
    const languages = Object.fromEntries(
      availableLocales.map((locale) => [
        LOCALE_META[locale].hreflang,
        `${SITE_URL}/${locale}/blog/${post.slug}`,
      ]),
    );
    return availableLocales.map((locale) => ({
      url: `${SITE_URL}/${locale}/blog/${post.slug}`,
      alternates: { languages },
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [`${SITE_URL}${post.image}`],
    }));
  });
  const areaPages = AREAS.flatMap((area) => {
    const languages = Object.fromEntries(
      AREA_LOCALES.map((locale) => [
        LOCALE_META[locale].hreflang,
        `${SITE_URL}/${locale}/areas/${area.slug}`,
      ]),
    );
    return AREA_LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}/areas/${area.slug}`,
      alternates: { languages },
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  });
  return [...localizedPages, ...areaPages, ...localizedPosts];
}
