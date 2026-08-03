import { ReactNode } from "react";
import { ArticleData } from "./article.types";
import { H1 } from "@/components/main/h1.component";
import Script from "next/script";

interface ArticleProps {
  data: ArticleData;
  children: ReactNode;
}

const Article = ({ data, children }: ArticleProps) => {
  // Default values for SEO
  const author = data.author || "Evgenii Perminov";
  const description = data.description || data.preview;
  const lastModified = data.lastModified || data.date;
  
  return (
    <article className="w-full max-w-3xl">
      {/* <h1 className="text-2xl font-bold text-white mb-4 text-center">
        {data.title}
      </h1> */}
      <H1 text={data.title} />
      {/* Schema.org ArticleStructured Data */}
      <Script id="article-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: data.title,
          description: description,
          keywords: data.tags.join(", "),
          author: {
            "@type": "Person",
            name: author,
            url: "https://www.evgeniiperminov.dev"
          },
          publisher: {
            "@type": "Person",
            name: "Evgenii Perminov",
            url: "https://www.evgeniiperminov.dev"
          },
          datePublished: data.date,
          dateModified: lastModified,
          image: data.image?.url || "/files/design/me.jpg",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://www.evgeniiperminov.dev${data.link}`
          }
        })}
      </Script>
      {/* Article tags for better SEO */}
      <div className="mb-4 flex flex-wrap gap-2">
        {data.tags.map((tag, index) => (
          <span
            key={index}
            className="border border-rule px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
      {/* Published date */}
      <p className="mb-8 border-b border-rule pb-6 font-mono text-[12px] text-muted">
        Published {data.date}
        {data.lastModified && data.lastModified !== data.date && (
          <> · updated {data.lastModified}</>
        )}
      </p>
      <div className="text-[15px] leading-[1.75] text-fg [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-mono [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:font-mono [&_h3]:text-base [&_h3]:font-bold [&_li]:mb-1 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </article>
  );
};

export const Code = ({ children }: { children: ReactNode }) => (
  <pre className="my-5 overflow-x-auto border border-rule bg-pane">
    <code className="block w-full whitespace-break-spaces p-4 font-mono text-[13px] leading-relaxed text-teal">
      {children}
    </code>
  </pre>
);

export const Italic = ({ children }: { children: ReactNode }) => (
  <i className="italic">{children}</i>
);

export const Link = ({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-teal underline decoration-teal/40 underline-offset-2 transition-colors hover:decoration-teal"
  >
    {children}
  </a>
);

export const Hr = () => (
  <div className="my-10 flex items-center justify-center">
    <span className="font-mono text-sm tracking-[0.5em] text-muted">···</span>
  </div>
);

export default Article;
