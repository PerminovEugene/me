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

export type CvProject = {
  name: string;
  tagline: string;
  link: string;
  linkLabel: string;
  year: string;
  bullets: string[];
  stack: string;
};

export type CvExperience = {
  role: string;
  company: string;
  link?: string;
  location: string;
  period: string;
  bullets: string[];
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
   *  showSecondaryProject — the one-line second project. First thing to drop
   *                         if sheet one runs long.
   *  projectBulletLimit   — bullets printed per project (0 = all).
   *  roleBulletLimit      — bullets printed per role (0 = all).
   */
  layout: {
    sheetBreakAfter: 1,
    showSecondaryProject: true,
    projectBulletLimit: 4,
    roleBulletLimit: 4,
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

  // NOTE: confirm the work-rights wording matches your actual status before
  // sending this out. It claims availability, not a permit for any market.
  availability:
    "Remote-first (CET) · Open to relocation within the EU · Available for UK/US contract work through an Estonian entity",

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
        "Node.js, TypeScript, Python, Nest.js, Express, FastAPI, REST, GraphQL, gRPC, WebSockets, microservices, event-driven architecture",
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

  project: {
    name: "Embeddorium",
    tagline: "Open-source retrieval-engineering workbench",
    link: "https://github.com/PerminovEugene/Embeddorium",
    linkLabel: "github.com/PerminovEugene/Embeddorium",
    year: "2026",
    bullets: [
      "Built an inspectable ingestion pipeline that preserves every intermediate artifact of a run — parsed source, filtered document, chunk and embedding — across six chunking strategies (fixed, recursive, sentence, sliding-window, markdown, section-aware), so retrieval quality can be debugged rather than guessed at.",
      "Implemented hybrid retrieval over Qdrant: dense vector search combined with BM25 keyword search through RRF, DBSF, weighted and union fusion, followed by reranking.",
      "Built an evaluation harness that scores retrieval configurations against query sets with labelled relevant passages, reporting Recall@K, MRR and nDCG per case or aggregated across a dataset.",
      "Designed a plugin architecture for parsers, filters, chunkers, embedding providers and rerankers, with asynchronous ingestion on Dramatiq and RabbitMQ, a transactional outbox for reliable event delivery, and an MCP server exposing datasets, pipelines, providers and search to AI agents.",
    ],
    stack:
      "Python, FastAPI, Dramatiq, RabbitMQ, PostgreSQL, Qdrant, Ollama, OpenAI API, LangChain, LangGraph, MCP, React, Vite, Docker Compose",
  } as CvProject,

  /** One line, and the first thing to drop if sheet one ever runs long. */
  secondaryProject: {
    name: "messy-folder-reorganizer-ai",
    link: "https://github.com/PerminovEugene/messy-folder-reorganizer-ai",
    line: "Local-first Rust CLI that sorts folders by embedding file names and content signals with a local LLM and matching them against a target taxonomy. Rust, Ollama, embeddings. 2024–2025.",
  },

  experience: [
    {
      role: "Founder & Principal Engineer",
      company: "Clairbytes OÜ",
      link: "https://offer-inspector.com/",
      location: "Tallinn, Estonia",
      period: "May 2025 – Present",
      bullets: [
        "Founded and operate an Estonian software company, taking Offer Inspector from architecture to production as the sole engineer.",
        "Designed the AST-driven tax-calculation engine and the PostgreSQL data model; profiled and rewrote hot queries.",
        "Built the Nest.js API and the Next.js / React frontend, including the state architecture behind the document and offer flows.",
        "Deployed on Kubernetes with Argo CD and GitOps for zero-downtime releases, with Prometheus, Loki, Tempo and Grafana for observability.",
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
        "Owned schema and query tuning and CI/CD reliability; led technical investigations, estimation and epic planning across teams.",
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
        "Built Node.js and Nest.js backends on PostgreSQL with React and Redux frontends for client products, including GraphQL APIs, real-time features over WebSockets and Docker deployments on AWS.",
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
      ],
    },
    {
      role: "Software Engineer",
      company: "7Bits, Avelix, BurningButtons",
      location: "Omsk, Russia",
      period: "Sep 2014 – Mar 2017",
      bullets: [
        "Shipped Node.js and React features for banking, healthcare (FHIR) and chatbot products, including a Facebook chatbot with Stripe payments.",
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
