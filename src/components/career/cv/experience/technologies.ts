export enum Technologies {
  // Programming Languages
  TypeScript = "TypeScript",
  JavaScript = "JavaScript",
  Ruby = "Ruby",
  Go = "Go",
  Solidity = "Solidity",
  HTML5 = "HTML5",
  SQL = "SQL",
  GraphQL = "GraphQL",
  Rust = "Rust",
  Python = "Python",

  // Front-end
  React = "React",
  Redux = "Redux",
  ReduxSaga = "Redux Saga",
  Svelte = "Svelte",
  Angular2 = "Angular 2",
  Webpack = "Webpack",
  NextJs = "Next.js",
  MetaMaskSDK = "MetaMask SDK",
  EthersJs = "Ethers.js",
  CSS3 = "CSS3",
  StyledComponents = "Styled Components",
  Tailwind = "Tailwind",
  MaterialUI = "Material UI",
  ApolloClient = "Apollo Client",
  TwitterFlight = "Twitter Flight",
  Jquery = "Jquery",
  VSCodeAPI = "VSCode API",
  Zustand = "Zustand",
  Vite = "Vite",

  // Back-end
  NodeJs = "Node.js",
  Express = "Express",
  NestJs = "NestJS",
  FastAPI = "FastAPI",
  Dramatiq = "Dramatiq",
  LoopBack3 = "LoopBack 3",
  LoopBack4 = "LoopBack 4",
  RubyOnRails = "Ruby on Rails",
  Gin = "Gin",
  SocketIO = "Socket.io",
  DesignPatterns = "Design Patterns",

  // Architecture — the shape of a system, not the thing it is built with.
  // Microservices used to sit in Back-end above, where it was the only entry
  // that named a topology rather than a runtime or a framework.
  DistributedSystems = "Distributed Systems",
  Microservices = "Microservices",
  EventDrivenArchitecture = "Event-Driven Architecture",
  SystemDesign = "System Design",
  APIDesign = "API Design",

  // ORM
  Mongoose = "Mongoose",
  Prizma = "Prizma",
  Typeorm = "Typeorm",
  Sequelize = "Sequelize",
  SQLAlchemy = "SQLAlchemy",

  // Databases
  PostgreSQL = "PostgreSQL",
  MongoDB = "MongoDB",
  Redis = "Redis",
  // Elasticsearch = "Elasticsearch",
  Kafka = "Kafka",
  RabbitMQ = "RabbitMQ",
  Qdrant = "Qdrant",

  // Testing
  Jest = "Jest",
  Mocha = "Mocha",
  Chai = "Chai",
  Supertest = "Supertest",
  Enzyme = "Enzyme",
  Cypress = "Cypress",
  Protractor = "Protractor",

  // DevOps
  Docker = "Docker",
  DockerCompose = "Docker Compose",
  Kubernetes = "Kubernetes",
  GitOps = "GitOps",
  // Vendor spelling, not ours: these two print on a CV that a recruiter greps
  // for the exact product name.
  ArgoCd = "Argo CD",
  AWS = "AWS",
  CICD = "CI/CD",
  GithubActions = "GitHub Actions",
  Aptible = "Aptible",
  Okteto = "Okteto",
  Datadog = "Datadog",
  Debezium = "Debezium",
  Heroku = "Heroku",

  // Infra
  Promtail = "Promtail",
  Loki = "Loki",
  Tempo = "Tempo",
  Prometheus = "Prometheus",
  Grafana = "Grafana",
  PostgresExporter = "Postgres Exporter",
  NodeExporter = "Node Exporter",
  Caddy = "Caddy",

  // Blockchain
  Ethereum = "Ethereum",
  EVM = "EVM",
  Hardhat = "Hardhat",

  // 3rd-Party Integrations
  StripeAPI = "Stripe Api",
  PaddleAPI = "Paddle API",
  EtsyAPI = "Etsy API",
  ShopifyAPI = "Shopify API",
  MagentoAPI = "Magento API",

  // Soft Skills
  Adaptability = "Adaptability",
  Leadership = "Leadership",
  CriticalThinking = "Critical Thinking",
  TimeManagement = "Time Management",

  // Engineering Practices
  // Scrum and Agile were filed under Soft Skills, where a way of running a team
  // sat next to a personality trait. They are practices, like TDD.
  Scrum = "Scrum",
  Agile = "Agile",
  SOLID = "SOLID",
  DRY = "DRY",
  KISS = "KISS",
  TDD = "TDD",
  YAGNI = "YAGNI",

  // Protocols
  Websockets = "Websockets",
  FHIR = "FHIR",
  GRPC = "gRPC",
  REST = "REST",

  // Applied AI
  GenerativeAI = "Generative AI",
  LLM = "Large Language Models (LLMs)",
  LLMAppDevelopment = "LLM Application Development",
  RAG = "Retrieval-Augmented Generation (RAG)",
  AIAgents = "AI Agents",
  AgenticWorkflows = "Agentic Workflows",
  PromptEngineering = "Prompt Engineering",
  ToolCalling = "Tool Calling",
  StructuredOutputs = "Structured Outputs",
  MCP = "Model Context Protocol (MCP)",
  LocalLLMInference = "Local LLM Inference",
  AiAssistedDev = "AI-Augmented Software Development",

  // Retrieval Engineering
  InformationRetrieval = "Information Retrieval",
  Embeddings = "Embeddings",
  VectorDatabases = "Vector Databases",
  VectorSearch = "Vector Search",
  SemanticSearch = "Semantic Search",
  HybridSearch = "Hybrid Search",
  BM25 = "BM25",
  RRF = "Reciprocal Rank Fusion (RRF)",
  Reranking = "Reranking",
  ChunkingStrategies = "Chunking Strategies",
  SemanticChunking = "Semantic Chunking",
  RetrievalEvaluation = "Retrieval Evaluation",
  RecallAtK = "Recall@K",
  MRR = "MRR",
  NDCG = "nDCG",

  // AI tools
  OpenAIAPI = "OpenAI API",
  Ollama = "Ollama",
  LangChain = "LangChain",
  LangGraph = "LangGraph",
  HuggingFace = "Hugging Face",
  // Claude = "Claude Code",
}

export enum TechType {
  ProgrammingLanguages = "Programming Languages",
  FrontEnd = "Front-end",
  BackEnd = "Back-end",
  Databases = "Databases",
  Testing = "Testing",
  DevOps = "DevOps",
  Infra = "Infra",
  Blockchain = "Blockchain",
  ThirdPartyIntegrations = "3rd-Party Integrations",
  SoftSkills = "Soft Skills",
  Protocols = "Protocols",
  Principles = "Engineering Practices",
  Architecture = "Architecture",
  // What the AI work is, what makes retrieval work, and what it was built with:
  // three claims that used to sit in one "AI" bucket, where a vector-search
  // metric and an API key read as the same kind of skill.
  AppliedAI = "Applied AI",
  RetrievalEngineering = "Retrieval Engineering",
  AITools = "AI tools",
}

export const technologyToType: { [key in Technologies]: TechType } = {
  // Programming Languages
  [Technologies.TypeScript]: TechType.ProgrammingLanguages,
  [Technologies.JavaScript]: TechType.ProgrammingLanguages,
  [Technologies.Ruby]: TechType.ProgrammingLanguages,
  [Technologies.Go]: TechType.ProgrammingLanguages,
  [Technologies.Solidity]: TechType.ProgrammingLanguages,
  [Technologies.HTML5]: TechType.ProgrammingLanguages,
  [Technologies.SQL]: TechType.ProgrammingLanguages,
  [Technologies.GraphQL]: TechType.ProgrammingLanguages,
  [Technologies.Rust]: TechType.ProgrammingLanguages,
  [Technologies.Python]: TechType.ProgrammingLanguages,

  // Front-end
  [Technologies.React]: TechType.FrontEnd,
  [Technologies.Redux]: TechType.FrontEnd,
  [Technologies.ReduxSaga]: TechType.FrontEnd,
  [Technologies.Svelte]: TechType.FrontEnd,
  [Technologies.Angular2]: TechType.FrontEnd,
  [Technologies.Webpack]: TechType.FrontEnd,
  [Technologies.NextJs]: TechType.FrontEnd,
  [Technologies.MetaMaskSDK]: TechType.FrontEnd,
  [Technologies.EthersJs]: TechType.FrontEnd,
  [Technologies.CSS3]: TechType.FrontEnd,
  [Technologies.StyledComponents]: TechType.FrontEnd,
  [Technologies.Tailwind]: TechType.FrontEnd,
  [Technologies.MaterialUI]: TechType.FrontEnd,
  [Technologies.ApolloClient]: TechType.FrontEnd,
  [Technologies.TwitterFlight]: TechType.FrontEnd,
  [Technologies.Jquery]: TechType.FrontEnd,
  [Technologies.VSCodeAPI]: TechType.FrontEnd,
  [Technologies.Zustand]: TechType.FrontEnd,
  [Technologies.Vite]: TechType.FrontEnd,

  // Back-end
  [Technologies.NodeJs]: TechType.BackEnd,
  [Technologies.Express]: TechType.BackEnd,
  [Technologies.NestJs]: TechType.BackEnd,
  [Technologies.FastAPI]: TechType.BackEnd,
  [Technologies.Dramatiq]: TechType.BackEnd,
  [Technologies.SQLAlchemy]: TechType.BackEnd,
  [Technologies.LoopBack3]: TechType.BackEnd,
  [Technologies.LoopBack4]: TechType.BackEnd,
  [Technologies.RubyOnRails]: TechType.BackEnd,
  [Technologies.Gin]: TechType.BackEnd,
  [Technologies.SocketIO]: TechType.BackEnd,
  [Technologies.Sequelize]: TechType.BackEnd,
  [Technologies.Typeorm]: TechType.BackEnd,
  [Technologies.Prizma]: TechType.BackEnd,
  [Technologies.DesignPatterns]: TechType.BackEnd,
  [Technologies.Mongoose]: TechType.BackEnd,

  // Databases
  [Technologies.PostgreSQL]: TechType.Databases,
  [Technologies.MongoDB]: TechType.Databases,
  [Technologies.Redis]: TechType.Databases,
  // [Technologies.Elasticsearch]: TechType.Databases,
  [Technologies.Kafka]: TechType.Databases,
  [Technologies.RabbitMQ]: TechType.Databases,
  [Technologies.Qdrant]: TechType.Databases,

  // Testing
  [Technologies.Jest]: TechType.Testing,
  [Technologies.Enzyme]: TechType.Testing,
  [Technologies.Mocha]: TechType.Testing,
  [Technologies.Chai]: TechType.Testing,
  [Technologies.Supertest]: TechType.Testing,
  [Technologies.Cypress]: TechType.Testing,
  [Technologies.Protractor]: TechType.Testing,

  // DevOps
  [Technologies.Docker]: TechType.DevOps,
  [Technologies.Kubernetes]: TechType.DevOps,
  [Technologies.AWS]: TechType.DevOps,
  [Technologies.GithubActions]: TechType.DevOps,
  [Technologies.Aptible]: TechType.DevOps,
  [Technologies.Okteto]: TechType.DevOps,
  [Technologies.Datadog]: TechType.DevOps,
  [Technologies.Debezium]: TechType.DevOps,
  [Technologies.Heroku]: TechType.DevOps,
  [Technologies.DockerCompose]: TechType.DevOps,
  [Technologies.GitOps]: TechType.DevOps,
  [Technologies.ArgoCd]: TechType.DevOps,
  [Technologies.CICD]: TechType.DevOps,

  // Blockchain
  [Technologies.Ethereum]: TechType.Blockchain,
  [Technologies.EVM]: TechType.Blockchain,
  [Technologies.Hardhat]: TechType.Blockchain,

  // 3rd-Party Integrations
  [Technologies.StripeAPI]: TechType.ThirdPartyIntegrations,
  [Technologies.PaddleAPI]: TechType.ThirdPartyIntegrations,
  [Technologies.EtsyAPI]: TechType.ThirdPartyIntegrations,
  [Technologies.ShopifyAPI]: TechType.ThirdPartyIntegrations,
  [Technologies.MagentoAPI]: TechType.ThirdPartyIntegrations,

  // Soft Skills
  [Technologies.Adaptability]: TechType.SoftSkills,
  [Technologies.Leadership]: TechType.SoftSkills,
  [Technologies.CriticalThinking]: TechType.SoftSkills,
  [Technologies.TimeManagement]: TechType.SoftSkills,

  // Protocols
  [Technologies.Websockets]: TechType.Protocols,
  [Technologies.FHIR]: TechType.Protocols,
  [Technologies.GRPC]: TechType.Protocols,
  [Technologies.REST]: TechType.Protocols,

  // Architecture
  [Technologies.DistributedSystems]: TechType.Architecture,
  [Technologies.Microservices]: TechType.Architecture,
  [Technologies.EventDrivenArchitecture]: TechType.Architecture,
  [Technologies.SystemDesign]: TechType.Architecture,
  [Technologies.APIDesign]: TechType.Architecture,

  // Engineering Practices
  [Technologies.Scrum]: TechType.Principles,
  [Technologies.Agile]: TechType.Principles,
  [Technologies.SOLID]: TechType.Principles,
  [Technologies.DRY]: TechType.Principles,
  [Technologies.KISS]: TechType.Principles,
  [Technologies.TDD]: TechType.Principles,
  [Technologies.YAGNI]: TechType.Principles,

  // Infra
  [Technologies.Caddy]: TechType.Infra,
  [Technologies.Prometheus]: TechType.Infra,
  [Technologies.Promtail]: TechType.Infra,
  [Technologies.Loki]: TechType.Infra,
  [Technologies.Grafana]: TechType.Infra,
  [Technologies.PostgresExporter]: TechType.Infra,
  [Technologies.NodeExporter]: TechType.Infra,
  [Technologies.Tempo]: TechType.Infra,

  // Applied AI
  [Technologies.GenerativeAI]: TechType.AppliedAI,
  [Technologies.LLM]: TechType.AppliedAI,
  [Technologies.LLMAppDevelopment]: TechType.AppliedAI,
  [Technologies.RAG]: TechType.AppliedAI,
  [Technologies.AIAgents]: TechType.AppliedAI,
  [Technologies.AgenticWorkflows]: TechType.AppliedAI,
  [Technologies.PromptEngineering]: TechType.AppliedAI,
  [Technologies.ToolCalling]: TechType.AppliedAI,
  [Technologies.StructuredOutputs]: TechType.AppliedAI,
  [Technologies.MCP]: TechType.AppliedAI,
  [Technologies.LocalLLMInference]: TechType.AppliedAI,
  [Technologies.AiAssistedDev]: TechType.AppliedAI,

  // Retrieval Engineering
  [Technologies.InformationRetrieval]: TechType.RetrievalEngineering,
  [Technologies.Embeddings]: TechType.RetrievalEngineering,
  [Technologies.VectorDatabases]: TechType.RetrievalEngineering,
  [Technologies.VectorSearch]: TechType.RetrievalEngineering,
  [Technologies.SemanticSearch]: TechType.RetrievalEngineering,
  [Technologies.HybridSearch]: TechType.RetrievalEngineering,
  [Technologies.BM25]: TechType.RetrievalEngineering,
  [Technologies.RRF]: TechType.RetrievalEngineering,
  [Technologies.Reranking]: TechType.RetrievalEngineering,
  [Technologies.ChunkingStrategies]: TechType.RetrievalEngineering,
  [Technologies.SemanticChunking]: TechType.RetrievalEngineering,
  [Technologies.RetrievalEvaluation]: TechType.RetrievalEngineering,
  [Technologies.RecallAtK]: TechType.RetrievalEngineering,
  [Technologies.MRR]: TechType.RetrievalEngineering,
  [Technologies.NDCG]: TechType.RetrievalEngineering,

  // AI tools
  [Technologies.OpenAIAPI]: TechType.AITools,
  [Technologies.Ollama]: TechType.AITools,
  [Technologies.LangChain]: TechType.AITools,
  [Technologies.LangGraph]: TechType.AITools,
  [Technologies.HuggingFace]: TechType.AITools,
};
