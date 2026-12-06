// Mude aqui o título da página, o menu e os textos dos botões.

export type SectionId =
  | "sobre"
  | "escolaridade"
  | "experiencias"
  | "projetos"
  | "publicacoes"
  | "habilidades"
  | "contato";

export const site = {
  seo: {
    title: "Suellen Ferraz | Engenheira de Software",
    description:
      "Engenheira de Software focada em IA: sistemas multiagentes, LLMs e aplicações full-stack. Projetos, publicações e experiências de Suellen Ferraz.",
    image: "/og-image.jpg",
    imageAlt: "Suellen Ferraz, Engenheira de Software · IA e sistemas multiagentes",
    url: "https://suellenferraz.com/",
  },
  nav: [
    { label: "Escolaridade", href: "#escolaridade" },
    { label: "Experiências", href: "#experiencias" },
    { label: "Publicações", href: "#publicacoes" },
    { label: "Contato", href: "#contato" },
  ],
  navLabel: "Seções",

  hero: {
    folderTab: "Sobre mim",
    intro: "Eu sou,",
    title: "Portfólio",
  },

  linkTiles: {
    linkedin: "LinkedIn",
    email: "E-mail",
    lattes: "Currículo Lattes",
    github: "GitHub",
  },

  sections: {
    education: "Escolaridade",
    certifications: "Certificações",
    experiences: "Experiências",
    projects: "Projetos",
    publications: "Publicações",
    skills: "Habilidades",
  },

  experiences: {
    current: "atual",
  },

  buttons: {
    downloadCv: "baixar CV",
    downloadCvStates: {
      loading: "baixando…",
      success: "CV baixado",
      error: "erro ao baixar",
    },
    sendEmail: "Enviar e-mail",
    linkedin: "LinkedIn",
  },

  footer: {
    rights: "Todos os direitos reservados.",
    designCredit: {
      prefix: "Design por",
      name: "Bianca Medeiros",
      href: "https://biancammedeiros.github.io/my-portfolio/",
    },
    links: { linkedin: "LinkedIn", github: "GitHub", lattes: "Currículo Lattes" },
  },

  a11y: {
    newTab: "(abre em nova aba)",
    techList: "Tecnologias",
  },
} as const;
