import { InfoCard } from "~/components/ui/InfoCard";
import { Reveal } from "~/components/ui/Reveal";
import { Section } from "~/components/ui/Section";
import type { Certification, Education as EducationItem } from "~/data/education";
import { site } from "~/data/site";

type EducationProps = {
  education: EducationItem[];
  certifications: Certification[];
};

// Mude a escolaridade e as certificações em app/data/education.ts
export function Education({ education, certifications }: EducationProps) {
  return (
    <Section id="escolaridade" labelledBy="escolaridade-titulo">
      <h2 id="escolaridade-titulo" className="sr-only">
        {site.sections.education}
      </h2>

      <div className="grid gap-2 md:grid-cols-2 md:gap-3.5 xl:grid-cols-3">
        {education.map((item, i) => (
          <Reveal key={item.title} index={i} className="grid">
            <InfoCard title={item.title}>
              <div className="mt-[13px] flex flex-col gap-[5px] text-micro md:mt-0 md:gap-[5.4px] md:text-body-sm md:leading-[18.9px]">
                <p data-sk className="font-bold">
                  {item.period} · {item.institution}
                </p>
                <p data-sk className="leading-[1.45] text-text-3 md:leading-[18.9px]">
                  {item.description}
                </p>
              </div>
            </InfoCard>
          </Reveal>
        ))}

        <Reveal index={education.length} className="grid md:col-span-2 xl:col-span-1">
          <InfoCard title={site.sections.certifications} variant="dark">
            <ul className="flex flex-col gap-[5px] text-micro leading-[1.45] text-on-dark-2 md:gap-[5.4px] md:text-body-sm md:leading-[18.9px]">
              {certifications.map((cert) => (
                <li key={cert.name} data-sk>
                  {cert.name} <br className="hidden md:inline" />
                  {cert.issuer} · {cert.year}
                </li>
              ))}
            </ul>
          </InfoCard>
        </Reveal>
      </div>
    </Section>
  );
}
