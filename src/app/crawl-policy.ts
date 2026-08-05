/**
 * Crawl policy — the single source of truth shared by `robots.ts` and
 * `sitemap.ts`.
 *
 * These two files are the only thing a crawler reads before it decides what
 * this site *is*, so they must agree. A URL that robots.txt blocks but the
 * sitemap advertises is a contradiction: Google reports it as "Indexed, though
 * blocked by robots.txt", and the page ends up in the index as a bare URL with
 * no snippet — the worst of both outcomes. Keeping both lists derived from the
 * constants below makes that state unrepresentable.
 */

export const SITE_URL = "https://www.evgeniiperminov.dev";

/**
 * Paths deliberately kept out of both the sitemap and the crawl.
 *
 * Every entry here is a page that currently renders placeholder or broken
 * copy. They are live URLs — a crawler finds them whether or not anything
 * links to them — and thin pages do real damage twice over: they dilute the
 * site's topical signal for search, and an LLM summarising this person will
 * happily quote "Painting page" as a fact about them.
 *
 * NOTE: `Disallow` stops the crawl, which is not the same as `noindex`. A
 * blocked URL can still be indexed URL-only if something external links to it.
 * The complete fix is a `robots: { index: false }` export on each page's
 * metadata — that lives in the page files, so it is listed in the SEO report
 * rather than done here.
 */
export const excludedPaths = [
  // Placeholder pages: the body is the page's own name and nothing else.
  "/career/resources",
  "/hobbies/music",
  "/hobbies/traveling",
  "/hobbies/painting",
  "/hobbies/healthy-lifestyle",

  // Unfinished draft. The visible text breaks mid-sentence and switches from
  // Ollama context windows to Solidity's `unchecked` keyword; its data file is
  // a copy of the Solidity article's, so the page also carries the wrong title
  // and a canonical link pointing at a different article.
  "/articles/llm-for-files-sorting",

  // Four sentences of generic advice, already commented out of the article
  // index. Too thin to earn a snippet.
  "/articles/how-to-create-pet-projects",

  // Post-submit confirmation. No standalone value, and it is reachable only
  // after a form POST.
  "/contacts/thank-you",
];

/**
 * Agents given an explicit group in robots.txt.
 *
 * Crawling is allowed by default, so none of this *grants* access that was
 * missing. It is written down because a named group is an unambiguous
 * statement of intent — the reason the site exists is to be read, including by
 * models. Two of these tokens are not crawlers at all: `Google-Extended` and
 * `Applebot-Extended` control whether already-crawled content may be used for
 * AI grounding and training, and they can only ever be opted *out* of. Leaving
 * them allowed is the whole point of this file.
 *
 * A crawler that matches a specific group ignores the `*` group entirely, so
 * `robots.ts` applies the same `excludedPaths` to every group below. Listing
 * an agent here without that mirroring would quietly hand it the stub pages.
 */
export const aiAgents = [
  // OpenAI: training crawler, search index, and live user-triggered fetches.
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",

  // Anthropic: training crawler, search index, and live user-triggered fetches.
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",

  // Perplexity: index and live fetches.
  "PerplexityBot",
  "Perplexity-User",

  // Grounding/training permission tokens, not crawlers — see note above.
  "Google-Extended",
  "Applebot-Extended",

  // Others that surface content in assistant answers.
  "Amazonbot",
  "Meta-ExternalAgent",
  "DuckAssistBot",
  "cohere-ai",
  "YouBot",

  // Common Crawl. Not an assistant itself, but its archive is training input
  // for many of them, which makes it one of the higher-leverage entries here.
  "CCBot",
];
