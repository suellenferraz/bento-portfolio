import { Pill } from "./Pill";

type SkillGroupProps = {
  title: string;
  icon: string;
  items: string[];
};

export function SkillGroup({ title, icon, items }: SkillGroupProps) {
  return (
    <div className="flex flex-col gap-2 md:gap-3">
      <img src={icon} width={26} height={26} alt="" className="size-[22px] md:size-[26px]" />
      <h3 data-sk className="text-body font-bold md:text-label">
        {title}
      </h3>
      <ul className="mt-0.5 flex flex-wrap gap-1.5 md:mt-0 md:gap-2">
        {items.map((item) => (
          <li key={item}>
            <Pill>{item}</Pill>
          </li>
        ))}
      </ul>
    </div>
  );
}
