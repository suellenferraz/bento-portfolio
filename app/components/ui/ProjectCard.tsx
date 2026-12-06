import { site } from "~/data/site";

type ProjectCardProps = {
  title: string;
  fullTitle?: string;
  summary: string;
  href: string;
};

export function ProjectCard({ title, fullTitle, summary, href }: ProjectCardProps) {
  const [first, ...rest] = title.split(" ");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative flex h-full min-h-[220px] flex-col gap-[22px] rounded-xl border-[0.667px] border-line-dark p-5 md:h-auto md:min-h-0 md:gap-6 md:rounded-card md:border md:p-[25.33px]"
    >
      <h3 data-sk className="text-project-title text-on-dark-1 lowercase md:leading-[0.92]">
        {first} {rest.length > 0 && <br />}
        {rest.join(" ")}
        {fullTitle && (
          <span lang="en" className="sr-only normal-case">
            {" "}
            ({fullTitle})
          </span>
        )}
      </h3>
      <p
        data-sk
        className="text-caption-sm leading-[1.45] text-on-dark-3 md:text-body-sm md:leading-[1.4]"
      >
        {summary} <span className="sr-only">{site.a11y.newTab}</span>
      </p>
      <img
        src="/images/icons/seta-clara.svg"
        width={14}
        height={14}
        alt=""
        className="absolute top-[13px] right-[14.33px] size-[9px] md:top-[22.34px] md:right-[21.5px] md:size-[14px]"
      />
    </a>
  );
}
