import { CtaHeading } from "~/components/ui/CtaHeading";
import { Footer } from "~/components/ui/Footer";
import { PillButton } from "~/components/ui/PillButton";
import { RevealImage } from "~/components/ui/RevealImage";
import { Section } from "~/components/ui/Section";
import type { Profile } from "~/data/profile";
import { site } from "~/data/site";

type ContactProps = {
  profile: Profile;
  year: number;
};

// Mude a frase de contato e os links em app/data/profile.ts
export function Contact({ profile, year }: ContactProps) {
  const { cta, links } = profile;

  return (
    <Section
      id="contato"
      labelledBy="contato-titulo"
      padding="px-5 pt-6 pb-[18px] md:px-10 md:pt-16 md:pb-[31.67px] xl:px-20 xl:pt-[98.8px]"
      className="relative overflow-hidden"
    >
      <div className="relative z-10">
        <CtaHeading
          id="contato-titulo"
          text={cta.text}
          highlight={cta.highlight}
          breakAfter={cta.breakAfter}
        />

        <div className="mt-5 flex flex-col items-start gap-2 md:mt-[52.7px] md:flex-row md:items-stretch md:flex-wrap md:gap-3">
          <PillButton
            href={`mailto:${links.email}`}
            label={site.buttons.sendEmail}
            icon={{
              src: "/images/icons/envelope.svg",
              width: 16,
              height: 12,
              className: "h-[9px] w-3 md:h-3 md:w-4",
            }}
          />
          <PillButton
            href={links.linkedin}
            label={site.buttons.linkedin}
            variant="light"
            external
          />
        </div>
      </div>

      <div className="relative mt-10 md:mt-16 xl:mt-[142.5px]">
        <RevealImage
          src="/images/ilustracao-contato.webp"
          width={401}
          height={401}
          alt=""
          className="absolute -right-8 bottom-full w-[210px] rounded-card md:-right-8.5 md:w-[260px] xl:-right-18.5 xl:w-[401px]"
        />
        <Footer
          year={year}
          name={`${profile.name.first} ${profile.name.last}`}
          rights={site.footer.rights}
          credit={site.footer.designCredit}
          links={[
            { label: site.footer.links.linkedin, href: links.linkedin },
            { label: site.footer.links.github, href: links.github },
            { label: site.footer.links.lattes, href: links.lattes },
          ]}
        />
      </div>
    </Section>
  );
}
