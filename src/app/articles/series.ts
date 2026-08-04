import { byNewest } from "./articles";

export type SeriesPart = {
  title: string;
  /** Short form for the navigation pane, where a row is ~20 characters wide. */
  navTitle: string;
  preview: string;
  link: string;
};

export type SeriesData = {
  title: string;
  date: string;
  source: string;
  preview: string;
  parts: SeriesPart[];
};

const ragResearchSeries: SeriesData = {
  title: "RAG for messy-folder-reorganizer-ai",
  date: "2025-03-28",
  source: "dev.to",
  preview:
    "First research into RAG and embeddings, written while teaching a Rust CLI to work out which folder a file belongs in.",
  parts: [
    {
      title: "Adding RAG and ML to AI files reorganization CLI",
      navTitle: "Adding RAG and ML",
      preview:
        "Version 0.2: a Qdrant vector store and clustering replace plain LLM prompting for matching files to existing folders.",
      link: "https://dev.to/evgeniiperminov/adding-rag-and-ml-to-ai-files-reorganization-cli-messy-folder-reorganizer-ai-1d3",
    },
    {
      title: "How cosine similarity helped my CLI decide where files belong",
      navTitle: "Cosine similarity",
      preview:
        "Why cosine distance is the metric that fits file and folder embeddings, and what the alternatives got wrong.",
      link: "https://dev.to/evgeniiperminov/how-cosine-similarity-helped-my-cli-decide-where-files-belong-messy-folder-reorganizer-ai-fm3",
    },
    {
      title:
        "Making embeddings understand files and folders with simple sentences",
      navTitle: "Embeddings from sentences",
      preview:
        "Wrapping raw names in a short natural sentence measurably improved classification quality.",
      link: "https://dev.to/evgeniiperminov/making-embeddings-understand-files-and-folders-with-simple-sentences-messy-folder-reorganizer-ai-mjg",
    },
    {
      title: "Embeddings clustering with agglomerative hierarchical clustering",
      navTitle: "Hierarchical clustering",
      preview:
        "Normalization, cosine distance and step-by-step merging — grouping leftover files without knowing the cluster count up front.",
      link: "https://dev.to/evgeniiperminov/embeddings-clustering-with-agglomerative-hierarchical-clustering-messy-folder-reorganizer-ai-520k",
    },
  ],
};

/**
 * Newest series first. The parts *inside* a series keep their written order —
 * part 2 assumes part 1, so that sequence carries information and reversing it
 * would break the argument.
 */
export const series = [ragResearchSeries].sort(byNewest);
