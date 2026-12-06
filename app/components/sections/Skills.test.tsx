import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { skills } from "~/data/skills";
import { Skills } from "./Skills";

describe("Skills", () => {
  it("seção nomeada pelo h2 só para leitor de tela", () => {
    render(<Skills skills={skills} />);

    expect(screen.getByRole("heading", { level: 2, name: "Habilidades" })).toHaveClass("sr-only");
    expect(screen.getByRole("region", { name: "Habilidades" })).toHaveAttribute(
      "id",
      "habilidades",
    );
  });

  it("um grupo por categoria, com uma pill por item", () => {
    render(<Skills skills={skills} />);

    const titles = screen.getAllByRole("heading", { level: 3 });
    expect(titles.map((h) => h.textContent)).toEqual(skills.map((g) => g.title));

    const lists = screen.getAllByRole("list");
    lists.forEach((list, i) => {
      expect(within(list).getAllByRole("listitem")).toHaveLength(skills[i].items.length);
    });
  });
});
