import { motion, useInView } from "motion/react";
import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";

const CENTER_BAND = "-45% 0px -45% 0px";
const DIMMED_OPACITY = 0.35;

type ScrollHighlightListProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollHighlightList({ children, className }: ScrollHighlightListProps) {
  const enabled = useMotionEnabled();
  const [active, setActive] = useState<number | null>(null);

  const handleChange = useCallback(
    (index: number, inCenter: boolean) =>
      setActive((current) => (inCenter ? index : current === index ? null : current)),
    [],
  );

  return (
    <div className={className}>
      {Children.toArray(children).map((child, index) => (
        <HighlightItem
          key={isValidElement(child) ? child.key : index}
          index={index}
          dimmed={enabled && active !== null && active !== index}
          onChange={handleChange}
        >
          {child}
        </HighlightItem>
      ))}
    </div>
  );
}

type HighlightItemProps = {
  index: number;
  dimmed: boolean;
  onChange: (index: number, inCenter: boolean) => void;
  children: ReactNode;
};

function HighlightItem({ index, dimmed, onChange, children }: HighlightItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inCenter = useInView(ref, { margin: CENTER_BAND });

  useEffect(() => {
    onChange(index, inCenter);
  }, [index, inCenter, onChange]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{ opacity: dimmed ? DIMMED_OPACITY : 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
