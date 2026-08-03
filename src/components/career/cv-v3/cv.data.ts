// CV v3 — targeted at AI / RAG Engineer roles (EU remote + UK/US contract).
//
// Positioning differences vs v2:
//  - Leads with AI/retrieval work, not "full-stack".
//  - Clairbytes OÜ is stated as the author's own company (Founder & Principal
//    Engineer) instead of an ambiguous "Staff Engineer" title.
//  - Adds a "Selected Work" section above Experience so the strongest signal
//    (Embeddorium) lands in the top third of page one.
//
// Every claim below is traceable to ../cv/experience/experience.data.ts or to
// the public Embeddorium repository. Placeholders that need a real number from
// the author are marked with the NEEDS_NUMBER comment.

export type CvContact = {
  label: string;
  href: string;
  icon: "email" | "phone" | "location" | "github" | "linkedin" | "website";
};

export type CvProject = {
  name: string;
  tagline: string;
  link: string;
  linkLabel: string;
  meta: string;
  bullets: string[];
  stack: string[];
};

export type CvExperience = {
  role: string;
  company: string;
  note?: string;
  link?: string;
  location: string;
  period: string;
  bullets: string[];
  stack: string[];
};

export type CvSkillGroup = {
  group: string;
  items: string;
};

export const cvData = {
  /**
   * What this CV shows, and where the paper edge falls. Nothing below is ever
   * deleted — every project, role, bullet and technology stays in the data;
   * this block only decides how much of it this particular CV prints, so the
   * document lands on exactly two sheets.
   *
   *  sheetBreakAfter    — experience entries kept on sheet one.
   *  showEntryStacks    — per-entry technology lines. Off by default here:
   *                       the consolidated "Technical Skills" section already
   *                       carries the full list.
   *  showFocusChips     — the chip row under the summary.
   *  projectBulletLimit — bullets printed per project (0 = all).
   *  roleBulletLimit    — bullets printed per role (0 = all).
   */
  layout: {
    sheetBreakAfter: 1,
    showEntryStacks: true,
    showFocusChips: true,
    projectBulletLimit: 0,
    roleBulletLimit: 0,
  },

  name: "Evgenii Perminov",
  title: "Staff AI / Backend Engineer",
  tagline:
    "RAG & retrieval systems · LLM integration · Distributed backends at scale",

  contacts: [
    {
      label: "perminov.eugene@gmail.com",
      href: "mailto:perminov.eugene@gmail.com",
      icon: "email",
    },
    { label: "+372 5368 5244", href: "tel:+37253685244", icon: "phone" },
    {
      label: "Tallinn, Estonia",
      href: "https://www.google.com/maps/place/Tallinn",
      icon: "location",
    },
    {
      label: "github.com/PerminovEugene",
      href: "https://github.com/PerminovEugene",
      icon: "github",
    },
    {
      label: "linkedin.com/in/Eugene-Perminov",
      href: "https://linkedin.com/in/Eugene-Perminov",
      icon: "linkedin",
    },
    {
      label: "evgeniiperminov.dev",
      href: "https://www.evgeniiperminov.dev",
      icon: "website",
    },
  ] as CvContact[],

  // NOTE: confirm the work-rights wording matches your actual status before
  // sending this out — "based in" is the safe default used here.
  availability:
    "Based in Tallinn, Estonia · Remote-first (CET) · Open to relocation within the EU · Available for UK/US contract through an Estonian entity",

  summary:
    "Engineer with 11 years in production backends, now building retrieval and LLM systems full time. I work on the parts of an AI product that actually decide answer quality — ingestion pipelines, chunking and embedding strategy, hybrid search, reranking, and the evaluation harness that proves one configuration beats another. That sits on eight years of Node.js / TypeScript microservices, including a ~100-service Kafka platform, plus hands-on Kubernetes, GitOps and observability ownership.",

  focus: [
    "RAG pipelines",
    "Hybrid search",
    "Embeddings",
    "Reranking",
    "Retrieval evaluation",
    "Qdrant",
    "MCP",
    "Python",
    "Node.js",
    "TypeScript",
    "Kafka",
    "PostgreSQL",
    "Kubernetes",
  ],

  projects: [
    {
      name: "Embeddorium",
      tagline: "Open-source, local-first retrieval-engineering workbench",
      link: "https://github.com/PerminovEugene/Embeddorium",
      linkLabel: "github.com/PerminovEugene/Embeddorium",
      meta: "2026 · Open source (Apache-2.0)",
      bullets: [
        "Built a platform for designing, inspecting and comparing RAG pipelines: every intermediate artifact of an ingestion run — parsed source, filtered document, chunk, embedding — is preserved and inspectable, so retrieval quality can be debugged instead of guessed at.",
        "Implemented hybrid retrieval over Qdrant — dense vector search plus BM25 keyword search, combined through RRF, DBSF, weighted and union fusion, then reranked.",
        "Shipped an evaluation harness: build query sets from real questions, mark expected relevant passages, and score configurations on Recall@K, MRR and nDCG, per-case or aggregated across a dataset.",
        "Designed a plugin architecture (parsers, filters, chunkers, embedding providers, rerankers) with six chunking strategies — fixed, recursive, sentence, sliding-window, markdown and section-aware.",
        "Ran ingestion as Dramatiq actors on RabbitMQ with a transactional outbox for reliable event delivery, PostgreSQL for state and Docker Compose for one-command local setup.",
        "Exposed the workbench to AI agents through an MCP server (datasets, pipelines, providers, queries, search) and added embedding-space projection — PCA, t-SNE, UMAP, Isomap, MDS — to make vector neighbourhoods visually inspectable.",
      ],
      stack: [
        "Python 3.11",
        "FastAPI",
        "Dramatiq",
        "RabbitMQ",
        "PostgreSQL",
        "Qdrant",
        "Ollama",
        "OpenAI API",
        "LangChain",
        "LangGraph",
        "FastMCP",
        "React 19",
        "Vite",
        "Tailwind",
        "Docker Compose",
      ],
    },
    {
      name: "messy-folder-reorganizer-ai",
      tagline:
        "Rust CLI that sorts messy folders using local LLM + embedding-based file classification",
      link: "https://github.com/PerminovEugene/messy-folder-reorganizer-ai",
      linkLabel: "github.com/PerminovEugene/messy-folder-reorganizer-ai",
      meta: "2024–2025 · Rust · Ollama",
      bullets: [
        "Shipped a local-first CLI that embeds file names and content signals and matches them against a target folder taxonomy — no data leaves the machine.",
      ],
      stack: ["Rust", "Ollama", "Embeddings", "REST"],
    },
  ] as CvProject[],

  experience: [
    {
      role: "Founder & Principal Engineer",
      company: "Clairbytes OÜ",
      note: "own company · offer-inspector.com",
      link: "https://offer-inspector.com/",
      location: "Tallinn, Estonia · Remote",
      period: "May 2025 — Present",
      bullets: [
        "Founded an Estonian company and took an AI offer-inspection product from zero to production — architecture, backend, AI pipeline, frontend and infrastructure.",
        "Designed an AST-driven tax-calculation engine and the PostgreSQL data model; profiled and rewrote hot queries.",
        "Built the Nest.js API and the Next.js / React client, including the Zustand state architecture behind the product's document and offer flows.",
        "Delivered on Kubernetes with Argo CD / GitOps for zero-downtime releases, plus end-to-end observability (Prometheus, Loki, Tempo, Grafana).",
        "Run day-to-day development agent-assisted with Claude Code — scoped tasks, project conventions in CLAUDE.md and custom MCP servers — keeping a solo team's delivery pace close to a small squad's.",
      ],
      stack: [
        "Python",
        "RAG",
        "Qdrant",
        "Ollama",
        "MCP",
        "Claude Code",
        "RabbitMQ",
        "Node.js",
        "TypeScript",
        "Nest.js",
        "Next.js",
        "React",
        "Zustand",
        "PostgreSQL",
        "Kubernetes",
        "Argo CD",
        "Grafana",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Katana Cloud Inventory",
      link: "https://katanamrp.com/",
      location: "Tallinn, Estonia · Remote",
      period: "Aug 2021 — Sep 2024",
      bullets: [
        "Built and scaled Node.js / TypeScript services inside a ~100-service, Kafka-driven event platform on PostgreSQL, serving manufacturing customers worldwide.",
        // NEEDS_NUMBER: replace "cutting calculation time and error rates" with
        // the real figures if you can recall them (e.g. "from 40s to 4s").
        "Re-architected manufacturing-planning calculations, cutting calculation time and error rates substantially.",
        "Delivered cross-team features end to end: public API gateway, webhooks, sales orders and the inventory planner.",
        "Owned schema and query tuning and CI/CD reliability; led technical investigations, estimations and epic planning across teams.",
      ],
      stack: [
        "Node.js",
        "TypeScript",
        "Kafka",
        "Debezium",
        "PostgreSQL",
        "Redis",
        "Microservices",
        "REST",
        "React",
        "Redux",
        "Jest",
        "Cypress",
        "Docker",
        "Kubernetes",
        "AWS",
        "Datadog",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Huawei R&D Lab",
      link: "https://career.huawei.ru/rri/en/",
      location: "Saint-Petersburg, Russia · Remote",
      period: "Aug 2020 — Jun 2021",
      bullets: [
        "Built a VS Code-based IDE for C/C++ developers (VS Code API, Node.js, TypeScript, Svelte), including a gRPC remote-debugging server and the packaging/delivery CI/CD for the extension.",
      ],
      stack: [
        "Node.js",
        "TypeScript",
        "Svelte",
        "VS Code API",
        "gRPC",
        "Webpack",
        "Mocha",
      ],
    },
    {
      role: "Full-stack Developer",
      company: "Diversido",
      link: "https://www.diversido.io/",
      location: "Remote",
      period: "May 2018 — Aug 2020",
      bullets: [
        "Built Node.js / Nest.js + PostgreSQL backends and React / Redux frontends for client products, including real-time features over WebSockets, GraphQL APIs and Docker / AWS deployments.",
      ],
      stack: [
        "Node.js",
        "Nest.js",
        "PostgreSQL",
        "React",
        "Redux",
        "GraphQL",
        "WebSockets",
        "Docker",
        "AWS",
      ],
    },
    {
      role: "Full-stack Developer",
      company: "Ecombix",
      link: "https://sellbery.com/",
      location: "Saint-Petersburg, Russia",
      period: "Jul 2017 — Apr 2018",
      bullets: [
        "Built a TypeScript, RabbitMQ-based integration layer syncing the platform with Shopify, Magento and WooCommerce.",
      ],
      stack: [
        "TypeScript",
        "Node.js",
        "RabbitMQ",
        "MongoDB",
        "Angular 2",
        "Microservices",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "7Bits, Avelix & BurningButtons",
      location: "Omsk, Russia",
      period: "Sep 2014 — Mar 2017",
      bullets: [
        "Shipped Node.js and React features for banking, medical (FHIR) and chatbot products, including a Facebook chatbot with Stripe payments.",
      ],
      stack: ["Node.js", "Express", "React", "Redux", "PostgreSQL", "MongoDB"],
    },
  ] as CvExperience[],

  skills: [
    {
      group: "AI & Retrieval",
      items:
        "RAG pipeline design · Chunking strategies · Embeddings · Hybrid search (dense + BM25) · Fusion (RRF, DBSF, weighted) · Reranking · Retrieval evaluation (Recall@K, MRR, nDCG) · Qdrant · Ollama · OpenAI API · LangChain · LangGraph · MCP servers · Claude Code / agent-assisted development · Local-first",
    },
    {
      group: "Backend",
      items:
        "Node.js · TypeScript · Python · Nest.js · Express · FastAPI · REST · GraphQL · gRPC · WebSockets · Microservices · Event-driven architecture · Transactional outbox · Domain modelling",
    },
    {
      group: "Data & Messaging",
      items:
        "PostgreSQL (modelling, indexing, query tuning) · Qdrant · Redis · MongoDB · Kafka · Debezium/CDC · RabbitMQ · Dramatiq · SQLAlchemy · TypeORM",
    },
    {
      group: "Infrastructure",
      items:
        "Kubernetes · Docker / Compose · Argo CD & GitOps · GitHub Actions · AWS · Caddy · Prometheus · Grafana · Loki · Tempo",
    },
    {
      group: "Frontend",
      items:
        "React 19 · Next.js · Vite · Redux / Redux Saga · Zustand · Tailwind · Material UI · Svelte",
    },
    {
      group: "Ways of working",
      items:
        "SOLID & design patterns · Technical investigation & estimation · Cross-team epic planning",
    },
  ] as CvSkillGroup[],

  education: {
    place: "Dostoevsky Omsk State University",
    link: "http://www.univer.omsk.su/departs/math/index.htm",
    line: "BSc, Applied Mathematics & Information Technologies · 2011–2015",
  },

  languages: "English (Advanced) · Russian (Native) · Estonian (Beginner)",
};
