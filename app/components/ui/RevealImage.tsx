import { motion, useMotionTemplate, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";

type RevealImageProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  className?: string;
};

export function RevealImage({ src, width, height, alt, className = "" }: RevealImageProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const hiddenTop = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const clipPath = useMotionTemplate`inset(${hiddenTop}% 0% 0% 0%)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <span ref={ref} data-sk className={`flex overflow-hidden ${className}`}>
      <motion.img
        src={src}
        width={width}
        height={height}
        alt={alt}
        className="h-auto w-full"
        style={enabled ? { clipPath, scale } : undefined}
      />
    </span>
  );
}
