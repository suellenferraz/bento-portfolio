import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { profile } from "./profile";
import { skills } from "./skills";

const publicDir = join(process.cwd(), "public");

describe("dados do site", () => {
  it("tem 3 stats, cada um apontando para uma seção", () => {
    expect(profile.stats).toHaveLength(3);
    for (const stat of profile.stats) {
      expect(stat.href).toMatch(/^#[a-z]+$/);
    }
  });

  it("o trecho em destaque do CTA faz parte do texto", () => {
    expect(profile.cta.text).toContain(profile.cta.highlight);
  });

  it("toda imagem referenciada existe em public/", () => {
    const images = [
      profile.photo.src,
      ...profile.techLogos.map((logo) => logo.src),
      ...skills.map((group) => group.icon),
    ];
    for (const src of images) {
      expect(existsSync(join(publicDir, src)), src).toBe(true);
    }
  });
});
