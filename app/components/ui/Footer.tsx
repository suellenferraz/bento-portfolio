import { site } from "~/data/site";

type FooterProps = {
  year: number;
  name: string;
  rights: string;
  credit: { prefix: string; name: string; href: string };
  links: { label: string; href: string }[];
};

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Footer({ year, name, rights, credit, links }: FooterProps) {
  return (
    <footer className="flex flex-col items-start gap-2.5 border-t-[0.667px] border-line-soft pt-4 text-tiny md:flex-row md:flex-wrap md:justify-between md:gap-y-3 md:pt-[22px] md:text-body-sm md:leading-[17px]">
      <p data-sk className="text-text-4">
        © {year} {name}. {rights} <br className="md:hidden" />
        {credit.prefix}{" "}
        <a href={credit.href} {...newTab} className="underline">
          {credit.name}. <span className="sr-only">{site.a11y.newTab}</span>
        </a>
      </p>

      <ul className="flex gap-0.5 md:gap-2.5">
        {links.map((link, i) => (
          <li key={link.label} className="flex gap-0.5 md:gap-2.5">
            {i > 0 && (
              <span aria-hidden="true" data-sk className="text-text-4">
                /
              </span>
            )}
            <a href={link.href} {...newTab} data-sk className="text-text-4 md:text-ink">
              {link.label} <span className="sr-only">{site.a11y.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
