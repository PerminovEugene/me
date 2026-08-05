import { MetadataRoute } from "next";
import { SITE_URL, aiAgents, excludedPaths } from "./crawl-policy";

/**
 * robots.txt.
 *
 * Two jobs: keep the placeholder pages out of the crawl, and say explicitly
 * that assistant and training crawlers are welcome everywhere else.
 *
 * The per-agent groups are generated rather than typed out because of how the
 * robots.txt matching rule works: a crawler obeys exactly one group — the most
 * specific one that names it — and ignores `*` completely once it matches. A
 * hand-written `User-agent: GPTBot / Allow: /` group would therefore *undo*
 * the exclusions below for that one crawler. Deriving every group from the
 * same `excludedPaths` array removes the chance of that drift.
 */
export default function robots(): MetadataRoute.Robots {
  const rule = (userAgent: string | string[]) => ({
    userAgent,
    allow: "/",
    disallow: excludedPaths,
  });

  return {
    rules: [
      // Everything not named below, including Googlebot and Bingbot.
      rule("*"),

      // Named so the intent is on the record, not because access was missing.
      ...aiAgents.map(rule),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
