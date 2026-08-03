import React from "react";
import { routes } from "@/routing/routing";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { Metadata } from "next";
import { Pane } from "@/components/header/design";
import classNames from "classnames";

export const metadata: Metadata = {
  title: "Evgenii Perminov | Staff Software Engineer & Tech Enthusiast",
  description:
    "Personal website of Evgenii Perminov, a full-stack developer specializing in AI/ML engineering — RAG pipelines, embeddings and LLM tooling — on top of TypeScript and Node.js. View my portfolio, read tech articles, or contact me for collaboration.",
  alternates: {
    canonical: "https://www.evgeniiperminov.dev",
  },
};

/**
 * The readout, laid out like `neofetch`: a portrait where the distro logo
 * would go, and the facts as aligned key/value rows beside it.
 */
const facts: [string, React.ReactNode][] = [
  ["role", "Staff Full-stack Engineer · Clairbytes OÜ"],
  ["uptime", "11 years in production"],
  ["stack", "TypeScript · Node.js · React · Python · PostgreSQL · Kubernetes"],
  ["shipping", "RAG pipelines, LLM tooling, event-driven services"],
  ["learning", "AI / ML"],
  ["locale", "Tallinn, Estonia · remote"],
];

const destinations = [
  {
    title: "Career",
    href: routes.career.next.cv.link,
    body: "Eleven years, role by role — plus every technology mapped to the places I actually used it.",
  },
  {
    title: "Articles",
    href: routes.articles.link,
    body: "Things I learned the expensive way. RAG and embeddings research, and pet projects that survived contact with me.",
  },
  {
    title: "Contacts",
    href: routes.contacts.link,
    body: "A form that lands in my inbox. No newsletter, no funnel, no follow-up sequence.",
  },
];

const HomePage = () => {
  return (
    <div className="pb-8">
      {/* Schema.org WebSite Structured Data */}
      <Script id="website-schema" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Evgenii Perminov | Staff Software Engineer",
          url: "https://www.evgeniiperminov.dev",
          description:
            "Personal website of Evgenii Perminov, a full-stack developer specializing in AI/ML engineering — RAG pipelines, embeddings and LLM tooling — on top of TypeScript and Node.js.",
          potentialAction: {
            "@type": "SearchAction",
            target:
              "https://www.evgeniiperminov.dev/search?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        })}
      </Script>

      <section className="paint flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
        <Pane
          title="me.jpg"
          className="w-full max-w-[240px] shrink-0 p-2 sm:w-52 sm:max-w-none md:w-60 lg:w-64"
        >
          <Image
            src="/files/design/me.jpg"
            alt="Evgenii Perminov"
            width={400}
            height={400}
            className="h-auto w-full"
            priority
          />
        </Pane>

        <div className="min-w-0 flex-1 pt-1">
          <h1 className="font-mono text-3xl font-bold leading-tight tracking-tight text-fg md:text-[2.75rem]">
            Evgenii Perminov
          </h1>
          <div className="my-5 h-px w-full bg-rule" />

          {/* Label column only splits off once there is room for the value
              beside it; below that each row is label-over-value, so nothing
              gets squeezed into a one-word-per-line column. */}
          <dl className="flex flex-col gap-3 font-mono text-[13px] leading-relaxed md:gap-2 md:text-sm">
            {facts.map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col gap-x-4 md:flex-row md:items-baseline"
              >
                <dt className="text-muted md:w-24 md:shrink-0">{key}</dt>
                <dd className="min-w-0 text-fg">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Site map, drawn as the diagram the navigation already is. */}
      <section className="mt-16 md:mt-18">
        <h2 className="sr-only">Sections of this site</h2>

        <div className="mx-auto w-fit">
          <Pane title="Site map" className="px-5 py-3">
            <p className="font-mono text-[13px] text-fg">
              evgeniiperminov<span className="text-muted">.dev</span>
            </p>
          </Pane>
        </div>

        {/* Branch: stem, crossbar, three drops. Built on the same grid as the
            panes below so the arrows stay centred on their columns at any
            width, and out of hairlines and glyphs so nothing skews. */}
        <div aria-hidden="true" className="hidden md:block">
          <div className="mx-auto h-6 w-px bg-rule" />
          <div className="grid grid-cols-3 gap-5">
            {["left", "center", "right"].map((position) => (
              <div key={position} className="relative h-8">
                {/* Half-crossbars overhang into the 20px gap to meet mid-air. */}
                <span
                  className={classNames(
                    "absolute top-0 h-px bg-rule",
                    position === "left" && "left-1/2 -right-2.5",
                    position === "center" && "-left-2.5 -right-2.5",
                    position === "right" && "-left-2.5 right-1/2",
                  )}
                />
                <span className="absolute left-1/2 top-0 h-full w-px bg-rule" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[11px] leading-none text-rule">
                  ▼
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto h-8 w-px bg-rule md:hidden"
        />

        <div className="grid gap-6 md:grid-cols-3 md:gap-5">
          {destinations.map((destination) => (
            <Link
              key={destination.href}
              href={destination.href}
              className="group block"
            >
              <Pane
                title={destination.title}
                className="h-full px-5 pb-5 pt-6 transition-colors duration-200 group-hover:border-teal group-focus-visible:border-amber"
              >
                <p className="text-[15px] leading-relaxed text-muted transition-colors duration-200 group-hover:text-fg">
                  {destination.body}
                </p>
                <p className="mt-4 font-mono text-[12px] text-teal">
                  open{" "}
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </Pane>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
