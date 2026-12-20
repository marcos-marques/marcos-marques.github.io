export interface Project {
  name: string;
  url: string;
  description: string;
  tags: string[];
}

export const projects: Project[] = [
  {
    name: "IA Wiki",
    url: "https://github.com/marcos-marques/ai_wiki",
    description:
      "Transforma documentos dispersos em uma wiki curada por LLM, com chat que cita a fonte de cada resposta e fallback de busca vetorial (RAG).",
    tags: ["Python", "FastAPI", "ChromaDB", "React", "TypeScript"],
  },
];
