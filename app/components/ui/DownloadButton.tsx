import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";

export type DownloadState = "idle" | "loading" | "success" | "error";

type DownloadButtonProps = {
  href: string;
  labels: Record<DownloadState, string>;
};

const RESET_AFTER = { success: 2000, error: 2500 } as const;
const MIN_LOADING = 600;

const spring = { type: "spring", bounce: 0, duration: 0.4 } as const;

const fileName = (href: string) => href.split(/[?#]/)[0].split("/").pop() || "cv.pdf";

const isSameOrigin = (href: string) =>
  new URL(href, window.location.href).origin === window.location.origin;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function DownloadButton({ href, labels }: DownloadButtonProps) {
  const [state, setState] = useState<DownloadState>("idle");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (state !== "success" && state !== "error") return;
    const timer = setTimeout(() => setState("idle"), RESET_AFTER[state]);
    return () => clearTimeout(timer);
  }, [state]);

  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (href && !isSameOrigin(href)) return;
    event.preventDefault();
    if (state === "loading") return;
    setState("loading");

    try {
      if (!href) throw new Error("CV não definido");
      const [response] = await Promise.all([fetch(href), wait(MIN_LOADING)]);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName(href);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setState("success");
    } catch {
      setState("error");
    }
  }

  const fade = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: 8, filter: "blur(2px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -8, filter: "blur(2px)" },
      };

  return (
    <>
      <motion.a
        href={href}
        download
        onClick={handleClick}
        data-sk
        aria-busy={state === "loading"}
        layout={!reduceMotion}
        transition={{ layout: spring, x: { duration: 0.4, ease: "easeInOut" } }}
        animate={state === "error" && !reduceMotion ? { x: [0, -4, 4, -3, 3, 0] } : { x: 0 }}
        style={{ borderRadius: 999 }}
        className="inline-flex min-h-[42px] items-center gap-2 overflow-hidden border-[0.667px] border-line bg-ink px-[18px] text-caption-sm font-medium text-on-dark-1 md:min-h-11 md:gap-2.5 md:border-0 md:px-[22px] md:text-body-sm md:leading-normal"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={state} layout="position" transition={spring} {...fade}>
            {labels[state]}
          </motion.span>
        </AnimatePresence>

        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={state}
            layout="position"
            transition={spring}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="flex size-3 shrink-0"
            aria-hidden="true"
          >
            <StateIcon state={state} reduceMotion={!!reduceMotion} />
          </motion.span>
        </AnimatePresence>
      </motion.a>
      <span className="sr-only" aria-live="polite">
        {state === "idle" ? "" : labels[state]}
      </span>
    </>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.37,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function StateIcon({ state, reduceMotion }: { state: DownloadState; reduceMotion: boolean }) {
  const draw = reduceMotion
    ? {}
    : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.35 } };

  switch (state) {
    case "idle":
      return <img src="/images/icons/download.svg" width={12} height={12} alt="" />;
    case "loading":
      return (
        <motion.svg
          width={12}
          height={12}
          viewBox="0 0 12 12"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ repeat: Infinity, ease: "linear", duration: 0.8 }}
        >
          <circle cx={6} cy={6} r={5} {...stroke} opacity={0.3} />
          <path d="M6 1a5 5 0 0 1 5 5" {...stroke} />
        </motion.svg>
      );
    case "success":
      return (
        <svg width={12} height={12} viewBox="0 0 12 12">
          <motion.path d="M1.5 6.5 4.5 9.5 10.5 2.5" {...stroke} {...draw} />
        </svg>
      );
    case "error":
      return (
        <svg width={12} height={12} viewBox="0 0 12 12">
          <motion.path d="M2 2 10 10" {...stroke} {...draw} />
          <motion.path d="M10 2 2 10" {...stroke} {...draw} />
        </svg>
      );
  }
}
