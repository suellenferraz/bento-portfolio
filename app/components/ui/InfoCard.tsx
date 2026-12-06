import type { ReactNode } from "react";

type InfoCardProps = {
  title: string;
  variant?: "light" | "dark";
  children: ReactNode;
};

const variantClasses = {
  light: "text-ink",
  dark: "bg-ink text-on-dark-1",
};

export function InfoCard({ title, variant = "light", children }: InfoCardProps) {
  return (
    <article
      className={`flex min-h-40 flex-col gap-[5px] rounded-xl border-[0.667px] border-ink p-[18px] md:min-h-0 md:gap-4 md:rounded-card md:border md:p-[25.33px] ${variantClasses[variant]}`}
    >
      <h3 data-sk className="text-card-title">
        {title}
      </h3>
      {children}
    </article>
  );
}
