// Role-targeted content for CV v2 — Senior Node.js & AI Engineer.
// Single-column timeline layout: every role carries its own tech stack inline.
// Wording is impact-first (action verb -> what -> outcome), truthful to the
// source data in ../cv/experience/experience.data.ts.

export type CvContact = {
  label: string;
  href: string;
  icon: "email" | "phone" | "location" | "github" | "linkedin" | "website";
};

export type CvExperience = {
  role: string;
  company: string;
  link?: string;
  location: string;
  period: string;
  bullets: string[];
  skills: string[]; // shown as chips right next to the role
};

export type CvProject = {
  name: string;
  link: string;
  stack: string;
  description: string;
};

export const cvData = {
  name: "Evgenii Perminov",
  title: "Senior Node.js & AI Engineer",
  tagline: "Backend & distributed systems · RAG / LLM pipelines · Cloud-native",

  contacts: [
    {
      label: "perminov.eugene@gmail.com",
      href: "mailto:perminov.eugene@gmail.com",
      icon: "email",
    },
    { label: "+372 5368 5244", href: "tel:+37253685244", icon: "phone" },
    {
      label: "Tallinn, Estonia · Remote",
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

  summary:
    "Senior engineer, 10 years building scalable Node.js / TypeScript backends and event-driven distributed systems — now shipping production AI: RAG pipelines, LLM integrations, MCP tooling and vector search. I own features end-to-end, from PostgreSQL data modeling and Kafka messaging to Kubernetes / GitOps delivery and observability.",

  // Compact ATS-friendly headline of the strongest signals.
  focus: [
    "Node.js",
    "TypeScript",
    "RAG",
    "LLM integration",
    "MCP",
    "Qdrant",
    "Microservices",
    "Kafka",
    "PostgreSQL",
    "Kubernetes",
    "Python",
  ],

  experience: [
    {
      role: "Staff Engineer",
      company: "Clairbytes OÜ",
      link: "https://offer-inspector.com/",
      location: "Remote",
      period: "May 2025 — Present",
      bullets: [
        "Designed and shipped a document-ingestion RAG pipeline (Python, RabbitMQ/Dramatiq, PostgreSQL, Qdrant) that chunks, embeds and indexes documents for semantic search behind an AI offer-inspection product.",
        "Integrated local LLMs via Ollama and exposed product capabilities to AI agents through a custom MCP server.",
        "Built an AST-driven tax-calculation engine and a scalable PostgreSQL data model; profiled and rewrote hot queries.",
        "Delivered the platform on Kubernetes with GitOps / Argo CD for zero-downtime releases, plus end-to-end observability (Prometheus, Loki, Tempo, Grafana).",
      ],
      skills: [
        "Node.js",
        "TypeScript",
        "Python",
        "RAG",
        "Qdrant",
        "Ollama",
        "MCP",
        "PostgreSQL",
        "RabbitMQ",
        "Kubernetes",
        "Argo CD",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Katana Cloud Inventory",
      link: "https://katanamrp.com/",
      location: "Tallinn, Estonia · Remote",
      period: "Aug 2021 — Sep 2024",
      bullets: [
        "Built and scaled Node.js / TypeScript services in a ~100-service, Kafka-driven platform backed by PostgreSQL.",
        "Shipped cross-team features end-to-end: public API gateway, webhooks, sales orders and inventory planner.",
        "Re-architected manufacturing-planning logic, cutting calculation time and error rates substantially.",
        "Tuned schemas, queries and CI/CD, and led investigations, estimations and epic planning across teams.",
      ],
      skills: [
        "Node.js",
        "TypeScript",
        "Kafka",
        "PostgreSQL",
        "Microservices",
        "Redis",
        "AWS",
        "Datadog",
        "REST",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Huawei R&D Lab",
      link: "https://career.huawei.ru/rri/en/",
      location: "Saint-Petersburg, Russia · Remote",
      period: "Aug 2020 — Jun 2021",
      bullets: [
        "Built a VS Code IDE for C/C++ developers (VS Code API, Node.js, TypeScript, Svelte) with a gRPC remote-debugging server and packaging CI/CD.",
      ],
      skills: ["Node.js", "TypeScript", "Svelte", "gRPC", "VS Code API"],
    },
    {
      role: "Full-stack Developer",
      company: "Diversido",
      link: "https://www.diversido.io/",
      location: "Remote",
      period: "May 2018 — Aug 2020",
      bullets: [
        "Built Node.js / Nest.js + PostgreSQL backends and React / Redux frontends for client products, including real-time features over WebSockets and Docker / AWS deployments.",
      ],
      skills: [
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
      skills: ["TypeScript", "Node.js", "RabbitMQ", "MongoDB", "Microservices"],
    },
    {
      role: "Junior Software Engineer",
      company: "7Bits, Avelix & BurningButtons",
      location: "Omsk, Russia",
      period: "Sep 2014 — Mar 2017",
      bullets: [
        "Shipped Node.js and React features for banking, medical and chatbot products (incl. a Facebook chatbot with Stripe) under senior mentorship.",
      ],
      skills: ["Node.js", "React", "Express", "PostgreSQL", "MongoDB"],
    },
  ] as CvExperience[],

  projects: [
    {
      name: "messy-folder-reorganizer-ai",
      link: "https://github.com/PerminovEugene/messy-folder-reorganizer-ai",
      stack: "Rust · Ollama · Embeddings",
      description:
        "AI CLI that tidies messy folders using local LLM embeddings and semantic matching.",
    },
    {
      name: "Real One Chess King",
      link: "https://github.com/Real-One-Chess-King/monorepo",
      stack: "Nest.js · WebSockets · MongoDB",
      description: "Real-time chess platform with custom rules and game modes.",
    },
    {
      name: "NFT Open Marketplace",
      link: "https://github.com/PerminovEugene/nft-open-marketplace",
      stack: "Node.js · Go · Solidity",
      description: "Ethereum NFT marketplace with a custom node-indexing backend.",
    },
  ] as CvProject[],

  education: {
    place: "Dostoevsky Omsk State University",
    link: "http://www.univer.omsk.su/departs/math/index.htm",
    line: "BSc, Applied Mathematics & IT · 2011–2015",
  },

  languages: "English (Advanced) · Russian (Native) · Estonian (Beginner)",
};
