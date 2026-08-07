import { ArticleData } from "@/components/lib/article/article.types";
import solidityGasOptimizationArticleData from "./solidity-gas-optimization-1/data";
// import howToCreatePetProjectsArticleData from "./how-to-create-pet-projects/data";

/** Newest first — the only order a blog index reads in. */
export const byNewest = <T extends { date: string }>(a: T, b: T) =>
  Date.parse(b.date) - Date.parse(a.date);

/**
 * Everything published here, in publication order. One source of truth: the
 * index page and the navigation pane both read this list, so the order in the
 * tree and the order on the page cannot drift apart.
 */
export const articles: ArticleData[] = [
  solidityGasOptimizationArticleData,
  // howToCreatePetProjectsArticleData,
].sort(byNewest);
