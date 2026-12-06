import { describe, expect, it } from "vitest";
import { nextVelocity, readPointerVelocity } from "./usePointerVelocity";

describe("velocidade do ponteiro", () => {
  it("calcula px/s entre duas amostras, suavizando com a anterior", () => {
    const v = nextVelocity({ vx: 0, vy: 0 }, { x: 0, y: 0, t: 0 }, { x: 10, y: -5, t: 10 });
    expect(v).toEqual({ vx: 500, vy: -250 });
  });

  it("ignora amostras sem intervalo de tempo", () => {
    const prev = { vx: 1, vy: 2 };
    expect(nextVelocity(prev, { x: 0, y: 0, t: 5 }, { x: 9, y: 9, t: 5 })).toBe(prev);
  });

  it("sem movimento registrado, a velocidade é zero", () => {
    expect(readPointerVelocity()).toEqual({ vx: 0, vy: 0 });
  });
});
