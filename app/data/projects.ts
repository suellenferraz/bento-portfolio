// Mude aqui os projetos.

export type Project = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  stack?: string[];
  year?: number;
  preview?: string;
};

export const projects: Project[] = [
  {
    slug: "aprendai",
    title: "aprendai offline",
    summary:
      "App Android de estudos para o ENEM com o Gemma 3 no aparelho, 100% offline. Top 10 no GO!RN 2025.",
    href: "https://lnkd.in/p/eBWFRxRt",
    stack: ["React Native", "Expo", "Gemma 3"],
    preview: "/images/projetos/aprendai.webp",
  },
  {
    slug: "chatbot-molly",
    title: "chatbot molly",
    summary:
      "Chatbot pedagógico com Gemini que responde com base no e-book da disciplina de programação.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7321561905318232065/",
    stack: ["Gemini API"],
    preview: "/images/publicacoes/cobicet-2025.webp",
  },
  {
    slug: "plano-ect",
    title: "plano ect",
    summary: "Planejador de grade da ECT/UFRN, com trilha por período e comparação entre ênfases.",
    href: "https://www.planoect.com.br/inicio",
    stack: ["Angular", "TypeScript", "SCSS", "Vercel"],
    preview: "/images/projetos/plano-ect.webp",
  },
  {
    slug: "painel-dengue",
    title: "painel dengue",
    summary: "Dashboard da dengue no Nordeste (2000–2025).",
    href: "https://observatorio-dengue-ne.vercel.app/",
    stack: ["SPA", "Neon"],
    preview: "/images/projetos/painel-dengue.webp",
  },
  {
    slug: "dengue-nordeste",
    title: "análise dengue",
    summary: "Análise exploratória da dengue no Nordeste (2000–2025).",
    href: "https://github.com/suellenferraz/Dengue-eda-northeast-brazil",
  },
];
