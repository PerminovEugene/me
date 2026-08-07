import {
  Language,
  LearningItem,
  LearningTrack,
  Medium,
  MediumConfig,
  Status,
} from "./learning.types";

/**
 * The four media, in the order they appear in the nav and in the log's
 * MEDIUM column. Adding one here adds a route, a nav row, a sitemap entry
 * and a page — nothing else needs touching.
 */
export const mediaOrder: Medium[] = [
  Medium.Book,
  Medium.Course,
  Medium.Article,
  Medium.Video,
];

export const mediaConfig: Record<Medium, MediumConfig> = {
  [Medium.Book]: {
    slug: "books",
    label: "Books",
    column: "book",
    progressVerb: "read",
    blurb:
      "The slowest thing on the list. A book earns its months or it gets dropped.",
  },
  [Medium.Course]: {
    slug: "courses",
    label: "Courses",
    column: "course",
    progressVerb: "done",
    blurb:
      "Anything with a syllabus and somebody else setting the pace — languages included.",
  },
  [Medium.Article]: {
    slug: "articles",
    label: "Articles",
    column: "article",
    progressVerb: "read",
    blurb:
      "Read once, kept because it changed how I do something. Not the ones I wrote — those are under Blog.",
  },
  [Medium.Video]: {
    slug: "videos",
    label: "Videos",
    column: "video",
    progressVerb: "watched",
    blurb: "Talks, lectures and recorded walk-throughs.",
  },
};

/**
 * The named pursuits. A track is the "I am learning X" part; the items below
 * are the individual things that serve it. Most of the log has no track, and
 * that is the point — reading something for its own sake is still learning.
 */
export const tracks: LearningTrack[] = [
  {
    id: "languages",
    title: "Languages",
  },
  {
    id: "ai-engineering",
    title: "AI engineering",
  },
];

/**
 * The log itself, newest first within each status — the order on the page is
 * computed, so this list only has to stay readable.
 *
 * Dates are "Month YYYY", the same format the CV and the tech-stack chart use,
 * with an optional day in front — "3 August 2026" — for anything started on a
 * day worth recording. A running item has no end date; a queued one has no
 * dates at all.
 */
export const learningItems: LearningItem[] = [
  {
    title: "Stanford CS329A: Self-Improving AI Agents",
    medium: Medium.Video,
    status: Status.Running,
    source: "Stanford Online · Autumn 2025",
    language: Language.English,
    link: "https://www.youtube.com/playlist?list=PLangBM27OtEA",
    startDate: "5 August 2026",
    progress: { done: 1, total: 9 },
    track: "ai-engineering",
    tags: ["llm", "ai", "agents"],
  },
  {
    title: "Stanford CME295: Transformers and Large Language Models",
    medium: Medium.Video,
    status: Status.Running,
    source: "Stanford Online · Autumn 2025",
    language: Language.English,
    link: "https://www.youtube.com/playlist?list=PLoROMvodv4rOCXd21gf0CF4xr35yINeOy",
    startDate: "3 August 2026",
    progress: { done: 1, total: 9 },
    track: "ai-engineering",
    tags: ["llm", "ai", "transformer"],
  },
  {
    title: "Neural Networks: Zero to Hero",
    medium: Medium.Video,
    status: Status.Queued,
    source: "Andrej Karpathy",
    language: Language.English,
    link: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ",
    progress: { done: 0, total: 10 },
    track: "ai-engineering",
    tags: ["llm", "ai", "transformer"],
  },
  {
    title: "Smrt English — Upper-Intermediate English with Neal",
    medium: Medium.Video,
    status: Status.Running,
    source: "Smrt English · Neal",
    language: Language.English,
    link: "https://www.youtube.com/playlist?list=PLD-YxwW2jAGzJKDuiLQ6HFI0nOUwoMLoD",
    startDate: "1 August 2026",
    track: "languages",
    tags: ["english", "language"],
  },
  {
    title: "Settle in Estonia",
    medium: Medium.Course,
    status: Status.Running,
    source: "Integratsiooni Sihtasutus",
    language: Language.Estonian,
    startDate: "6 April 2026",
    track: "languages",
    tags: ["estonian", "language"],
    note: "The state adaptation programme — language plus how the country actually works.",
  },
  {
    title: "Hugging Face NLP Course",
    medium: Medium.Course,
    status: Status.Queued,
    source: "Hugging Face",
    language: Language.English,
    link: "https://huggingface.co/learn/nlp-course",
    track: "ai-engineering",
    tags: ["nlp", "embeddings", "python"],
    note: "The embedding half of a RAG pipeline, done properly rather than by trial and error.",
  },
  {
    title: "Designing Data-Intensive Applications, 2nd edition",
    medium: Medium.Book,
    status: Status.Queued,
    source: "Martin Kleppmann, Chris Riccomini · 2026",
    language: Language.English,
    tags: ["distributed systems", "databases"],
  },
  {
    title: "Attention Is All You Need",
    medium: Medium.Article,
    status: Status.Queued,
    source: "Vaswani et al. · NeurIPS 2017",
    language: Language.English,
    link: "https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf",
    track: "ai-engineering",
    tags: ["llm", "ai", "transformer"],
  },
];
