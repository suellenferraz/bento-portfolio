import type { CSSProperties } from "react";
import { site } from "~/data/site";

type LinkVariant = "link-dark" | "link-light" | "link-gray";

type BentoTileProps =
  | {
      variant: LinkVariant;
      href: string;
      label: string;
      icon: string;
      external?: boolean;
    }
  | {
      variant: "stat";
      href: `#${string}`;
      value: string;
      label: string;
    }
  | {
      variant: "tech";
      label: string;
      logos: readonly { name: string; src: string; size?: number }[];
      className?: string;
    };

const tileBase =
  "h-[112px] rounded-card border-[0.667px] border-ink md:h-[170px] md:rounded-tile md:border";

const linkVariantClasses: Record<LinkVariant, string> = {
  "link-dark": "bg-ink text-on-dark-1 md:border-on-dark-1",
  "link-light": "text-ink",
  "link-gray": "text-ink md:rounded-tile-gray md:bg-tile",
};

export function BentoTile(props: BentoTileProps) {
  if (props.variant === "tech") {
    return (
      // eslint-disable-next-line jsx-a11y/no-redundant-roles
      <ul
        role="list"
        aria-label={props.label}
        className={`flex h-auto min-h-[112px] flex-wrap content-center items-center justify-center gap-4 overflow-hidden rounded-card border-[0.667px] border-ink bg-tile px-5 py-[26px] md:h-[170px] md:gap-2.5 md:rounded-tile-gray md:border md:px-[30px] md:py-[19px] ${props.className ?? ""}`}
      >
        {props.logos.map((logo) => {
          const size = logo.size ?? 50;
          return (
            <li key={logo.name} data-sk className="flex">
              <img
                src={logo.src}
                width={size}
                height={size}
                alt={logo.name}
                style={{ "--logo-size": `${size}px` } as CSSProperties}
                className="size-[27px] md:size-[calc(var(--logo-size)*0.8)] xl:size-(--logo-size)"
              />
            </li>
          );
        })}
      </ul>
    );
  }

  if (props.variant === "stat") {
    return (
      <a
        href={props.href}
        data-sk
        className={`relative flex flex-col justify-center p-4 text-ink md:px-[25.33px] md:py-[23.33px] ${tileBase}`}
      >
        <span className="text-stat">{props.value}</span>{" "}
        <span className="mt-[5px] text-tile-label leading-[1.2] md:mt-0 md:leading-normal">
          {props.label}
        </span>
        <img
          src="/images/icons/seta.svg"
          width={14}
          height={14}
          alt=""
          className="absolute top-[13px] right-[14.33px] size-[9px] md:top-[18.33px] md:right-[18.57px] md:size-[14px]"
        />
      </a>
    );
  }

  return (
    <a
      href={props.href}
      data-sk
      {...(props.external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`flex flex-col items-center justify-center gap-2 p-4 md:gap-3 md:p-[23.33px] ${tileBase} ${linkVariantClasses[props.variant]}`}
    >
      <img src={props.icon} width={40} height={40} alt="" className="size-[27px] md:size-10" />
      <span className="text-center text-tile-label leading-[1.5] whitespace-nowrap md:leading-normal">
        {props.label}
        {props.external && (
          <>
            {" "}
            <span className="sr-only">{site.a11y.newTab}</span>
          </>
        )}
      </span>
    </a>
  );
}
