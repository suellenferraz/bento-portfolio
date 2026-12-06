import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useMotionEnabled } from "~/hooks/useMotionEnabled";

const WIDTH = 280;
const HEIGHT = 180;
const HIDE_DELAY = 100;
const EDGE = 8;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const follow = { stiffness: 350, damping: 32, mass: 0.6 };
const lean = { stiffness: 260, damping: 22 };

export type PreviewSource = { image: string } | { section: string };

const keyOf = (source: PreviewSource) =>
  "image" in source ? `image:${source.image}` : `section:${source.section}`;

type Show = (source: PreviewSource | null) => void;
const PreviewContext = createContext<Show | null>(null);

export function CursorPreviewProvider({ children }: { children: ReactNode }) {
  const [source, setSource] = useState<PreviewSource | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback<Show>((next) => {
    clearTimeout(hideTimer.current);
    if (next) setSource(next);
    else hideTimer.current = setTimeout(() => setSource(null), HIDE_DELAY);
  }, []);
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  return (
    <PreviewContext.Provider value={show}>
      {children}
      <CursorPreview source={source} />
    </PreviewContext.Provider>
  );
}

export function usePreviewHover(source?: PreviewSource) {
  const show = useContext(PreviewContext);
  return {
    onPointerEnter: (event: PointerEvent) => {
      if (show && source && event.pointerType === "mouse") show(source);
    },
    onPointerLeave: () => show?.(null),
  };
}

function CursorPreview({ source }: { source: PreviewSource | null }) {
  const enabled = useMotionEnabled();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, follow);
  const y = useSpring(pointerY, follow);

  const skewX = useSpring(useTransform(useVelocity(pointerX), [-2500, 2500], [18, -18]), lean);
  const skewY = useSpring(useTransform(useVelocity(pointerY), [-2500, 2500], [-8, 8]), lean);

  useEffect(() => {
    if (!enabled) return;
    const move = (event: globalThis.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX.set(clamp(event.clientX - WIDTH / 2, EDGE, window.innerWidth - WIDTH - EDGE));
      pointerY.set(clamp(event.clientY - HEIGHT / 2, EDGE, window.innerHeight - HEIGHT - EDGE));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, pointerX, pointerY]);

  const visible = source !== null;
  useEffect(() => {
    if (visible) {
      x.jump(pointerX.get());
      y.jump(pointerY.get());
    }
  }, [visible, x, y, pointerX, pointerY]);

  if (!enabled) return null;

  return createPortal(
    <motion.div
      aria-hidden="true"
      inert
      className="pointer-events-none fixed top-0 left-0 z-50"
      style={{ x, y, skewX, skewY, width: WIDTH, height: HEIGHT }}
    >
      <AnimatePresence>
        {source && (
          <motion.div
            key={keyOf(source)}
            className="absolute inset-0 overflow-hidden rounded-card shadow-section"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          >
            {"image" in source ? (
              <img
                src={source.image}
                alt=""
                width={WIDTH}
                height={HEIGHT}
                className="size-full bg-surface object-cover object-top"
              />
            ) : (
              <SectionThumbnail id={source.section} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body,
  );
}

const THUMB_PADDING = 10;

function SectionThumbnail({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    const original = document.getElementById(id);
    if (!container || !original) return;

    const clone = original.cloneNode(true) as HTMLElement;
    for (const el of [clone, ...clone.querySelectorAll<HTMLElement>("*")]) {
      el.removeAttribute("id");
      el.style.removeProperty("opacity");
      el.style.removeProperty("transform");
      el.style.removeProperty("clip-path");
    }

    const { backgroundColor } = getComputedStyle(original);
    if (backgroundColor === "rgba(0, 0, 0, 0)") {
      const parent = original.parentElement?.closest("section");
      if (parent) {
        const parentStyle = getComputedStyle(parent);
        clone.style.backgroundColor = parentStyle.backgroundColor;
        clone.style.color = parentStyle.color;
        clone.style.padding = "48px";
        clone.style.borderRadius = parentStyle.borderRadius;
      }
    }

    const width = original.offsetWidth + (clone.style.padding ? 96 : 0);
    const height = original.offsetHeight + (clone.style.padding ? 96 : 0);
    if (!width || !height) return;
    const scale = Math.min(
      (WIDTH - THUMB_PADDING * 2) / width,
      (HEIGHT - THUMB_PADDING * 2) / height,
    );
    Object.assign(clone.style, {
      position: "absolute",
      left: "50%",
      top: "50%",
      width: `${width}px`,
      height: `${height}px`,
      margin: "0",
      maxWidth: "none",
      boxSizing: "border-box",
      transform: `translate(-50%, -50%) scale(${scale})`,
    });

    container.replaceChildren(clone);
  }, [id]);

  return <div ref={ref} className="relative size-full bg-page" />;
}
