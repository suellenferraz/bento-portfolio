import type { Route } from "./+types/home";
import { Contact } from "~/components/sections/Contact";
import { Education } from "~/components/sections/Education";
import { Experiences } from "~/components/sections/Experiences";
import { Hero } from "~/components/sections/Hero";
import { Projects } from "~/components/sections/Projects";
import { Skills } from "~/components/sections/Skills";
import { CursorPreviewProvider } from "~/components/ui/CursorPreview";
import { certifications, education } from "~/data/education";
import { experiences } from "~/data/experiences";
import { profile } from "~/data/profile";
import { projects } from "~/data/projects";
import { publications } from "~/data/publications";
import { site } from "~/data/site";
import { skills } from "~/data/skills";

export function meta(): Route.MetaDescriptors {
  const { title, description, image, imageAlt, url } = site.seo;
  const imageUrl = url ? new URL(image, url).href : image;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    ...(url
      ? [
          { property: "og:url", content: url },
          { tagName: "link", rel: "canonical", href: url },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function loader() {
  return {
    profile,
    education,
    certifications,
    experiences,
    projects,
    publications,
    skills,
    year: new Date().getFullYear(),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { profile, education, certifications, experiences, projects, publications, skills, year } =
    loaderData;
  return (
    <CursorPreviewProvider>
      <main className="flex flex-col gap-3 px-3 pt-4 pb-8 md:gap-6 md:px-5 md:pt-8 md:pb-12 xl:gap-8 xl:pt-12 xl:pb-16">
        <Hero profile={profile} />
        <Education education={education} certifications={certifications} />
        <Experiences experiences={experiences} cvHref={profile.links.cv} />
        <Projects projects={projects} publications={publications} />
        <Skills skills={skills} />
        <Contact profile={profile} year={year} />
      </main>
    </CursorPreviewProvider>
  );
}
