import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";

type RevealProps = {
  children: ReactNode;
  index?: number;
  amount?: number;
  className?: string;
};

const hidden = { opacity: 0, y: 24 };
const visible = { opacity: 1, y: 0 };

export function Reveal({ children, index = 0, amount = 0.25, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMotionEnabled();
  const inView = useInView(ref, { once: true, amount });
  const show = !enabled || inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={show ? visible : hidden}
      transition={
        show ? { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 } : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
}
