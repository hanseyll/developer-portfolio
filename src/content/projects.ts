/**
 * Projects shown on the site. Add one by appending to `projects`; the home page and
 * /projects/[slug] pick it up. Only implemented, verifiable facts go here.
 */
import type { Diagram } from "@/components/architecture-diagram";

export interface ProjectDetail {
  overview: string[];
  problem: string[];
  solution: string[];
  architecture: { intro: string; diagram: Diagram; flows: string[] };
  stack: { group: string; items: string[] }[];
  challenges: { title: string; body: string }[];
  decisions: { title: string; body: string }[];
  evaluation: {
    method: string[];
    results?: { caption: string; columns: string[]; rows: string[][] };
    caveat: string;
  };
}

export interface Project {
  slug: string;
  title: string;
  status: "shipped" | "in-development";
  summary: string;
  tech: string[];
  repo?: string;
  demo?: string;
  /** A real capture of the running product, shown in a browser frame on the card. */
  screenshot?: { src: string; alt: string; width: number; height: number; caption: string };
  placeholder?: boolean;
  detail?: ProjectDetail;
}

const knowledgeAssistantDiagram: Diagram = {
  width: 800,
  height: 420,
  nodes: [
    { id: "ui", x: 20, y: 178, title: "Web UI", subtitle: "React + TypeScript" },
    { id: "api", x: 300, y: 60, title: "FastAPI API", subtitle: "auth, RAG, answers", emphasis: true },
    { id: "blob", x: 300, y: 178, title: "Blob storage", subtitle: "original files" },
    { id: "worker", x: 300, y: 296, title: "Ingestion worker", subtitle: "extract, chunk, embed" },
    { id: "redis", x: 600, y: 10, title: "Redis", subtitle: "cache, rate limits" },
    { id: "pg", x: 600, y: 178, title: "PostgreSQL + pgvector", subtitle: "chunks, ACL, job queue", emphasis: true },
    { id: "llm", x: 600, y: 346, title: "OpenAI API", subtitle: "embeddings, chat" },
  ],
  edges: [
    { from: "ui", to: "api", label: "1" },
    { from: "api", to: "pg", label: "2" },
    { from: "api", to: "redis", label: "3" },
    { from: "api", to: "llm", label: "4" },
    { from: "api", to: "blob", label: "5", vertical: true },
    { from: "worker", to: "blob", label: "5", vertical: true },
    { from: "worker", to: "pg", label: "6" },
    { from: "worker", to: "llm", label: "6" },
  ],
};

export const projects: Project[] = [
  {
    slug: "enterprise-ai-knowledge-assistant",
    title: "Enterprise AI Knowledge Assistant",
    status: "shipped",
    summary:
      "A production-oriented Retrieval-Augmented Generation platform that allows organizations to query internal knowledge through semantic search and context-aware LLM generation.",
    tech: ["Python", "FastAPI", "OpenAI API", "Embeddings", "PostgreSQL", "pgvector", "Redis", "Docker", "RAG"],
    repo: "https://github.com/hanseyll/enterprise-ai-knowledge-assistant",
    demo: "https://knowledge-assistant-szop.onrender.com",
    screenshot: {
      src: "/screenshots/knowledge-assistant-answer.webp",
      alt: "The live app answering “How much does the Business plan cost?” for a sales user, with the cited source in the margin and the run's latency, tokens and cost below.",
      width: 800,
      height: 500,
      caption: "The live demo, answering as a sales user.",
    },
    detail: {
      overview: [
        "Employees ask questions in natural language and get answers drawn only from the documents they are allowed to read. Every claim in an answer links to the passage it came from, and when the documents do not contain the answer the assistant says so instead of guessing.",
        "The retrieval and generation pipeline is written from first principles, with provider APIs and SQL rather than a framework. A LangChain version of the same flow sits next to it for comparison.",
      ],
      problem: [
        "Company knowledge is spread across policies, runbooks and handbooks. Keyword search misses paraphrases, and generic chatbots invent answers and ignore permissions.",
        "An assistant for a company has to find the right passages when the question uses different words, never show content a user may not see whatever the prompt says, answer only from those passages with citations that can be checked, and be observable and accountable for cost.",
      ],
      solution: [
        "Documents (PDF, DOCX, TXT, Markdown) are validated, deduplicated, extracted page by page, split into token-aware chunks with section context, embedded and stored in PostgreSQL with pgvector.",
        "A question is answered by hybrid retrieval, vector similarity and PostgreSQL full-text search fused with Reciprocal Rank Fusion, with the access-control filter inside the same SQL query. Optional LLM reranking reorders the candidates.",
        "The model answers with structured output that cites source IDs. The server checks every citation against the passages it actually provided, drops invalid ones, and returns an explicit abstention when there is no evidence.",
      ],
      architecture: {
        intro:
          "Hexagonal architecture: the domain and use cases depend on ports, and PostgreSQL, Redis, OpenAI and storage are adapters behind them. The same core runs with offline providers in CI.",
        diagram: knowledgeAssistantDiagram,
        flows: [
          "The web UI calls the API with a JWT carrying tenant, roles and groups.",
          "Retrieval runs as ACL-filtered vector and full-text SQL; uploads are enqueued as rows in the same database.",
          "Redis caches query embeddings and backs per-user rate limits.",
          "The API calls OpenAI for query embeddings, reranking and the grounded answer.",
          "Original files are kept in blob storage, written by the API and read by the worker.",
          "Workers claim jobs with FOR UPDATE SKIP LOCKED, embed chunks and write them back.",
        ],
      },
      stack: [
        { group: "API and pipeline", items: ["Python 3.12", "FastAPI", "Pydantic", "SQLAlchemy (async)", "Alembic", "tiktoken", "pypdf"] },
        { group: "Data", items: ["PostgreSQL", "pgvector (HNSW, cosine)", "PostgreSQL full-text search", "Redis"] },
        { group: "Models", items: ["OpenAI text-embedding-3-small", "gpt-4.1-mini", "Structured outputs"] },
        { group: "Quality and operations", items: ["pytest", "Ragas", "Prometheus metrics", "Structured JSON logs", "Docker Compose", "GitHub Actions", "Render + Neon"] },
        { group: "Web UI", items: ["React", "TypeScript", "Vite", "Vitest"] },
      ],
      challenges: [
        {
          title: "Access control the model cannot bypass",
          body: "Permissions are enforced in the retrieval SQL itself (private, tenant-wide or group-restricted), so restricted text never reaches the prompt. The same question returns a cited price to a sales user and an abstention to a finance user.",
        },
        {
          title: "Citations you can trust",
          body: "Models cite sources they were not given. Sources are delimited with a per-request nonce, the answer must follow a JSON schema, and the server keeps only citations that match a provided passage; an answer left with none is withheld.",
        },
        {
          title: "Reliable ingestion without a message broker",
          body: "A PostgreSQL job queue with leases, exponential backoff and a split between permanent and transient failures. On the free hosting tier the same queue runs inside the API process.",
        },
        {
          title: "Running on a free tier with an ephemeral disk",
          body: "A restart can lose stored files. The demo corpus re-seeds itself, re-queues documents that failed and restores their files; a missing file is a clear permanent failure, not a crash loop.",
        },
        {
          title: "A public demo that cannot be abused",
          body: "Visitor uploads are private to a per-visitor identity, deleted after 24 hours, size-limited and capped per user and per day, with per-IP sign-in limits and a daily query cap.",
        },
      ],
      decisions: [
        { title: "Hybrid search with Reciprocal Rank Fusion", body: "Rank-based fusion of vector and full-text results needs no score calibration and recovers exact terms that embeddings miss." },
        { title: "PostgreSQL as vector store and job queue", body: "One database to operate. pgvector keeps the access filter, the text and the vectors in one query; SKIP LOCKED gives a safe queue." },
        { title: "No framework in the core pipeline", body: "Each step is visible and testable. The LangChain comparison documents what a framework adds and what it hides." },
        { title: "Offline providers for CI", body: "Deterministic embedding and extractive answer stand-ins let the full test suite run without network or API keys." },
        { title: "Architecture decisions recorded", body: "Ten ADRs in the repository explain these choices and their trade-offs." },
      ],
      evaluation: {
        method: [
          "A labelled question set over the sample corpus in four categories: factual, paraphrase, multi-document and unanswerable.",
          "Retrieval: recall, MRR and nDCG at 5 for each search mode. Generation: answer and abstention rate, citation precision, and Ragas faithfulness and answer relevancy.",
          "Latency, tokens and cost are recorded for every run; a CI quality gate fails the build when retrieval drops below a threshold.",
        ],
        results: {
          caption: "Retrieval with text-embedding-3-small on PostgreSQL + pgvector (k = 5).",
          columns: ["Mode", "Recall", "MRR", "nDCG"],
          rows: [
            ["Semantic", "1.00", "0.966", "0.865"],
            ["Keyword", "1.00", "0.960", "0.729"],
            ["Hybrid", "1.00", "1.000", "0.801"],
            ["Hybrid + rerank", "1.00", "1.000", "0.840"],
          ],
        },
        caveat:
          "The sample corpus has ten documents, so every mode reaches full recall; the numbers show the method works, not how it scales. Generation scored 1.00 on faithfulness and citation precision and 0.88 on answer relevancy with gpt-4.1-mini.",
      },
    },
  },
  {
    slug: "next-project",
    title: "Next project",
    status: "in-development",
    summary: "Describe a project you are actually building. Placeholder: shown only in development.",
    tech: ["Stack"],
    placeholder: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
