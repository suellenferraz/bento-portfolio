import { ExperienceItem } from "~/components/ui/ExperienceItem";
import { DownloadButton } from "~/components/ui/DownloadButton";
import { Reveal } from "~/components/ui/Reveal";
import { ScrollHighlightList } from "~/components/ui/ScrollHighlightList";
import { Section } from "~/components/ui/Section";
import { SectionTitle } from "~/components/ui/SectionTitle";
import type { Experience } from "~/data/experiences";
import { site } from "~/data/site";

type ExperiencesProps = {
  experiences: Experience[];
  cvHref: string;
};

// Mude as experiências em app/data/experiences.ts
export function Experiences({ experiences, cvHref }: ExperiencesProps) {
  return (
    <Section
      id="experiencias"
      labelledBy="experiencias-titulo"
      className="flex flex-col gap-4.5 md:gap-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-y-4 md:items-end">
        <Reveal>
          <SectionTitle id="experiencias-titulo">{site.sections.experiences}</SectionTitle>
        </Reveal>
        <DownloadButton
          href={cvHref}
          labels={{ idle: site.buttons.downloadCv, ...site.buttons.downloadCvStates }}
        />
      </div>

      <ScrollHighlightList className="border-t-[0.667px] border-ink md:border-t-[1.333px] md:pt-[1.333px]">
        {experiences.map((exp) => (
          <ExperienceItem
            key={`${exp.role}-${exp.start}`}
            period={
              exp.end === exp.start
                ? exp.start
                : `${exp.start} — ${exp.end ?? site.experiences.current}`
            }
            role={exp.role}
            roleLang={exp.roleLang}
            company={exp.company}
            location={exp.location}
            description={exp.description}
          />
        ))}
      </ScrollHighlightList>
    </Section>
  );
}
