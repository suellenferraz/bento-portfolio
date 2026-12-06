import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { profile } from "~/data/profile";
import { CursorPreviewProvider } from "~/components/ui/CursorPreview";
import { Hero } from "./Hero";

describe("Hero", () => {
  it("navegação com as âncoras na ordem da página (o desktop inverte só no visual)", () => {
    render(<Hero profile={profile} />);

    const nav = screen.getByRole("navigation", { name: "Seções" });
    const links = within(nav).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "#escolaridade",
      "#experiencias",
      "#publicacoes",
      "#contato",
    ]);
  });

  it("nome como único h1 e foto com texto alternativo", () => {
    render(<Hero profile={profile} />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Suellen Ferraz");
    expect(screen.getByAltText(profile.photo.alt)).toHaveAttribute("src", profile.photo.src);
  });

  it("tile de tecnologias é uma lista com o nome de cada logo", () => {
    render(<Hero profile={profile} />);

    const list = screen.getByRole("list", { name: "Tecnologias" });
    const logos = within(list).getAllByRole("img");
    expect(logos.map((img) => img.getAttribute("alt"))).toEqual(
      profile.techLogos.map((logo) => logo.name),
    );
  });

  it("tiles de número levam às seções", () => {
    render(<Hero profile={profile} />);

    for (const stat of profile.stats) {
      const link = screen.getByRole("link", { name: new RegExp(stat.label) });
      expect(link).toHaveAttribute("href", stat.href);
    }
  });

  it("links externos do bento abrem em nova aba; e-mail não", () => {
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
    render(<Hero profile={withLinks} />);

    for (const name of ["LinkedIn", "Currículo Lattes", "GitHub"]) {
      const link = screen.getByRole("link", { name: `${name} (abre em nova aba)` });
      expect(link).toHaveAttribute("target", "_blank");
    }
    const email = screen.getByRole("link", { name: "E-mail" });
    expect(email).toHaveAttribute("href", "mailto:nome@example.com");
    expect(email).not.toHaveAttribute("target");
  });

  it("seção nomeada pelo título Portfólio", () => {
    render(<Hero profile={profile} />);
    expect(screen.getByRole("region", { name: "Portfólio" })).toHaveAttribute("id", "sobre");
  });

  it("links da navegação mostram a miniatura da seção ao passar o mouse", () => {
    render(
      <CursorPreviewProvider>
        <Hero profile={profile} />
      </CursorPreviewProvider>,
    );

    const nav = screen.getByRole("navigation", { name: "Seções" });
    fireEvent.pointerEnter(within(nav).getAllByRole("listitem")[0], { pointerType: "mouse" });
    const preview = document.body.querySelector(":scope > div[aria-hidden='true']");
    expect(preview?.querySelector(".bg-page")).toBeInTheDocument();
    expect(preview?.querySelector("img")).toBeNull();
  });
});
