import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function useMotionEnabled() {
  const hydrated = useHydrated();
  const reduceMotion = useReducedMotion();
  return hydrated && !reduceMotion;
}
