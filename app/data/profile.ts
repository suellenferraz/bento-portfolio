// Mude aqui nome, foto, números, links e a frase de contato.

export type Profile = {
  name: { first: string; last: string };
  tagline: string;
  photo: { src: string; alt: string };
  stats: { value: string; label: string; href: `#${string}` }[];
  links: {
    linkedin: string;
    github: string;
    lattes: string;
    email: string;
    cv: string;
  };
  techLogos: { name: string; src: string; size?: number }[];
  cta: { text: string; highlight: string; breakAfter: string };
};

export const profile: Profile = {
  name: { first: "Suellen", last: "Ferraz" },

  tagline: "Engenheira de Software",

  photo: { src: "/images/foto-suellen.webp", alt: "Foto de Suellen Ferraz" },

  stats: [
    { value: "+2", label: "Anos de experiência", href: "#experiencias" },
    { value: "+6", label: "Projetos com IA", href: "#experiencias" },
    { value: "+5", label: "Publicações e congressos", href: "#publicacoes" },
  ],

  links: {
    linkedin: "https://www.linkedin.com/in/suellen-rayssa-barbosa-ferraz/",
    github: "https://github.com/suellenferraz",
    lattes: "https://lattes.cnpq.br/0381481084755611",
    email: "suellenrbferraz@gmail.com",
    cv: "/cv-suellen-ferraz.pdf",
  },

  techLogos: [
    { name: "Python", src: "/images/tech/python.png", size: 65 },
    { name: "TypeScript", src: "/images/tech/typescript.svg" },
    { name: "React", src: "/images/tech/react.png" },
    { name: "Angular", src: "/images/tech/angular.svg" },
    { name: "Java e Spring Boot", src: "/images/tech/spring-boot.svg" },
  ],

  cta: {
    text: "Vamos conversar sobre o seu próximo projeto com IA?",
    highlight: "sobre o seu próximo",
    breakAfter: "Vamos conversar sobre o",
  },
};
