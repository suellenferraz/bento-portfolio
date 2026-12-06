import { animate, motion, useMotionValue } from "motion/react";
import type { ReactNode } from "react";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";
import { usePointerVelocity } from "~/hooks/usePointerVelocity";

type BobbleProps = {
  children: ReactNode;
  className?: string;
};

const spring = { type: "spring", stiffness: 380, damping: 11, mass: 0.6 } as const;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function Bobble({ children, className }: BobbleProps) {
  const enabled = useMotionEnabled();
  const readVelocity = usePointerVelocity();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const scale = useMotionValue(1);

  function handleHoverStart() {
    if (!enabled) return;
    const { vx, vy } = readVelocity();
    const intensity = Math.min(Math.hypot(vx, vy) / 1500, 1);

    animate(x, 0, { ...spring, velocity: clamp(vx * 0.35, 500) });
    animate(y, 0, { ...spring, velocity: clamp(vy * 0.35, 500) });
    animate(rotate, 0, { ...spring, velocity: clamp(vx * 0.04, 90) });
    animate(scale, 1, { ...spring, velocity: 0.6 + intensity * 1.6 });
  }

  return (
    <motion.div
      className={className}
      style={{ x, y, rotate, scale }}
      onHoverStart={handleHoverStart}
    >
      {children}
    </motion.div>
  );
}
