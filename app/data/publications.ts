// Mude aqui as publicações.

export type Publication = {
  title: string;
  fullTitle: string;
  summary: string;
  venue: string;
  year: number;
  href: string;
  preview?: string;
};

export const publications: Publication[] = [
  {
    title: "apoio ao aluno",
    fullTitle: "Web-Based Educational Platform with Chatbot Support Strategies to Engage Students",
    summary: "Plataforma web com e-book e chatbot de IA para engajar alunos de programação.",
    venue: "ICERI 2026 · pôster",
    year: 2026,
    href: "https://lnkd.in/p/exi4juGq",
    preview: "/images/publicacoes/iceri-2026.webp",
  },
  {
    title: "agentes têxteis",
    fullTitle:
      "Implementation of an Orchestrated Multi-agent System for PPCP in Textile MSMEs: A Prompt Engineering Approach",
    summary: "Sistema multiagente orquestrado para o PCP de pequenas indústrias têxteis.",
    venue: "ICCSA 2026 · Springer LNCS",
    year: 2026,
    href: "https://doi.org/10.1007/978-3-032-30488-9_10",
    preview: "/images/publicacoes/iccsa-2026.webp",
  },
  {
    title: "laudos clínicos",
    fullTitle:
      "Automated Quantitative MRI Reporting with Segmentation-Enhanced Multimodal Large Language Models",
    summary: "Laudos de ressonância magnética gerados por IA multimodal (LLaVA-Med).",
    venue: "ISMRM 2026 · oral",
    year: 2026,
    href: "https://echo.ismrm.org/p/ISMRM2026/608-02-002",
    preview: "/images/publicacoes/ismrm-2026.webp",
  },
  {
    title: "estudo da molly",
    fullTitle: "Evaluating Molly as a Pedagogical Chatbot in Programming Courses",
    summary: "Avaliação da Molly, chatbot pedagógico de programação, com 76 alunos da UFRN.",
    venue: "CoBICET 2025 · resumo",
    year: 2025,
    href: "https://doi.org/10.29327/27640582.1198376",
    preview: "/images/publicacoes/cobicet-2025.webp",
  },
];
