import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Pill } from "./Pill";
import { PillButton } from "./PillButton";

describe("PillButton", () => {
  it("link externo abre em nova aba e avisa o leitor de tela", () => {
    render(<PillButton href="https://example.com" label="LinkedIn" variant="light" external />);

    const link = screen.getByRole("link", { name: "LinkedIn (abre em nova aba)" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("link de download com ícone decorativo no fim", () => {
    render(
      <PillButton
        href="/cv.pdf"
        label="baixar CV"
        size="sm"
        download
        icon={{ src: "/images/icons/download.svg", width: 12, height: 12, position: "end" }}
      />,
    );

    const link = screen.getByRole("link", { name: "baixar CV" });
    expect(link).toHaveAttribute("download");
    expect(link).not.toHaveAttribute("target");
    expect(link.lastElementChild).toHaveAttribute("alt", "");
  });
});

describe("Pill", () => {
  it("mostra o texto", () => {
    render(<Pill>Python</Pill>);
    expect(screen.getByText("Python")).toBeInTheDocument();
  });
});
