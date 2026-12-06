import { AboutFolder } from "~/components/ui/AboutFolder";
import { BentoTile } from "~/components/ui/BentoTile";
import { Bobble } from "~/components/ui/Bobble";
import { Section } from "~/components/ui/Section";
import { VerticalNav } from "~/components/ui/VerticalNav";
import type { Profile } from "~/data/profile";
import { site } from "~/data/site";

type HeroProps = {
  profile: Profile;
};

// Mude nome, foto, números e links em app/data/profile.ts
export function Hero({ profile }: HeroProps) {
  return (
    <Section
      id="sobre"
      labelledBy="portfolio-titulo"
      padding="px-5 pt-11.5 pb-6 md:px-10 md:pt-11 md:pb-10 xl:px-12 xl:pb-12"
      className="shadow-section"
    >
      <div className="flex flex-col xl:grid xl:grid-cols-[1fr_1.3fr] xl:items-start xl:gap-10">
        <div className="contents xl:flex xl:h-176 xl:gap-4.5">
          <div className="order-2 mt-4 md:mt-6 xl:order-none xl:mt-0">
            <VerticalNav label={site.navLabel} items={site.nav} />
          </div>
          <div className="order-3 mt-4.5 flex md:mt-8 xl:order-none xl:mt-0 xl:flex-1">
            <AboutFolder
              tabLabel={site.hero.folderTab}
              intro={site.hero.intro}
              name={profile.name}
              tagline={profile.tagline}
              photo={profile.photo}
            />
          </div>
        </div>

        <div className="contents xl:flex xl:flex-col xl:gap-8 xl:pb-7.25">
          <h2
            id="portfolio-titulo"
            data-sk
            className="relative order-1 text-display xl:order-none xl:self-start xl:pr-10"
          >
            {site.hero.title}
            <span
              aria-hidden="true"
              className="absolute top-0 right-0 size-4 border-t-[2.667px] border-r-[2.667px] border-ink md:size-6 md:border-t-4 md:border-r-4 xl:top-1 xl:size-7 xl:border-t-6 xl:border-r-6"
            />
          </h2>

          <div className="order-4 mt-3 grid grid-cols-2 gap-2 md:mt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)] md:gap-x-6 md:gap-y-[21.5px] xl:order-none xl:mt-0">
            <Bobble className="col-span-2">
              <BentoTile variant="tech" label={site.a11y.techList} logos={profile.techLogos} />
            </Bobble>
            <Bobble className="order-1 md:order-none">
              <BentoTile variant="stat" {...profile.stats[0]} />
            </Bobble>

            <Bobble className="order-4 md:order-none">
              <BentoTile
                variant="link-dark"
                href={profile.links.linkedin}
                label={site.linkTiles.linkedin}
                icon="/images/icons/linkedin.png"
                external
              />
            </Bobble>
            <Bobble className="order-6 md:order-none">
              <BentoTile
                variant="link-gray"
                href={`mailto:${profile.links.email}`}
                label={site.linkTiles.email}
                icon="/images/icons/mail.svg"
              />
            </Bobble>
            <Bobble className="order-2 md:order-none">
              <BentoTile variant="stat" {...profile.stats[1]} />
            </Bobble>

            <Bobble className="order-7 md:order-none">
              <BentoTile
                variant="link-light"
                href={profile.links.lattes}
                label={site.linkTiles.lattes}
                icon="/images/icons/menu-book.svg"
                external
              />
            </Bobble>
            <Bobble className="order-5 md:order-none">
              <BentoTile
                variant="link-dark"
                href={profile.links.github}
                label={site.linkTiles.github}
                icon="/images/icons/github.png"
                external
              />
            </Bobble>
            <Bobble className="order-3 md:order-none">
              <BentoTile variant="stat" {...profile.stats[2]} />
            </Bobble>
          </div>
        </div>
      </div>
    </Section>
  );
}
