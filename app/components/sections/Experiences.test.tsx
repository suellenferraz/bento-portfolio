import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Experience } from "~/data/experiences";
import { Experiences } from "./Experiences";

const items: Experience[] = [
  {
    role: "Cargo atual",
    company: "Empresa A",
    location: "Remoto",
    start: "2023",
    description: "a",
  },
  {
    role: "Cargo antigo",
    company: "Empresa B",
    location: "Natal",
    start: "2020",
    end: "2022",
    description: "b",
  },
];

describe("Experiences", () => {
  it("período com 'atual' quando não há data de fim", () => {
    render(<Experiences experiences={items} cvHref="/cv.pdf" />);

    expect(screen.getByText("2023 — atual")).toBeInTheDocument();
    expect(screen.getByText("2020 — 2022")).toBeInTheDocument();
    expect(screen.getByText("Empresa B · Natal")).toBeInTheDocument();
  });

  it("só um ano quando início e fim são no mesmo ano", () => {
    const sameYear: Experience = { ...items[1], start: "2025", end: "2025" };
    render(<Experiences experiences={[sameYear]} cvHref="/cv.pdf" />);

    expect(screen.getByText("2025")).toBeInTheDocument();
    expect(screen.queryByText("2025 — 2025")).not.toBeInTheDocument();
  });

  it("cargo em inglês marcado com lang='en'; os demais herdam o idioma da página", () => {
    const english: Experience = { ...items[0], role: "AI Developer", roleLang: "en" };
    render(<Experiences experiences={[english, items[1]]} cvHref="/cv.pdf" />);

    expect(screen.getByRole("heading", { name: "AI Developer" })).toHaveAttribute("lang", "en");
    expect(screen.getByRole("heading", { name: "Cargo antigo" })).not.toHaveAttribute("lang");
  });

  it("um article por experiência, com o cargo como h3", () => {
    render(<Experiences experiences={items} cvHref="/cv.pdf" />);

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "Cargo atual",
      "Cargo antigo",
    ]);
  });

  it("título da seção e botão de baixar CV", () => {
    render(<Experiences experiences={items} cvHref="/cv.pdf" />);

    expect(screen.getByRole("region", { name: "Experiências" })).toHaveAttribute(
      "id",
      "experiencias",
    );
    const cv = screen.getByRole("link", { name: "baixar CV" });
    expect(cv).toHaveAttribute("href", "/cv.pdf");
    expect(cv).toHaveAttribute("download");
  });
});
