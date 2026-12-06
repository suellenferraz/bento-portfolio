type PillProps = {
  children: string;
};

export function Pill({ children }: PillProps) {
  return (
    <span
      data-sk
      className="inline-flex h-[28.33px] items-center rounded-pill border-[0.667px] border-line bg-white px-2.5 text-micro text-ink md:h-[29.33px] md:border md:px-[12.67px] md:text-pill"
    >
      {children}
    </span>
  );
}
