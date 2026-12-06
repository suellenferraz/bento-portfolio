type ExperienceItemProps = {
  period: string;
  role: string;
  roleLang?: "en";
  company: string;
  location: string;
  description: string;
};

export function ExperienceItem({
  period,
  role,
  roleLang,
  company,
  location,
  description,
}: ExperienceItemProps) {
  return (
    <article className="grid gap-2 border-b-[0.667px] border-line py-5 md:grid-cols-[170px_1fr] md:gap-x-8 md:gap-y-0 md:pt-7 md:pb-[28.67px]">
      <p data-sk className="text-micro font-medium md:pt-1.5 md:text-body md:leading-normal">
        {period}
      </p>
      <div>
        <h3 data-sk lang={roleLang} className="text-job-title">
          {role}
        </h3>
        <p data-sk className="mt-1.5 text-micro text-text-3 md:mt-2 md:text-body md:leading-normal">
          {company} · {location}
        </p>
        <p
          data-sk
          className="mt-[7px] max-w-160 text-micro text-text-2 md:mt-[11.67px] md:text-body"
        >
          {description}
        </p>
      </div>
    </article>
  );
}
