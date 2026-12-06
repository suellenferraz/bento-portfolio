import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Section } from "./Section";
import { SectionTitle } from "./SectionTitle";

describe("Section e SectionTitle", () => {
  it("cria uma região nomeada pelo h2", () => {
    render(
      <Section id="projetos" labelledBy="projetos-titulo" tone="night">
        <SectionTitle id="projetos-titulo" tone="dark">
          Projetos
        </SectionTitle>
      </Section>,
    );

    const region = screen.getByRole("region", { name: "Projetos" });
    expect(region).toHaveAttribute("id", "projetos");
    expect(region).toHaveClass("bg-night");
    expect(screen.getByRole("heading", { level: 2, name: "Projetos" })).toHaveClass(
      "text-on-dark-4",
    );
  });
});
