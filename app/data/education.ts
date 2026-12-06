// Mude aqui a escolaridade e as certificações.

export type Education = {
  title: string;
  period: string;
  institution: string;
  description: string;
};

export type Certification = { name: string; issuer: string; year: number };

export const education: Education[] = [
  {
    title: "Engenharia de Computação",
    period: "2022 — 2027 (previsão)",
    institution: "UFRN",
    description:
      "Bacharelado em Ciências e Tecnologia com foco em Engenharia de Computação. Fui monitora de Pensamento Computacional (2026) e Química Geral (2023–2024) e conduzi um grupo de estudos para ingressantes (2023).",
  },
  {
    title: "Intercâmbio acadêmico",
    period: "2025",
    institution: "Universidade do Algarve",
    description:
      "Intercâmbio de 6 meses em Faro, Portugal. Participei do Clube de Programação, com sessões de resolução de problemas e aprendizado colaborativo.",
  },
];

export const certifications: Certification[] = [
  { name: "Manipulação de dados com pandas", issuer: "DataCamp", year: 2026 },
];
