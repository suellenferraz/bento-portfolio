import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "~/data/profile";
import { Contact } from "./Contact";

const withLinks = {
  ...profile,
  links: {
    linkedin: "https://example.com/linkedin",
    github: "https://example.com/github",
    lattes: "https://example.com/lattes",
    email: "nome@example.com",
    cv: "/cv.pdf",
  },
};

describe("Contact", () => {
  it("a chamada é o h2 da seção, com o trecho em destaque", () => {
    render(<Contact profile={withLinks} year={2030} />);

    const heading = screen.getByRole("heading", { level: 2, name: profile.cta.text });
    const highlighted = heading.querySelectorAll(".text-accent-muted");
    expect([...highlighted].map((el) => el.textContent).join(" ")).toBe(profile.cta.highlight);
    expect(screen.getByRole("region", { name: profile.cta.text })).toHaveAttribute("id", "contato");
  });

  it("botões de e-mail (mailto) e LinkedIn (nova aba); ilustração decorativa", () => {
    const { container } = render(<Contact profile={withLinks} year={2030} />);

    expect(screen.getByRole("link", { name: "Enviar e-mail" })).toHaveAttribute(
      "href",
      "mailto:nome@example.com",
    );
    for (const link of screen.getAllByRole("link", { name: /^LinkedIn/ })) {
      expect(link).toHaveAttribute("target", "_blank");
    }
    expect(container.querySelector('img[src$="ilustracao-contato.webp"]')).toHaveAttribute(
      "alt",
      "",
    );
  });

  it("rodapé com o ano, o crédito de design e os três links", () => {
    render(<Contact profile={withLinks} year={2030} />);

    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent("© 2030 Suellen Ferraz.");
    expect(within(footer).getByRole("link", { name: /Bianca Medeiros/ })).toHaveAttribute(
      "href",
      "https://biancammedeiros.github.io/my-portfolio/",
    );
    const links = within(footer).getByRole("list");
    expect(within(links).getAllByRole("link")).toHaveLength(3);
  });
});
