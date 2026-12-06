# Conteúdo

Todo o texto do site vive em `app/data/`. Os componentes só recebem esses dados. Trocar o conteúdo não exige mexer no layout.

A quantidade de itens pode variar (3 ou 5 experiências, por exemplo). Cada item usa o mesmo card. O texto é em português.

| O que mudar | Arquivo |
|---|---|
| Nome, foto, números, links, frase de contato | `app/data/profile.ts` |
| Escolaridade e certificações | `app/data/education.ts` |
| Experiências | `app/data/experiences.ts` |
| Projetos | `app/data/projects.ts` |
| Publicações | `app/data/publications.ts` |
| Habilidades | `app/data/skills.ts` |
| Título da página, menu, botões, rodapé | `app/data/site.ts` |

O jeito mais curto é chamar `/bento` no assistente. O passo a passo está na [wiki](../wiki/como-usar.md).

## Modelo de dados

```ts
// app/data/profile.ts
export type Profile = {
  name: { first: string; last: string };
  tagline: string;
  photo: { src: string; alt: string };
  stats: { value: string; label: string; href: `#${string}` }[]; // 3 itens
  links: {
    linkedin: string;
    github: string;
    lattes: string;
    email: string;
    cv: string; // PDF em public/, ex. /cv.pdf
  };
  techLogos: { name: string; src: string; size?: number }[];
  cta: { text: string; highlight: string; breakAfter: string };
  // highlight e breakAfter são trechos de text
};

// app/data/education.ts
export type Education = {
  title: string;
  period: string; // "2022 — 2027"
  institution: string;
  description: string;
};
export type Certification = { name: string; issuer: string; year: number };

// app/data/experiences.ts
export type Experience = {
  role: string;
  roleLang?: "en";
  company: string;
  location: string;
  start: string; // "2023"
  end?: string;  // ausente = "atual"
  description: string;
};

// app/data/projects.ts
export type Project = {
  slug: string;
  title: string; // 2 ou 3 palavras; o card mostra em minúsculas
  summary: string;
  href: string;
  stack?: string[];
  year?: number;
  preview?: string;
};

// app/data/publications.ts
export type Publication = {
  title: string;     // curto, o que aparece no card
  fullTitle: string; // título original, só para leitor de tela
  summary: string;
  venue: string;
  year: number;
  href: string;
  preview?: string;
};

// app/data/skills.ts
export type SkillGroup = {
  title: string;
  icon: string;
  items: string[];
};
```

## Regras

- Antes de publicar, troque o nome, a foto, os links e os textos de exemplo.
- Datas no formato "2023 — atual" (travessão com espaços).
- Título de projeto com 2 ou 3 palavras. O card usa fonte grande.
- Resumo de card até cerca de 120 caracteres. Descrição de experiência até cerca de 200.
- O hero tem 3 números. Eles precisam bater com o que está listado no site.
- O crédito "Design por Bianca Medeiros" permanece no rodapé.
