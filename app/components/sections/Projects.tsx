import { usePreviewHover } from "~/components/ui/CursorPreview";
import { ProjectCard } from "~/components/ui/ProjectCard";
import { Reveal } from "~/components/ui/Reveal";
import { Section } from "~/components/ui/Section";
import { SectionTitle } from "~/components/ui/SectionTitle";
import type { Project } from "~/data/projects";
import type { Publication } from "~/data/publications";
import { site } from "~/data/site";

type ProjectsProps = {
  projects: Project[];
  publications: Publication[];
};

type CardItem = {
  key: string;
  title: string;
  fullTitle?: string;
  summary: string;
  href: string;
  preview?: string;
};

function CardGrid({ items }: { items: CardItem[] }) {
  return (
    <ul className="-my-1.5 -ml-1.5 flex snap-x snap-mandatory scroll-pl-1.5 gap-2 overflow-x-auto py-1.5 pr-5 pl-1.5 [scrollbar-width:none] md:m-0 md:grid md:grid-cols-2 md:items-start md:gap-3.5 md:overflow-visible md:p-0 xl:grid-cols-4">
      {items.map(({ key, ...card }, i) => (
        <CardItemView key={key} index={i} {...card} />
      ))}
    </ul>
  );
}

function CardItemView({ index, preview, ...card }: Omit<CardItem, "key"> & { index: number }) {
  const hover = usePreviewHover(preview ? { image: preview } : undefined);
  return (
    <li {...hover} className="w-[280px] shrink-0 snap-start md:w-auto">
      <Reveal index={index} amount={0} className="h-full md:h-auto">
        <ProjectCard {...card} />
      </Reveal>
    </li>
  );
}

// Mude os projetos em app/data/projects.ts e as publicações em app/data/publications.ts
export function Projects({ projects, publications }: ProjectsProps) {
  return (
    <Section
      id="projetos"
      labelledBy="projetos-titulo"
      tone="night"
      padding="py-6 pl-5 md:px-10 md:py-12 xl:px-20 xl:py-18"
      className="flex flex-col gap-3.5 md:gap-7"
    >
      <Reveal>
        <SectionTitle id="projetos-titulo" tone="dark">
          {site.sections.projects}
        </SectionTitle>
      </Reveal>
      <CardGrid
        items={projects.map(({ slug, title, summary, href, preview }) => ({
          key: slug,
          title,
          summary,
          href,
          preview,
        }))}
      />

      <section
        id="publicacoes"
        aria-labelledby="publicacoes-titulo"
        className="mt-6 flex flex-col gap-3.5 md:mt-7 md:gap-7"
      >
        <Reveal>
          <SectionTitle id="publicacoes-titulo" tone="dark">
            {site.sections.publications}
          </SectionTitle>
        </Reveal>
        <CardGrid
          items={publications.map(({ title, fullTitle, summary, venue, href, preview }) => ({
            key: title,
            title,
            fullTitle,
            summary: `${summary} ${venue}.`,
            href,
            preview,
          }))}
        />
      </section>
    </Section>
  );
}
