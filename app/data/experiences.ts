// Mude aqui as experiências.

export type Experience = {
  role: string;
  roleLang?: "en";
  company: string;
  location: string;
  start: string;
  end?: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    role: "Research Fellow in Artificial Intelligence (FRH – Level I)",
    roleLang: "en",
    company: "CNPq, Conselho Nacional de Desenvolvimento Científico e Tecnológico",
    location: "Natal · Remoto",
    start: "2025",
    description:
      "Sistema multiagente orquestrado para o planejamento e controle da produção de pequenas indústrias têxteis, em FastAPI, LangChain, LangGraph e API da OpenAI.",
  },
  {
    role: "Full-stack Developer",
    roleLang: "en",
    company: "AGIR, Agência de Inovação da UFRN",
    location: "Natal · Remoto",
    start: "2025",
    description:
      "Desenvolvo e mantenho aplicações para os processos da agência em Angular, Spring Boot, FastAPI, Vue e Nuxt, além de dashboards e automações. Também cuido da infraestrutura e dos processos de TI da agência.",
  },
  {
    role: "AI Developer",
    roleLang: "en",
    company: "Instituto Metrópole Digital (IMD/UFRN)",
    location: "Natal · Remoto",
    start: "2025",
    description:
      "Projetos de P&D com empresas de tecnologia, sob NDA. Desenvolvo aplicações em Angular, Spring Boot, FastAPI, Agno, LangChain, LangGraph e API da OpenAI.",
  },
  {
    role: "Research Intern",
    roleLang: "en",
    company: "Quantitative Bio-Imaging Lab (QBI)",
    location: "Faro, Portugal",
    start: "2025",
    end: "2025",
    description:
      "Desenvolvi uma aplicação web que gera laudos quantitativos de ressonância magnética com o LLaVA-Med, resultando em apresentações orais no ISMRM 2026 e no ISMRM Iberian 2026.",
  },
  {
    role: "Full-stack Developer",
    roleLang: "en",
    company: "Escola de Ciências e Tecnologia (ECT/UFRN)",
    location: "Projeto de pesquisa",
    start: "2024",
    end: "2025",
    description:
      "Desenvolvi um chatbot pedagógico para a disciplina de Linguagens de Programação em Next.js, FastAPI, Supabase e API do Gemini, com técnicas de engenharia de prompt. Usado por 76 alunos, com 80,2% de satisfação.",
  },
];
