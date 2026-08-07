// CV v3 — Applied AI / Retrieval Engineer (EU remote + UK/US contract).
//
// This file is written for two readers at once: a recruiter skimming the PDF,
// and the ATS that parses it before the recruiter ever sees it. That second
// reader is why the strings here are plain prose with commas rather than
// decorated fragments — whatever survives PDF text extraction is the CV.
//
// Positioning: one identity, not five. An experienced backend engineer who
// now specialises in production retrieval and LLM systems. Nothing here
// claims model training, fine-tuning or classical ML, because there is no
// professional experience behind such a claim.
//
// Every fact below is traceable to ../cv/experience/experience.data.ts or to
// the public Embeddorium repository. No invented metrics, users, revenue or
// team sizes — where a number would help but is not known, the sentence is
// written without one instead of estimated.

export type CvContact = {
  label: string;
  href: string;
};

/**
 * A named product shipped inside one role. A company that ships more than one
 * thing gets one of these per product, so the bullets hang off the product
 * rather than off the employer.
 *
 * Both of this CV's headline products are these: they are what the one company
 * did, and a separate "Selected Project" section above the employer that built
 * it only made the reader match the two up by hand.
 */
export type CvRoleProject = {
  name: string;
  /** What kind of thing it is, in two or three words. */
  note: string;
  link?: string;
  /** Printed after the name when the product is worth linking by URL. */
  linkLabel?: string;
  bullets: string[];
  /** Bullets printed for this product, overriding `layout.roleBulletLimit`. */
  bulletLimit?: number;
  /** One keyword line under the bullets. Only the products that earn it. */
  stack?: string;
};

export type CvExperience = {
  role: string;
  company: string;
  link?: string;
  location: string;
  period: string;
  /** Company-level work. Empty when every bullet belongs to a product below. */
  bullets: string[];
  /** Set when the role shipped more than one named product. */
  projects?: CvRoleProject[];
};

export type CvSkillGroup = {
  group: string;
  items: string;
};

export const cvData = {
  /**
   * What this CV prints, and where the paper edge falls. Nothing is ever
   * deleted from the data below — every role, bullet and technology stays;
   * this block only decides how much of it this particular CV shows, so the
   * document lands on exactly two sheets.
   *
   *  sheetBreakAfter      — experience entries kept on sheet one.
   *  showSideProject      — the one-line open-source project on sheet two.
   *  roleBulletLimit      — bullets printed per role, and per product inside a
   *                         role that ships more than one (0 = all). A product
   *                         can override it with its own `bulletLimit`.
   *
   * Measured with these values: sheet one 94%, sheet two 86% of the usable
   * box. Sheet one is Clairbytes alone — at the current type size the header,
   * summary, skills and two products fill it, and Katana starts sheet two.
   * Sheet two used to run thin; the older roles now carry the bullets that
   * were already in ../cv/experience/experience.data.ts, which is where any
   * further filling comes from — never from inventing facts.
   */
  layout: {
    sheetBreakAfter: 1,
    showSideProject: true,
    roleBulletLimit: 6,
  },

  name: "Evgenii Perminov",
  title: "Applied AI / Retrieval Engineer",
  tagline: "RAG systems · Hybrid retrieval · Evaluation · Distributed backends",

  contacts: [
    {
      label: "perminov.eugene@gmail.com",
      href: "mailto:perminov.eugene@gmail.com",
    },
    { label: "+372 5368 5244", href: "tel:+37253685244" },
    {
      label: "Tallinn, Estonia",
      href: "https://www.google.com/maps/place/Tallinn",
    },
    {
      label: "github.com/PerminovEugene",
      href: "https://github.com/PerminovEugene",
    },
    {
      label: "linkedin.com/in/Eugene-Perminov",
      href: "https://linkedin.com/in/Eugene-Perminov",
    },
    {
      label: "evgeniiperminov.dev",
      href: "https://www.evgeniiperminov.dev",
    },
  ] as CvContact[],

  summary:
    "Software engineer with 11 years in production systems, now specialising in retrieval and LLM applications. Eight of those years were spent on Node.js and TypeScript distributed backends, including a roughly 100-service Kafka platform on PostgreSQL. I build ingestion and chunking pipelines, embeddings, hybrid dense and BM25 search, reranking, and the evaluation harnesses that measure them, and I own the Kubernetes, GitOps and observability the services run on.",

  skills: [
    {
      group: "AI & Retrieval",
      items:
        "RAG pipeline design, chunking strategies, embeddings, dense retrieval, BM25, hybrid search, RRF, DBSF, weighted fusion, reranking, Recall@K, MRR, nDCG, Qdrant, Ollama, OpenAI API, LangChain, LangGraph, MCP",
    },
    {
      group: "Backend",
      items:
        "Node.js, TypeScript, Python, NestJS, Express, FastAPI, REST, GraphQL, gRPC, WebSockets, microservices, event-driven architecture",
    },
    {
      group: "Data & Messaging",
      items:
        "PostgreSQL, Redis, MongoDB, Kafka, Debezium, RabbitMQ, Dramatiq, SQLAlchemy, TypeORM",
    },
    {
      group: "Infrastructure",
      items:
        "Kubernetes, Docker, Docker Compose, Argo CD, GitOps, GitHub Actions, AWS, Prometheus, Grafana, Loki, Tempo",
    },
    {
      group: "Frontend",
      items:
        "React, Next.js, Vite, Redux, Zustand, Tailwind, Material UI, Svelte",
    },
  ] as CvSkillGroup[],

  /**
   * The Rust CLI. It belongs to nobody's payroll, so it prints as its own
   * one-line section on sheet two rather than under a company.
   */
  sideProject: {
    name: "messy-folder-reorganizer-ai",
    link: "https://github.com/PerminovEugene/messy-folder-reorganizer-ai",
    line: "Local-first Rust CLI that sorts folders by embedding file names and content signals with a local LLM and matching them against a target taxonomy. Rust, Ollama, embeddings. 2024–2025.",
  },

  experience: [
    {
      role: "Founder & Principal Software Engineer",
      company: "Clairbytes OÜ",
      // Deliberately unlinked: the company has no site of its own, and pointing
      // the employer at Offer Inspector made the product's URL do duty as the
      // company's. The products carry their own links in `projects` below.
      location: "Tallinn, Estonia",
      period: "Feb 2025 – Present",
      bullets: [
        "Founded and operate an Estonian software company, shipping both products below as the sole engineer.",
      ],
      // Two products under one company, each with its own block. This is where
      // both of them live now: an applied-AI reader wants Embeddorium in full,
      // and it reads better as one of the two things this company shipped than
      // as a section floating above the employer that built it.
      projects: [
        {
          name: "Offer Inspector",
          note: "SaaS, in production",
          link: "https://offer-inspector.com/",
          // Five in the data, four on the sheet. Billing is last because it is
          // the one an applied-AI reader needs least, and this is the bullet
          // sheet one can least afford: capped here rather than through
          // `roleBulletLimit`, which the older roles now use in full.
          bulletLimit: 4,
          bullets: [
            "Built and launched Offer Inspector, a full-stack salary comparison SaaS using Next.js, React, NestJS, PostgreSQL and Go workers, covering authentication, billing, tax logic, localization and production infrastructure.",
            "Designed an AST-based tax engine for salary calculations across Estonia and Poland, supporting multiple legal forms, net-to-gross calculations, employer costs, paid leave and effective salary comparisons.",
            "Set up GitOps-based deployment on a self-hosted k3s cluster with Argo CD, blue-green releases, automated database migrations and encrypted secrets.",
            "Added application and infrastructure observability using OpenTelemetry, Prometheus, Grafana, Loki and Tempo, including database metrics, tracing, dashboards and Slack alerts.",
            "Integrated Creem subscriptions with server-side entitlements, usage quotas, idempotent webhook processing, feature flags and daily exchange-rate synchronization.",
          ],
        },
        {
          name: "Embeddorium",
          note: "open-source retrieval-engineering workbench",
          link: "https://github.com/PerminovEugene/Embeddorium",
          linkLabel: "github.com/PerminovEugene/Embeddorium",
          // The headline of this CV, so it prints in full and overrides
          // `roleBulletLimit`. Ordered so that turning this down drops the
          // least load-bearing bullets first: plugins, then the MCP server.
          bulletLimit: 6,
          stack:
            "Python, FastAPI, Dramatiq, RabbitMQ, PostgreSQL, Qdrant, Ollama, OpenAI API, LangChain, LangGraph, MCP, React, Vite, Docker Compose",
          bullets: [
            "Built a distributed ingestion pipeline with Dramatiq, RabbitMQ, PostgreSQL outbox events, idempotent jobs and bounded retries.",
            "Separated canonical datasets from indexing pipelines, allowing the same corpus to be tested with different chunkers and embedding models while keeping experiment configurations reproducible.",
            "Implemented dense, BM25 and hybrid retrieval with RRF, DBSF, weighted score fusion and optional cross-encoder reranking.",
            "Built a chunker-independent evaluation system using document character spans, with Recall@K, MRR, nDCG, Hit Rate and Passage Coverage metrics.",
            "Added auto-discovered plugins for parsers, chunkers, fetchers, filters and model providers.",
            "Built an MCP server exposing dataset ingestion, indexing, search and evaluation workflows to AI agents.",
          ],
        },
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Katana Cloud Inventory",
      link: "https://katanamrp.com/",
      location: "Tallinn, Estonia",
      period: "Aug 2021 – Sep 2024",
      bullets: [
        "Built and scaled Node.js and TypeScript services inside a roughly 100-service, Kafka-driven event platform on PostgreSQL, serving manufacturing customers worldwide.",
        "Re-architected manufacturing-planning calculations to improve execution time and reduce calculation errors.",
        "Delivered cross-team features end to end: public API gateway, webhooks, sales orders and the inventory planner.",
        "Tuned database schemas and queries to improve performance across key services.",
        "Improved CI/CD pipelines with faster test runs and more reliable deployments.",
        "Led technical investigations, estimation and epic planning across teams.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Huawei R&D Lab",
      link: "https://career.huawei.ru/rri/en/",
      location: "Saint Petersburg, Russia",
      period: "Aug 2020 – Jun 2021",
      bullets: [
        "Built a VS Code-based IDE for C/C++ developers using the VS Code API, Node.js, TypeScript and Svelte.",
        "Implemented a gRPC remote-debugging server and the packaging and delivery pipeline for the extension.",
      ],
    },
    {
      role: "Full-stack Developer",
      company: "Diversido",
      link: "https://www.diversido.io/",
      location: "Remote",
      period: "May 2018 – Aug 2020",
      bullets: [
        "Built Node.js, Express and NestJS backends on PostgreSQL with React, Redux and TypeScript frontends for client products.",
        "Delivered GraphQL APIs, real-time features over WebSockets, and containerized deployments with Docker on AWS.",
        "Worked with clients and product teams to refine requirements and keep several projects delivering reliably in parallel.",
      ],
    },
    {
      role: "Full-stack Developer",
      company: "Ecombix",
      link: "https://sellbery.com/",
      location: "Saint Petersburg, Russia",
      period: "Jul 2017 – Apr 2018",
      bullets: [
        "Built a TypeScript and RabbitMQ integration layer syncing the platform with Shopify, Magento and WooCommerce.",
        "Worked across the Angular 2 frontend and the Node.js and MongoDB services behind the integration layer.",
      ],
    },
    {
      role: "Software Engineer",
      company: "7Bits, Avelix, BurningButtons",
      location: "Omsk, Russia",
      period: "Sep 2014 – Mar 2017",
      bullets: [
        "Built a Facebook chatbot on Node.js, Express and PostgreSQL, with Stripe integrated for payment processing.",
        "Contributed front-end features to banking and healthcare (FHIR) products using React and Redux.",
      ],
    },
  ] as CvExperience[],

  education: {
    place: "Dostoevsky Omsk State University",
    link: "http://www.univer.omsk.su/departs/math/index.htm",
    degree: "BSc, Applied Mathematics & Information Technologies",
    period: "2011–2015",
  },

  languages: ["English — Advanced", "Russian — Native", "Estonian — Beginner"],
};
