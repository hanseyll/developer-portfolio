/** Technical expertise, grouped. No percentages: a list of what is actually used. */
export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & LLM engineering",
    note: "Retrieval, grounding and evaluation of systems built on language models.",
    items: ["LLMs", "RAG", "Embeddings", "AI agents", "Prompt engineering", "Tool calling", "Structured outputs", "Vector databases", "LLM API integration"],
  },
  {
    title: "Backend engineering",
    note: "Services and APIs, in Java and Python.",
    items: ["Java", "Spring Boot", "Spring WebFlux", "Hibernate / JPA", "Python", "FastAPI", "REST APIs", "Microservices", "Reactive programming"],
  },
  {
    title: "Infrastructure",
    note: "Running it, storing it, shipping it.",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins", "CI/CD", "Datadog", "PostgreSQL", "MySQL", "MongoDB", "Redis", "RabbitMQ"],
  },
  {
    title: "Software architecture",
    note: "Keeping systems changeable as they grow.",
    items: ["Distributed systems", "Hexagonal architecture", "SOLID", "Event-driven architecture"],
  },
];
