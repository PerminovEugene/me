import { metadataBase } from "../metadata";
import { Metadata } from "next";
import React from "react";
import Link from "next/link";
import solidityGasOptimizationArticleData from "./solidity-gas-optimization-1/data";
import { H1 } from "@/components/main/h1.component";
import { Pane } from "@/components/header/design";
import { series } from "./series";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Articles by Evgenii Perminov | AI/ML, RAG & Web Development",
  description:
    "Read articles on RAG, embeddings, clustering, Solidity gas optimization and other tech topics by Evgenii Perminov, a senior software engineer.",
  keywords: [
    ...(metadataBase.keywords as string[]),
    "tech articles",
    "RAG tutorials",
    "embeddings tutorials",
    "cosine similarity",
    "hierarchical clustering",
    "solidity tutorials",
    "gas optimization",
    "web development tutorials",
  ],
  openGraph: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...(metadataBase.openGraph as any),
    title: "Articles by Evgenii Perminov | AI/ML, RAG & Web Development",
    description:
      "Read articles on RAG, embeddings, clustering, Solidity gas optimization and other tech topics by Evgenii Perminov.",
    url: "https://www.evgeniiperminov.dev/articles",
  },
  alternates: {
    canonical: "https://www.evgeniiperminov.dev/articles",
  },
};

// Fine for now
const articles = [
  solidityGasOptimizationArticleData,
  // howToCreatePetProjectsArticleData,

  // Add more articles here
];

const ArticlesPage = () => {
  return (
    <div className="print:p-0">
      <H1 text="Articles" />

      <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-muted">
        Notes on the things that cost me the most time to work out. Written up
        so the next person spends less.
      </p>

      <div className="flex max-w-3xl flex-col gap-6">
        {articles.map((article) => (
          <Link key={article.link} href={article.link} className="group block">
            <Pane
              title={article.date}
              className="px-6 pb-6 pt-7 transition-colors duration-200 group-hover:border-teal group-focus-visible:border-amber"
            >
              <h2 className="font-mono text-xl font-bold leading-snug text-fg transition-colors duration-200 group-hover:text-teal">
                {article.title}
              </h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
                {article.preview}
              </p>
              <p className="mt-4 font-mono text-[12px] text-teal">
                read{" "}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </p>
            </Pane>
          </Link>
        ))}
      </div>

      <div className="mt-6 flex max-w-3xl flex-col gap-6">
        <h2 className="font-mono text-[12px] uppercase tracking-[0.18em] text-muted">
          Series — published elsewhere
        </h2>

        {series.map((s) => (
          <Pane key={s.title} title={s.date} className="px-6 pb-6 pt-7">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-mono text-xl font-bold leading-snug text-fg">
                {s.title}
              </h3>
              <span className="font-mono text-[12px] text-muted">
                {s.parts.length} parts on {s.source}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              {s.preview}
            </p>

            <ol className="mt-6 flex flex-col gap-4 border-t border-rule pt-5">
              {s.parts.map((part, index) => (
                <li key={part.link} className="flex gap-3">
                  <span className="mt-[3px] font-mono text-[12px] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <a
                      href={part.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-mono text-[15px] font-bold leading-snug text-fg transition-colors duration-200 hover:text-teal focus-visible:text-amber"
                    >
                      {part.title}{" "}
                      <span className="inline-block text-teal transition-transform duration-200 group-hover:translate-x-1">
                        ↗
                      </span>
                    </a>
                    <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-muted">
                      {part.preview}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Pane>
        ))}
      </div>
    </div>
  );
};

export default ArticlesPage;
