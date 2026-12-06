import type { ReactNode } from "react";
import type { SectionId } from "~/data/site";

type SectionTone = "surface" | "white" | "night";

const toneClasses: Record<SectionTone, string> = {
  surface: "bg-surface text-ink",
  white: "bg-white text-ink",
  night: "bg-night text-on-dark-1",
};

type SectionProps = {
  id: SectionId;
  labelledBy: string;
  tone?: SectionTone;
  padding?: string;
  className?: string;
  children: ReactNode;
};

export function Section({
  id,
  labelledBy,
  tone = "surface",
  padding = "px-5 py-6 md:px-10 md:py-12 xl:px-20 xl:py-18",
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`mx-auto w-full max-w-330 rounded-section ${toneClasses[tone]} ${padding} ${className}`}
    >
      {children}
    </section>
  );
}
