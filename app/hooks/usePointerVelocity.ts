import { useEffect } from "react";
export type Velocity = { vx: number; vy: number }; 

type Sample = { x: number; y: number; t: number };

export function nextVelocity(prev: Velocity, from: Sample, to: Sample, smoothing = 0.5): Velocity {
  const dt = to.t - from.t;
  if (dt <= 0) return prev;
  const vx = ((to.x - from.x) / dt) * 1000;
  const vy = ((to.y - from.y) / dt) * 1000;
  return {
    vx: prev.vx * smoothing + vx * (1 - smoothing),
    vy: prev.vy * smoothing + vy * (1 - smoothing),
  };
}

const STALE_AFTER = 100; // ms parado = velocidade zero
let last: Sample | null = null;
let velocity: Velocity = { vx: 0, vy: 0 };
let users = 0;

function onPointerMove(event: PointerEvent) {
  const sample = { x: event.clientX, y: event.clientY, t: event.timeStamp };
  velocity = last ? nextVelocity(velocity, last, sample) : { vx: 0, vy: 0 };
  last = sample;
}

export function readPointerVelocity(now = performance.now()): Velocity {
  if (!last || now - last.t > STALE_AFTER) return { vx: 0, vy: 0 };
  return velocity;
}

export function usePointerVelocity() {
  useEffect(() => {
    if (users++ === 0) window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (--users === 0) {
        window.removeEventListener("pointermove", onPointerMove);
        last = null;
      }
    };
  }, []);
  return readPointerVelocity;
}
