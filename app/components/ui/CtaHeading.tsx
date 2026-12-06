import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";

type CtaHeadingProps = {
  id: string;
  text: string;
  highlight: string;
  breakAfter: string;
};

type Segment = { text: string; highlighted: boolean };

export function splitCta(text: string, highlight: string, breakAfter: string): Segment[][] {
  const breakAt = text.indexOf(breakAfter);
  const lineEnd = breakAt < 0 ? text.length : breakAt + breakAfter.length;
  const secondStart =
    lineEnd + (text.slice(lineEnd).length - text.slice(lineEnd).trimStart().length);
  const ranges: [number, number][] = [[0, lineEnd]];
  if (secondStart < text.length) ranges.push([secondStart, text.length]);

  const hStart = text.indexOf(highlight);
  const hEnd = hStart < 0 ? -1 : hStart + highlight.length;

  return ranges.map(([start, end]) => {
    const cuts = [
      start,
      Math.min(Math.max(hStart, start), end),
      Math.min(Math.max(hEnd, start), end),
      end,
    ];
    return [0, 1, 2]
      .map((i) => ({ text: text.slice(cuts[i], cuts[i + 1]), highlighted: i === 1 }))
      .filter((segment) => segment.text.length > 0);
  });
}

export function CtaHeading({ id, text, highlight, breakAfter }: CtaHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const enabled = useMotionEnabled();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 85%"] });
  const fromLeft = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);
  const fromRight = useTransform(scrollYProgress, [0, 1], ["18%", "0%"]);
  const offsets: MotionValue<string>[] = [fromLeft, fromRight];

  return (
    <h2
      ref={ref}
      id={id}
      aria-label={text}
      data-sk
      className="text-cta leading-[1.02] md:max-w-[60%] md:leading-[1.08] xl:max-w-[727px]"
    >
      {splitCta(text, highlight, breakAfter).map((segments, line) => (
        <motion.span
          key={line}
          className="block"
          style={enabled ? { x: offsets[line] } : undefined}
        >
          {segments.map((segment, i) =>
            segment.highlighted ? (
              <span key={i} className="text-accent-muted">
                {segment.text}
              </span>
            ) : (
              segment.text
            ),
          )}
        </motion.span>
      ))}
    </h2>
  );
}
