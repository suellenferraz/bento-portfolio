import { describe, expect, it } from "vitest";
import { splitCta } from "./CtaHeading";

const text = "Vamos conversar sobre o seu próximo projeto com IA?";

describe("splitCta", () => {
  it("quebra depois de breakAfter e divide o destaque entre as linhas", () => {
    expect(splitCta(text, "sobre o seu próximo", "Vamos conversar sobre o")).toEqual([
      [
        { text: "Vamos conversar ", highlighted: false },
        { text: "sobre o", highlighted: true },
      ],
      [
        { text: "seu próximo", highlighted: true },
        { text: " projeto com IA?", highlighted: false },
      ],
    ]);
  });

  it("sem destaque nem quebra encontrados, uma linha só", () => {
    expect(splitCta("Olá", "x", "y")).toEqual([[{ text: "Olá", highlighted: false }]]);
  });
});
