// CV v2 — Principal Full-Stack Engineer.
//
// Two readers, one document: a recruiter skimming the PDF, and the ATS that
// parses it first. That second reader is why every string here is plain prose
// with ASCII punctuation — what survives PDF text extraction *is* the CV.
//
// Positioning: one identity with a specialism, not four peers. A backend-heavy
// full-stack engineer working on Node.js/TypeScript distributed systems, who
// now also ships production RAG/LLM systems.
//
// Every fact below is traceable to ../cv/experience/experience.data.ts. No
// invented metrics, customers, users, team sizes or business results — where a
// number would strengthen a bullet but is not known, the sentence is written
// without one and carries a TODO(candidate) asking for the real value. Search
// this file for "TODO(candidate)" to find every open question.
//
// Punctuation rules, because they decide what the parser sees:
//  - ASCII hyphen "-" for date ranges and parenthetical dashes, never en/em.
//  - ASCII pipe "|" as a field separator, never the middle dot.
//  - The only non-ASCII character in the document is the diaeresis in the
//    registered name "Clairbytes OÜ", which is part of the company's name and
//    stays. Everything else is ASCII.

export type CvContact = {
  label: string;
  href: string;
  icon: "email" | "phone" | "location" | "github" | "linkedin" | "website";
};

/**
 * A date range that prints as text and parses as data: each end renders inside
 * a `<time>` element. `endISO: ""` means the role is still running, and `end`
 * then carries the word shown instead ("Present").
 */
export type CvPeriod = {
  start: string;
  startISO: string;
  end: string;
  endISO: string;
};

/**
 * A named product shipped inside one role. A company that ships more than one
 * thing gets one of these per product, so the reader can tell which work
 * belongs to which - the bullets then hang off the product, not the employer.
 */
export type CvRoleProject = {
  name: string;
  /** What kind of thing it is, in two or three words. */
  note: string;
  link?: string;
  bullets: string[];
  /**
   * Bullets printed for this product, overriding `layout.roleBulletLimit`.
   * Two products under one role rarely deserve equal space on the page.
   */
  bulletLimit?: number;
};

export type CvExperience = {
  role: string;
  company: string;
  link?: string;
  location: string;
  period: CvPeriod;
  /** Company-level work. Empty when every bullet belongs to a product below. */
  bullets: string[];
  /** Set when the role shipped more than one named product. */
  projects?: CvRoleProject[];
  /** Marks the role the filled timeline node points at. */
  current?: boolean;
};

export type CvSkillGroup = {
  group: string;
  items: string;
};

export const cvData = {
  /**
   * What this CV prints and where the paper edge falls. Nothing is ever
   * deleted from the data below to make it fit — every role and every bullet
   * stays; this block only decides how much of it this document shows, so it
   * lands on exactly two sheets.
   *
   *  sheetBreakAfter - experience entries kept on sheet one. Measured: at 2,
   *                    sheet one runs about 230px past the paper edge and the
   *                    overflow is silently clipped, so Clairbytes holds sheet
   *                    one alone and everything else starts on sheet two.
   *  roleBulletLimit - bullets printed per role, and per product inside a role
   *                    that ships more than one (0 = all of them). Turn this
   *                    down before touching font sizes if a sheet runs long.
   *                    A product can override it with its own `bulletLimit`.
   *
   * Measured with these values: sheet one 97%, sheet two 97% of the usable
   * box. Both fit, and sheet one is full - the three-column contact grid gave
   * back about 70px of header, which went straight into printed bullets.
   */
  layout: {
    sheetBreakAfter: 1,
    roleBulletLimit: 5,
  },

  name: "Evgenii Perminov",
  title: "Principal Full-Stack Engineer",

  // One primary identity, one specialism. Not a list of four equals.
  tagline:
    "Backend-heavy full-stack engineering - Node.js/TypeScript distributed systems, with production RAG and LLM systems.",

  contacts: [
    {
      label: "perminov.eugene@gmail.com",
      href: "mailto:perminov.eugene@gmail.com",
      icon: "email",
    },
    { label: "+372 5368 5244", href: "tel:+37253685244", icon: "phone" },
    {
      label: "Tallinn, Estonia | Remote",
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

  // Three lines: how long, what the core strength is, what is recent, and who
  // owns the result. No adjectives that no bullet below can back up.
  summary:
    "Software engineer with 11 years of experience, strongest in Node.js/TypeScript backends and event-driven distributed systems. Recent production work covers RAG pipelines, vector search, LLM integrations and MCP tooling. I own delivery end-to-end: architecture, implementation and running the result in production.",

  /**
   * One keyword surface for the whole CV. Technologies still appear inside the
   * bullets where they carry context, but they are not repeated as per-role
   * chip rows - a parser reads the same token six times as noise, and a
   * recruiter reads it as padding.
   *
   * Canonical spellings only: NestJS, GitHub Actions, Argo CD, WebSockets,
   * CI/CD, Node.js, Next.js.
   */
  coreTech: [
    {
      group: "Languages",
      items: "TypeScript, JavaScript, Node.js, Python, SQL",
    },
    {
      group: "Backend & Data",
      items:
        "NestJS, REST APIs, event-driven microservices, Kafka, RabbitMQ, PostgreSQL, Redis",
    },
    {
      group: "AI & Retrieval",
      items:
        "RAG pipelines, vector search, Qdrant, embeddings, LLM integration, Ollama, MCP",
    },
    {
      group: "Infrastructure",
      items:
        "Docker, Kubernetes, AWS, GitOps, Argo CD, GitHub Actions, CI/CD, observability",
    },
    {
      group: "Frontend",
      items: "React, Next.js, Redux, Tailwind CSS",
    },
  ] as CvSkillGroup[],

  experience: [
    {
      // TODO(candidate): pick the truthful title for this relationship and
      // delete the rest. This CV currently prints the neutral option, which
      // claims neither employment nor ownership:
      //   - "Founder & Principal Software Engineer"
      //   - "Independent Principal Software Engineer"
      //   - "Principal Software Engineer / Consultant"
      //   - "Principal Software Engineer"   <-- printed now
      role: "Principal Software Engineer",
      company: "Clairbytes OÜ",
      // Deliberately unlinked: the company has no site of its own, and pointing
      // the employer at Offer Inspector made the product's URL do duty as the
      // company's. The products carry their own links in `projects` below.
      location: "Remote",
      period: {
        start: "Feb 2025",
        startISO: "2025-05",
        end: "Present",
        endISO: "",
      },
      current: true,
      // Every bullet here belongs to one of the two products, so none of them
      // sit at company level - see `projects` below.
      bullets: [],
      projects: [
        {
          name: "Offer Inspector",
          note: "SaaS, in production",
          link: "https://offer-inspector.com/",
          // Seven bullets, four printed (`roleBulletLimit`). The order is the
          // printing order: the RAG pipeline sits third because this CV's
          // summary claims production RAG work and this is the bullet that
          // backs it up on the page.
          bullets: [
            "Built and launched Offer Inspector, a full-stack salary comparison SaaS using Next.js, React, NestJS, PostgreSQL and Go workers, covering authentication, billing, tax logic, localization and production infrastructure.",
            "Designed an AST-based tax engine for salary calculations across Estonia and Poland, supporting multiple legal forms, net-to-gross calculations, employer costs, paid leave and effective salary comparisons.",
            // TODO(candidate): if you know the real figures, add them here -
            // documents or chunks indexed, and ingestion throughput. Pattern:
            // "...indexes documents (TODO: N documents / M chunks) at TODO: X
            // docs/min and serves semantic search in production."
            "Designed and shipped a document-ingestion RAG pipeline in Python (RabbitMQ/Dramatiq, PostgreSQL, Qdrant) that chunks, embeds and indexes documents and serves semantic search in production.",
            "Set up GitOps-based deployment on a self-hosted k3s cluster with Argo CD, blue-green releases, automated database migrations and encrypted secrets.",
            // Below the cut-off on this CV. Ollama and MCP still reach the
            // reader through Core Tech above.
            "Added application and infrastructure observability using OpenTelemetry, Prometheus, Grafana, Loki and Tempo, including database metrics, tracing, dashboards and Slack alerts.",
            // TODO(candidate): search latency, if measured - "...returning
            // results in TODO: p95 latency".
            "Integrated local LLM inference via Ollama and exposed product capabilities to AI agents through a custom MCP server, so agent workflows run on live product data without third-party inference.",
            "Integrated Creem subscriptions with server-side entitlements, usage quotas, idempotent webhook processing, feature flags and daily exchange-rate synchronization.",
          ],
        },
        {
          name: "Embeddorium",
          note: "open source",
          link: "https://github.com/PerminovEugene/Embeddorium",
          // Six bullets in the data, four on the sheet. This is a full-stack
          // CV: the production SaaS above gets the extra line, and the last
          // two here - plugins and the MCP server - drop.
          bulletLimit: 4,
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
      location: "Tallinn, Estonia | Remote",
      period: {
        start: "Aug 2021",
        startISO: "2021-08",
        end: "Sep 2024",
        endISO: "2024-09",
      },
      bullets: [
        "Built and scaled Node.js/TypeScript services in a Kafka-driven platform of ~100 microservices on PostgreSQL, owning them from schema design through production support.",
        // TODO(candidate): scale of the gateway or webhook traffic, if you know
        // it - "...public API gateway serving TODO: N requests/day".
        "Delivered cross-team features end-to-end - public API gateway, webhooks, sales orders and inventory planner - aligning API contracts and rollout with the teams consuming them.",
        // "Substantially" is gone: this is the honest non-numeric version.
        // TODO(candidate): replace with the real before/after if you have it -
        // "...cutting planning calculation from TODO: Xs to TODO: Ys" - or the
        // error-rate change. Only if the numbers are real.
        "Re-architected manufacturing-planning logic, cutting planning calculation time and removing a recurring class of calculation errors.",
        "Led technical investigations, estimation and epic planning across teams, and tuned PostgreSQL schemas, queries and CI/CD for faster tests and more reliable deployments.",
      ],
    },
    {
      role: "Senior Software Engineer",
      company: "Huawei R&D Lab",
      link: "https://career.huawei.ru/rri/en/",
      location: "Saint-Petersburg, Russia | Remote",
      period: {
        start: "Aug 2020",
        startISO: "2020-08",
        end: "Jun 2021",
        endISO: "2021-06",
      },
      bullets: [
        // TODO(candidate): confirm how the IDE shipped. The source notes call it
        // an "extension", which is what this bullet prints. If it was really a
        // packaged Visual Studio Code distribution, change to "a custom C/C++
        // IDE built on the Visual Studio Code platform".
        "Built the front end of a C/C++ IDE delivered as a Visual Studio Code extension, using the Visual Studio Code API with TypeScript, Node.js and Svelte.",
        "Implemented a gRPC remote-debugging server and the CI/CD pipeline that packaged and shipped each release of the extension.",
      ],
    },
    {
      role: "Full-Stack Developer",
      company: "Diversido",
      link: "https://www.diversido.io/",
      location: "Remote",
      period: {
        start: "May 2018",
        startISO: "2018-05",
        end: "Aug 2020",
        endISO: "2020-08",
      },
      bullets: [
        "Built Node.js backends (Express, NestJS, PostgreSQL, GraphQL) and React/Redux front ends for client products, including real-time features over WebSockets.",
        "Containerized services with Docker and shipped them to AWS through CI/CD pipelines, working directly with clients to turn requirements into delivered features.",
      ],
    },
    {
      role: "Full-Stack Developer",
      company: "Ecombix",
      link: "https://sellbery.com/",
      location: "Saint-Petersburg, Russia",
      period: {
        start: "Jul 2017",
        startISO: "2017-07",
        end: "Apr 2018",
        endISO: "2018-04",
      },
      bullets: [
        "Built and maintained a TypeScript integration service on RabbitMQ that connected the platform with the Shopify, Magento and WooCommerce APIs.",
      ],
    },
    {
      // Three separate employers, so the heading names all three and each
      // bullet carries its own company and dates - taken from the per-company
      // records in ../cv/experience/experience.data.ts, not merged into one
      // implied job.
      role: "Earlier Software Engineering Experience",
      company: "7Bits, Avelix, Burning Buttons",
      location: "Omsk, Russia",
      period: {
        start: "Sep 2014",
        startISO: "2014-09",
        end: "Mar 2017",
        endISO: "2017-03",
      },
      bullets: [
        "Junior Back-End Developer, Burning Buttons (Sep 2016 - Mar 2017): built a Facebook chatbot on Node.js, Express and PostgreSQL with Stripe payments.",
        "Junior Front-End Developer, 7Bits and Avelix (Sep 2014 - Sep 2016): built React and Redux interfaces for banking and medical applications.",
      ],
    },
  ] as CvExperience[],

  education: {
    degree: "BSc, Applied Mathematics & IT",
    place: "Dostoevsky Omsk State University",
    link: "http://www.univer.omsk.su/departs/math/index.htm",
    start: "2011",
    end: "2015",
  },

  // TODO(candidate): these are self-assessed descriptors, not CEFR levels. If
  // you hold a certificate (IELTS, CEFR B2/C1, ...), say so explicitly here;
  // otherwise leave the wording as it is.
  languages: [
    { name: "English", level: "Advanced" },
    { name: "Russian", level: "Native" },
    { name: "Estonian", level: "Beginner" },
  ],
};
