type SectionTitleProps = {
  id: string;
  tone?: "light" | "dark";
  children: string;
};

export function SectionTitle({ id, tone = "light", children }: SectionTitleProps) {
  const color = tone === "dark" ? "text-on-dark-4" : "text-text-5";
  return (
    <h2 id={id} data-sk className={`text-section-title italic ${color}`}>
      {children}
    </h2>
  );
}
