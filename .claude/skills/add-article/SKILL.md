---
name: add-article
description: Add a blog post to /articles — the data file, the page, the index registration and the sitemap entry — or add a part to a dev.to series. Use when asked to "write a new article", "add a blog post", "publish a post", or "add a dev.to series part".
argument-hint: "[slug or title]"
---

# Add an article

The Blog section serves two different things and they are wired differently:

- **A post hosted here** — its own route under `/articles/<slug>`, written as
  JSX. Registered in `articles.ts`.
- **A part of a series published on dev.to** — no local page, just an outbound
  link. Registered in `series.ts`.

Pick the right one first; the steps do not overlap.

---

## A post hosted here

### Files

| File | Role |
| --- | --- |
| `src/app/articles/<slug>/data.ts` | `ArticleData` — title, date, tags, preview, SEO, OG image |
| `src/app/articles/<slug>/page.tsx` | The prose, as JSX |
| `src/app/articles/articles.ts` | **The registration.** Drives the index page *and* the nav pane |
| `src/app/sitemap.ts` | Second, hand-maintained list — must be edited too |
| `public/files/...` | Images referenced by the post |

### 1. `data.ts`

```ts
import { ArticleData } from "../../../components/lib/article/article.types";

const myArticleData: ArticleData = {
  title: "Solidity Gas Optimization: Part 1",
  date: "2025-01-29",
  lastModified: "2025-02-10",
  tags: ["Solidity", "Gas", "Optimization", "Blockchain"],
  preview: "Learn a few basic tricks of gas optimization in Solidity.",
  description: "A comprehensive guide to optimizing gas costs in Solidity smart contracts…",
  link: "/articles/solidity-gas-optimization-1",
  author: "Evgenii Perminov",
  image: {
    url: "/files/design/cat-with-diagram.webp",
    alt: "Gas Optimization in Solidity Smart Contracts",
  },
};

export default myArticleData;
```

Rules that actually bite:

- **`date` must be `YYYY-MM-DD`.** The index sorts with
  `Date.parse(b.date) - Date.parse(a.date)`; `"August 2026"` parses
  inconsistently and lands the post in the wrong place.
- **`link` must be `/articles/<slug>`, matching the directory.** The nav pane
  derives its match path from `article.link.split("/").pop()`, and the sitemap
  URL is built from `link` — a mismatch produces a nav row that never highlights
  and a sitemap entry pointing at a 404.
- `preview` is the one-line card text on the index. `description` is the SEO/OG
  one and falls back to `preview` when absent. `tags` render as chips *and*
  become the JSON-LD `keywords`. `lastModified` prints `· updated <date>` only
  when it differs from `date`.
- `image.url` goes in the article's structured data; without it the schema falls
  back to `/files/design/me.jpg`, which is a photo of the author, not the post.
  Set a real one.

Do not copy `how-to-create-pet-projects/data.ts`, which pulls its `link` from
`routes.articles.next` — that indirection is legacy and that article is
commented out of the index.

### 2. `page.tsx`

Everything is composed from `@/components/lib/article/article.component`, which
renders the `H1`, the tag chips, the published line and the JSON-LD.

```tsx
import Article, {
  Code,
  Hr,
  Italic,
  Link,
} from "@/components/lib/article/article.component";
import myArticleData from "./data";
import Section from "@/components/lib/section/section.component";

const MyArticlePage = () => {
  return (
    <Article data={myArticleData}>
      <Section>
        <p>Opening paragraph.</p>
      </Section>
      <Hr />
      <Section>
        <p>
          A point, with an <Italic>emphasis</Italic> and a{" "}
          <Link href="https://example.com">reference</Link>.
        </p>
        <Code>{`function example() {
  return 1;
}`}</Code>
      </Section>
    </Article>
  );
};

export default MyArticlePage;
```

The vocabulary, and nothing else:

- `Section` — one idea per section; it carries the bottom margin.
- `Hr` — the `···` divider between sections. Not decoration; it marks a turn in
  the argument.
- `Code` — a `<pre>` block. Pass a template literal so indentation survives.
- `Italic`, `Link` (always opens in a new tab with `rel="noopener noreferrer"`).
- `<strong>`, `<p>`, `<ul>`, `<ol>`, `<h2>`, `<h3>` — styled by the `Article`
  wrapper's descendant selectors, so use the plain tags.
- `next/image` for images, and
  `@/components/lib/accordion/accordion.component` for a reveal (the existing
  post hides a meme behind one).

**Escape apostrophes and quotes in JSX text** — `don&apos;t`, `&quot;`.
`eslint-config-next` fails the build on raw ones (`react/no-unescaped-entities`),
and this is the single most common way a new post breaks lint.

### 3. Register it — this is the step that publishes it

`src/app/articles/articles.ts`:

```ts
import myArticleData from "./<slug>/data";

export const articles: ArticleData[] = [
  solidityGasOptimizationArticleData,
  myArticleData,
].sort(byNewest);
```

One edit, two surfaces: the `/articles` index cards and the Blog nav pane
(`articlesSubHeaderConfig` maps over this same list). Array order does not
matter — `.sort(byNewest)` runs on it.

### 4. `src/app/sitemap.ts`

A **separate hand-maintained list** with its own import. It does not read
`articles.ts`, so a post registered in step 3 is live on the site and absent
from the sitemap until you add it here:

```ts
import myArticleData from './articles/<slug>/data';

const articles = [
  solidityGasOptimizationArticleData,
  myArticleData,
];
```

### 5. Assets

Images go under `public/files/` (`design/` for figures, `memes/` for the reward
image) and are referenced from `/files/...`. Give `next/image` explicit
`width`/`height`.

### Optional but worth doing: page metadata

Article pages currently export no `metadata`, so they inherit the root layout's
site-wide title and description; per-post SEO comes only from the JSON-LD inside
`Article`. If the post matters for search, add the same block
`src/app/articles/page.tsx` uses — `metadataBase` spread, own `title`,
`description`, `openGraph.url` and `alternates.canonical` pointing at the post's
URL. Mention it rather than silently skipping it.

### Not required

`src/routing/routing.tsx` has a `routes.articles.next` map. The nav is **not**
built from it — it is derived from `articles.ts` — and the only consumer is the
commented-out pet-projects article. Add an entry there only if you want a named
route constant; skipping it changes nothing.

---

## A part of a dev.to series

Edit `src/app/articles/series.ts` only. Append to the existing series' `parts`,
or add a new `SeriesData` and include it in the exported `series` array.

```ts
{
  title: "Full title as published",
  navTitle: "Short form",
  preview: "One sentence on what the part actually shows.",
  link: "https://dev.to/evgeniiperminov/…",
},
```

- **Order inside `parts` is written order and is never sorted** — part 2 assumes
  part 1, so append rather than insert.
- `navTitle` is for the nav pane, roughly 20 characters wide. Keep it short.
- Only the series list itself sorts, by `date`, newest first.
- Series parts are external, so they get no page, no `data.ts` and no sitemap
  entry.

---

## Verify

Per `CLAUDE.md`: read the code, then typecheck and lint. Do not start the dev
server, open a browser, or take screenshots.

```bash
npx tsc --noEmit
npm run lint
```

Then confirm by reading:

- `link` in `data.ts` matches the directory name;
- `date` is `YYYY-MM-DD`;
- the post is in **both** `articles.ts` and `sitemap.ts`;
- no unescaped `'` or `"` in JSX text;
- every referenced image exists under `public/`.

If the author should eyeball the rendered post, say so and let them run the app.
