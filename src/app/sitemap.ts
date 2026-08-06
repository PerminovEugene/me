import { MetadataRoute } from "next";
import { articles } from "./articles/articles";
import { learningRoutes } from "@/components/learning/learning.lib";
import { SITE_URL, excludedPaths } from "./crawl-policy";

/**
 * sitemap.xml.
 *
 * Two rules this file exists to enforce:
 *
 *  1. Every URL listed must return 200. The previous version advertised
 *     `/career` and `/hobbies`, neither of which has a `page.tsx` — both are
 *     404s. A sitemap full of 404s is not a neutral mistake: it is the one
 *     document a crawler treats as the author's own statement of what the site
 *     contains, so errors in it discount the rest of the file.
 *
 *  2. Every URL that returns 200 and is worth reading must be listed. The
 *     previous version reached 3 of the 13 real pages — the three CVs, the
 *     all-stack chart and the pet-projects page were all missing, which is
 *     most of the evidence that this person can do the job.
 *
 * `excludedPaths` is applied as a filter at the end rather than trusted to
 * hand-editing, so a page can never be blocked in robots.txt and advertised
 * here at the same time.
 */

/**
 * Last substantive edit per section, taken from the commit history at the time
 * of writing. Bump the relevant line when a section's content actually
 * changes.
 *
 * These are deliberately not `new Date()`. Stamping every URL with the build
 * time tells a crawler the entire site changed on every deploy, which is
 * false; once it has been caught out a few times it stops using the field to
 * decide what to re-crawl, and the genuinely-updated pages lose their signal
 * along with the rest.
 */
const updated = {
  home: "2026-08-04",
  cv: "2026-08-04",
  cvFullStack: "2026-08-03",
  allStack: "2026-08-03",
  projects: "2026-08-03",
  articlesIndex: "2026-08-04",
  learning: "2026-08-04",
  contacts: "2026-08-03",
  cvPdfs: "2026-08-03",
};

type Entry = MetadataRoute.Sitemap[number];

const entry = (
  path: string,
  lastModified: string,
  changeFrequency: Entry["changeFrequency"],
  priority: number,
): Entry => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(lastModified),
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Entry[] = [
    entry("", updated.home, "monthly", 1.0),

    // Career is the reason someone searches this name, so it outranks
    // everything except the front door. The three CVs are one document written
    // for three readers; the complete one is the canonical version and the
    // other two are ranked below it to make that clear.
    entry("/career/hand-crafted", updated.cv, "monthly", 0.9),
    entry("/career/ai-engineer", updated.cv, "monthly", 0.8),
    entry("/career/full-stack-engineer", updated.cvFullStack, "monthly", 0.8),
    entry("/career/all-stack", updated.allStack, "monthly", 0.8),
    entry("/career/projects", updated.projects, "monthly", 0.6),

    entry("/articles", updated.articlesIndex, "weekly", 0.8),

    entry("/learning", updated.learning, "weekly", 0.7),
    // One entry per medium, from the config that generates the pages, so a new
    // medium never needs a slug typed in two places.
    ...learningRoutes.map((route) =>
      entry(route.link, updated.learning, "weekly", 0.5),
    ),

    entry("/contacts", updated.contacts, "yearly", 0.6),
  ];

  // Articles carry their own dates, which are the only accurate ones on the
  // site — an article's publication date is a fact, not an estimate.
  const articlePages: Entry[] = articles.map((article) =>
    entry(
      article.link,
      article.lastModified ?? article.date,
      "yearly",
      0.7,
    ),
  );

  // The CVs are also served as PDFs, and PDFs are indexed as documents in
  // their own right. For a name query they are often the result a recruiter
  // actually wants, so they belong in the sitemap rather than being left for a
  // crawler to stumble into.
  const documents: Entry[] = [
    "/files/cv/CV_Evgenii_Perminov_Complete.pdf",
    "/files/cv/CV_Evgenii_Perminov_AI_Engineer.pdf",
    "/files/cv/CV_Evgenii_Perminov_Full_Stack.pdf",
  ].map((path) => entry(path, updated.cvPdfs, "monthly", 0.5));

  // The machine-readable site summary. Assistants generally fetch /llms.txt
  // directly, but listing it costs one line and removes the assumption.
  const machineReadable: Entry[] = [
    entry("/llms.txt", updated.home, "monthly", 0.4),
  ];

  return [...pages, ...articlePages, ...documents, ...machineReadable].filter(
    (item) => !excludedPaths.some((path) => item.url === `${SITE_URL}${path}`),
  );
}
