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
    // Runtimes and frameworks first, then what they speak and how they are
    // shaped. Express and FastAPI take the box from two chip rows to three -
    // the row the group had spare - and they are the two the old list was
    // missing outright: Express carries the earlier Node work and FastAPI is
    // the Python service behind the RAG pipeline, so a reader scanning for
    // either found neither.
    {
      technologies: [
        Technologies.NodeJs,
        Technologies.NestJs,
        Technologies.Express,
        Technologies.FastAPI,
        Technologies.REST,
        Technologies.Microservices,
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
        Technologies.Kafka,
        Technologies.Qdrant,
        // Technologies.RabbitMQ,
        // Technologies.Elasticsearch,
      ],
      title: "Databases",
    },
    // AI and Soft sit on sheet one because sheet one is the sheet that always
    // gets read, and because the skills column beside the experience column is
    // shorter than it - leaving them on sheet two wasted roughly 200px of
    // paper here and told the reader nothing about the AI work until page two.
    //
    // They are last in the column and the AI labels are the longest strings in
    // the file - "Retrieval-Augmented Generation (RAG)" is wider than the
    // ~217px inner column on its own, so every AI chip wraps to two lines and
    // the group costs roughly 260px where a plain one costs 96. Principles and
    // DevOps therefore start sheet two (below): they are the two groups a
    // reader never looks for on page one, and moving them buys the AI group
    // the room it needs to land clear of the paper edge.
    {
      technologies: [
        Technologies.MCP,
        Technologies.RAG,
        Technologies.LLM,
        Technologies.AiAssistedDev,
        // Technologies.AiAssistedDev,
      ],
      title: "AI",
    },
  ],
  [
    // Principles and DevOps open sheet two - they came off sheet one so the AI
    // group there could sit clear of the paper edge. Nothing was dropped in the
    // move: the sheet-one DevOps box was a five-chip subset of the box below,
    // and the two chips it had that this one lacked (ArgoCd, CI/CD) are now in
    // it. One DevOps box per page is also a hard requirement, not a tidiness
    // one - `SkillsBlock` keys its groups by `title`.
    {
      technologies: [
        Technologies.CriticalThinking,
        Technologies.Scrum,
        Technologies.Adaptability,
        Technologies.Leadership,
        Technologies.TimeManagement,
        Technologies.Agile,
      ],
      title: "Soft",
    },
    {
      technologies: [
        Technologies.SOLID,
        Technologies.TDD,
        // Technologies.YAGNI,
        Technologies.KISS,
        Technologies.DRY,
        Technologies.DesignPatterns,
      ],
      title: "Principles",
    },
    {
      technologies: [
        Technologies.Kafka,
        Technologies.Docker,
        Technologies.AWS,
        Technologies.Debezium,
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
        Technologies.Jest,
        Technologies.Mocha,
        Technologies.Chai,
        // Technologies.Cypress,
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
