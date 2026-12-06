// Mude aqui as habilidades.

export type SkillGroup = {
  title: string;
  icon: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Linguagens",
    icon: "/images/icons/linguagens.svg",
    items: ["Python", "TypeScript", "Java"],
  },
  {
    title: "Frameworks e Bibliotecas",
    icon: "/images/icons/frameworks.svg",
    items: ["FastAPI", "Angular", "React", "Spring Boot"],
  },
  {
    title: "IA e Agentes",
    icon: "/images/icons/ia.svg",
    items: ["OpenAI", "Google Gemini", "Agno", "LangChain", "LangGraph", "MCP", "SDD", "LLMs"],
  },
];
