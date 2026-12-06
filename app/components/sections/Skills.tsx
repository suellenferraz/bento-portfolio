import { Reveal } from "~/components/ui/Reveal";
import { Section } from "~/components/ui/Section";
import { SkillGroup as SkillGroupCard } from "~/components/ui/SkillGroup";
import { site } from "~/data/site";
import type { SkillGroup } from "~/data/skills";

type SkillsProps = {
  skills: SkillGroup[];
};

// Mude as habilidades em app/data/skills.ts
export function Skills({ skills }: SkillsProps) {
  return (
    <Section id="habilidades" labelledBy="habilidades-titulo" tone="white">
      <h2 id="habilidades-titulo" className="sr-only">
        {site.sections.skills}
      </h2>

      <div className="grid gap-[26px] md:grid-cols-3 md:gap-8">
        {skills.map((group, i) => (
          <Reveal key={group.title} index={i}>
            <SkillGroupCard {...group} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
