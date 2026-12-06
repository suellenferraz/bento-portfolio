import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { certifications, education } from "~/data/education";
import { Education } from "./Education";

describe("Education", () => {
  it("seção nomeada pelo h2 só para leitor de tela", () => {
    render(<Education education={education} certifications={certifications} />);

    const heading = screen.getByRole("heading", { level: 2, name: "Escolaridade" });
    expect(heading).toHaveClass("sr-only");
    expect(screen.getByRole("region", { name: "Escolaridade" })).toHaveAttribute(
      "id",
      "escolaridade",
    );
  });

  it("um card por formação e o card de certificações por último", () => {
    render(<Education education={education} certifications={certifications} />);

    const titles = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual([...education.map((item) => item.title), "Certificações"]);

    const certCard = screen.getByRole("heading", { name: "Certificações" }).closest("article");
    expect(certCard).toHaveClass("bg-ink");
    expect(within(certCard!).getAllByRole("listitem")).toHaveLength(certifications.length);
  });

  it("funciona com qualquer quantidade de itens", () => {
    render(<Education education={[]} certifications={[]} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(1);
  });
});
