import { Skills } from "./skills.types";
import { Technologies } from "../experience/technologies";

// Will appear in skill box in CV
export const skills: Skills = [
  [
    {
      technologies: [
        Technologies.TypeScript,
        Technologies.JavaScript,
        Technologies.Python,
        Technologies.Rust,
        // Technologies.Ruby,
        Technologies.Go,
        // Technologies.HTML5,
        Technologies.SQL,
        // Technologies.Solidity,
      ],
      title: "Programming Languages",
    },
    // Runtimes and frameworks, then what they speak. Express carries the
    // earlier Node work and FastAPI the Python service behind the RAG
    // pipeline - the two the old list was missing outright. Microservices left
    // for the Architecture group on sheet two: it was the one chip here that
    // named a topology rather than something you write code in.
    //
    // The order is packing, not taxonomy: these six chips fall into two full
    // rows this way, where listing the frameworks together strands gRPC alone
    // on a third row, and a lone chip in a `grow` row prints as one 217px-wide
    // "gRPC".
    {
      technologies: [
        Technologies.NodeJs,
        Technologies.NestJs,
        Technologies.REST,
        Technologies.Express,
        Technologies.FastAPI,
        Technologies.GRPC,
        // Technologies.RubyOnRails,
        // Technologies.Gin,
        // Technologies.Typeorm,
        // Technologies.Mongoose,
      ],
      title: "Back-end",
    },
    {
      technologies: [
        Technologies.React,
        Technologies.Redux,
        // Technologies.Webpack,
        // Technologies.CSS3,
        Technologies.NextJs,
        // Technologies.HTML5,
        Technologies.Zustand,
        Technologies.Tailwind,
        Technologies.Vite,
        // The data layer closes the group, and it is the one row that was
        // missing: framework, state, build and styling were all covered, but
        // nothing said how the client talks to a server. Appended rather than
        // interleaved so the two rows above keep the chips they already have
        // and the box grows by exactly the one row it had spare.
        Technologies.GraphQL,
        Technologies.ApolloClient,
        // Technologies.MetaMaskSDK,
        // Technologies.EthersJs,
      ],
      title: "Front-end",
    },
    {
      technologies: [
        Technologies.PostgreSQL,
        Technologies.MongoDB,
        Technologies.Redis,
        Technologies.Qdrant,
        // Technologies.RabbitMQ,
        // Technologies.Elasticsearch,
      ],
      title: "Databases",
    },
    // AI sits on sheet one because sheet one is the sheet that always gets
    // read, and because the skills column beside the experience column is
    // shorter than it - leaving it on sheet two wasted roughly 200px of paper
    // here and told the reader nothing about the AI work until page two.
    //
    // It is last in the column and the AI labels are the longest strings in
    // the file - "Retrieval-Augmented Generation (RAG)" is wider than the
    // ~217px inner column on its own, so every AI chip wraps to two lines and
    // the group costs roughly 260px where a plain one costs 96. Engineering
    // Practices and DevOps therefore start sheet two (below): they are the two
    // groups a reader never looks for on page one, and moving them buys the AI
    // group the room it needs to land clear of the paper edge.
    {
      technologies: [
        Technologies.MCP,
        Technologies.RAG,
        Technologies.LLM,
        Technologies.RetrievalEvaluation,
      ],
      title: "AI",
    },
  ],
  [
    // Architecture opens sheet two rather than joining the technical groups on
    // sheet one: the skills column there measures ~710px against the ~750px the
    // two-column band has under the summary, and this group is ~200px. It leads
    // its own sheet instead, ahead of Engineering Practices, because it is the
    // senior claim on this page.
    //
    // Every label here is wider than half the ~217px column, so each chip takes
    // a row of its own whatever the order - the group reads as a list of bars,
    // like the AI group on sheet one, and reordering buys nothing.
    {
      technologies: [
        Technologies.DistributedSystems,
        Technologies.Microservices,
        Technologies.EventDrivenArchitecture,
        Technologies.SystemDesign,
        Technologies.APIDesign,
      ],
      title: "Architecture",
    },
    // The Soft group is gone from the print. Four of its six chips - Critical
    // Thinking, Adaptability, Leadership, Time Management - are filler on a
    // Principal CV: unfalsifiable, unranked, and claimed by every candidate.
    // The other two were not soft skills at all and moved down into
    // Engineering Practices. The technologies stay in the enum and still carry
    // their months on /career/tech-stack; only this box stopped printing them.
    //
    // {
    //   technologies: [
    //     Technologies.CriticalThinking,
    //     Technologies.Adaptability,
    //     Technologies.Leadership,
    //     Technologies.TimeManagement,
    //   ],
    //   title: "Soft",
    // },

    // Was "Principles". Scrum and Agile are how a team works, not character
    // traits, so they belong beside TDD and Design Patterns rather than in a
    // soft-skills box - and the heading had to widen to stay honest about what
    // is now inside it.
    //
    // Order is the packing: the four short principles fill row one exactly, the
    // two process chips pair on row two, and Design Patterns - the widest label
    // here - closes the group across the full column the way the Architecture
    // and AI groups do.
    {
      technologies: [
        Technologies.SOLID,
        Technologies.TDD,
        // Technologies.YAGNI,
        Technologies.KISS,
        Technologies.DRY,
        Technologies.Scrum,
        Technologies.Agile,
        Technologies.DesignPatterns,
      ],
      title: "Engineering Practices",
    },
    // DevOps came off sheet one so the AI group there could sit clear of the
    // paper edge. Nothing was dropped in the move: the sheet-one DevOps box was
    // a five-chip subset of the box below, and the two chips it had that this
    // one lacked (Argo CD, CI/CD) are now in it. One DevOps box per page is
    // also a hard requirement, not a tidiness one - `SkillsBlock` keys its
    // groups by `title`.
    {
      technologies: [
        Technologies.Docker,
        Technologies.AWS,
        Technologies.Kubernetes,
        Technologies.GithubActions,
        Technologies.ArgoCd,
        Technologies.CICD,
        Technologies.Aptible,
        Technologies.Heroku,
        Technologies.Okteto,
        Technologies.Datadog,
        Technologies.Loki,
        Technologies.Prometheus,
        Technologies.Grafana,
      ],
      title: "DevOps",
    },
    {
      technologies: [
        Technologies.Kafka,
        Technologies.RabbitMQ,
        Technologies.Debezium,
      ],
      title: "Messaging & Streaming",
    },
    {
      technologies: [
        Technologies.Jest,
        Technologies.Mocha,
        Technologies.Chai,
        Technologies.Cypress,
        Technologies.Supertest,
      ],
      title: "Testing",
    },
    // {
    //   technologies: [
    //     Technologies.Ethereum,
    //     Technologies.EVM,
    //     Technologies.Hardhat,
    //   ],
    //   title: "Blockchain",
    // },
  ],
];
