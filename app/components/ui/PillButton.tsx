import { site } from "~/data/site";

type PillButtonProps = {
  href: string;
  label: string;
  variant?: "dark" | "light";
  size?: "sm" | "md";
  icon?: {
    src: string;
    width: number;
    height: number;
    position?: "start" | "end";
    className?: string;
  };
  external?: boolean;
  download?: boolean;
};

const variantClasses = {
  dark: "border-[0.667px] border-line bg-ink text-on-dark-1 md:border-0",
  light: "border-[0.667px] border-line bg-white text-ink md:min-h-[49.33px] md:border",
};

const sizeClasses = {
  sm: "min-h-[42px] px-[18px] text-caption-sm md:min-h-11 md:px-[22px] md:text-body-sm",
  md: "min-h-[42px] px-[18px] text-caption-sm md:min-h-12 md:px-6 md:text-body",
};

export function PillButton({
  href,
  label,
  variant = "dark",
  size = "md",
  icon,
  external = false,
  download = false,
}: PillButtonProps) {
  const iconEl = icon && (
    <img
      src={icon.src}
      width={icon.width}
      height={icon.height}
      alt=""
      className={`shrink-0 ${icon.className ?? ""}`}
    />
  );
  const iconAtEnd = icon?.position === "end";

  return (
    <a
      href={href}
      download={download || undefined}
      data-sk
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-2 rounded-pill leading-normal font-medium md:gap-2.5 ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {!iconAtEnd && iconEl}
      <span>
        {label}
        {external && (
          <>
            {" "}
            <span className="sr-only">{site.a11y.newTab}</span>
          </>
        )}
      </span>
      {iconAtEnd && iconEl}
    </a>
  );
}
