import { describe, expect, it } from "vitest";
import { meta } from "./home";

type Tag = Record<string, string>;
const content = (tags: Tag[], key: string) =>
  tags.find((tag) => tag.name === key || tag.property === key)?.content;

describe("meta da página inicial", () => {
  const tags = meta() as Tag[];

  it("tem título, descrição e prévia de compartilhamento", () => {
    expect(tags.find((tag) => "title" in tag)?.title).toBe(
      "Suellen Ferraz | Engenheira de Software",
    );
    expect(content(tags, "description")?.length).toBeGreaterThan(50);
    expect(content(tags, "description")?.length).toBeLessThanOrEqual(160);
    expect(content(tags, "og:image")).toMatch(/og-image\.jpg$/);
    expect(content(tags, "twitter:card")).toBe("summary_large_image");
  });
});
