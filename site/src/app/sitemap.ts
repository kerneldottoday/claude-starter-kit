import type { MetadataRoute } from "next";
import { LANGUAGES, pathOf, type PagePath } from "@/i18n/langs";
import { SITE_URL } from "@/site";
import { alternates } from "@/views/meta";

export const dynamic = "force-static";

function entries(page: PagePath, rest: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority">): MetadataRoute.Sitemap {
  return LANGUAGES.map((l) => ({ url: `${SITE_URL}${pathOf(l, page)}`, ...rest, alternates: { languages: alternates(page) } }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...entries("", { changeFrequency: "weekly", priority: 1 }), ...entries("/legal", { changeFrequency: "yearly", priority: 0.2 })];
}
