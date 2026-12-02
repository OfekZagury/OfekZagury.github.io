export interface SkillGroup {
  title: string;
  skills: string[];
}

// From the resume's technical skills, plus what the featured projects use.
export const skillGroups: SkillGroup[] = [
  {
    title: "AI & LLMs",
    skills: [
      "Multi-agent systems (Mastra, CrewAI)",
      "LLM APIs (Gemini, OpenRouter, OpenAI)",
      "Tool calling",
      "Grounded retrieval with citations",
      "RAG & GraphRAG",
      "Embeddings & semantic search",
      "LLM evaluation",
      "Prompt engineering & caching",
    ],
  },
  {
    title: "Programming",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "HTML / CSS"],
  },
  {
    title: "Backend & Data",
    skills: [
      "Flask",
      "FastAPI",
      "Node.js",
      "Next.js",
      "REST APIs",
      "Microservices",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "ChromaDB",
      "Docker",
      "Docker Compose",
    ],
  },
  {
    title: "Computer Vision",
    skills: ["YOLO11 pose estimation", "OpenCV", "OCR (EasyOCR)", "Stable Diffusion + ControlNet"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite", "Framer Motion"],
  },
  {
    title: "DevOps & Tools",
    skills: [
      "Git",
      "GitHub Actions CI/CD",
      "Datadog",
      "Vercel",
      "Kubernetes (coursework)",
      "Automated testing (pytest)",
      "Claude Code",
      "OpenAI Codex",
      "GitHub Copilot",
    ],
  },
];
