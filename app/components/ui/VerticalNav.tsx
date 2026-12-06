import { usePreviewHover } from "./CursorPreview";

type NavItem = { label: string; href: `#${string}` };

type VerticalNavProps = {
  label: string;
  items: readonly NavItem[];
};

export function VerticalNav({ label, items }: VerticalNavProps) {
  return (
    <nav aria-label={label} className="h-full">
      <ul className="-m-1.5 flex gap-2 overflow-x-auto p-1.5 [scrollbar-width:none] xl:m-0 xl:h-full xl:flex-col-reverse xl:justify-start xl:gap-11 xl:overflow-visible xl:p-0 xl:pb-[46px]">
        {items.map((item) => (
          <NavLink key={item.href} {...item} />
        ))}
      </ul>
    </nav>
  );
}

function NavLink({ label, href }: NavItem) {
  const hover = usePreviewHover({ section: href.slice(1) });
  return (
    <li {...hover} className="shrink-0">
      <a
        href={href}
        data-sk
        className="block rounded-pill border-[0.667px] border-line px-3.5 pt-[11px] pb-[9px] text-caption-sm font-medium whitespace-nowrap text-ink md:text-pill xl:rotate-180 xl:rounded-none xl:border-0 xl:p-0 xl:text-nav xl:[writing-mode:vertical-rl]"
      >
        {label}
      </a>
    </li>
  );
}
