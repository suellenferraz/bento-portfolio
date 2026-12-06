import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "~/data/projects";
import type { Publication } from "~/data/publications";
import { CursorPreviewProvider } from "~/components/ui/CursorPreview";
import { Projects } from "./Projects";

const projects: Project[] = [
  { slug: "a", title: "copiloto jurídico", summary: "Resumo A.", href: "https://example.com/a" },
  { slug: "b", title: "eval", summary: "Resumo B.", href: "https://example.com/b" },
];
const publications: Publication[] = [
  {
    title: "artigo um",
    fullTitle: "Article One: A Full Title",
    summary: "Resumo do artigo.",
    venue: "Congresso 2025",
    year: 2025,
    href: "https://doi.org/x",
  },
];

describe("Projects", () => {
  it("publicação mostra o evento no fim do resumo e o título completo para leitor de tela", () => {
    render(<Projects projects={projects} publications={publications} />);

    const pubs = screen.getByRole("region", { name: "Publicações" });
    expect(within(pubs).getByText(/Resumo do artigo\. Congresso 2025\./)).toBeInTheDocument();
    expect(
      within(pubs).getByRole("heading", { level: 3, name: /Article One: A Full Title/ }),
    ).toBeInTheDocument();
  });

  it("âncoras #projetos e #publicacoes nomeadas pelos títulos", () => {
    render(<Projects projects={projects} publications={publications} />);

    expect(screen.getByRole("region", { name: "Projetos" })).toHaveAttribute("id", "projetos");
    expect(screen.getByRole("region", { name: "Publicações" })).toHaveAttribute(
      "id",
      "publicacoes",
    );
  });

  it("um card por item, cada um link externo em nova aba", () => {
    render(<Projects projects={projects} publications={publications} />);

    const pubs = screen.getByRole("region", { name: "Publicações" });
    expect(within(pubs).getAllByRole("listitem")).toHaveLength(1);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAccessibleName(expect.stringContaining("(abre em nova aba)"));
    }
  });

  it("título com a primeira palavra numa linha e o resto na seguinte", () => {
    render(<Projects projects={projects} publications={[]} />);

    const [twoWords, oneWord] = screen.getAllByRole("heading", { level: 3 });
    expect(twoWords).toHaveTextContent("copiloto jurídico");
    expect(twoWords.querySelector("br")).not.toBeNull();
    expect(oneWord.querySelector("br")).toBeNull();
  });

  it("prévia segue o cursor só nos cards que têm imagem", async () => {
    const withPreview: Project[] = [
      { ...projects[0], preview: "/images/projetos/a.webp" },
      projects[1],
    ];
    render(
      <CursorPreviewProvider>
        <Projects projects={withPreview} publications={[]} />
      </CursorPreviewProvider>,
    );
    const [cardA, cardB] = screen.getAllByRole("listitem");
    const previewImg = () => document.body.querySelector('[aria-hidden="true"] img');

    fireEvent.pointerEnter(cardA, { pointerType: "mouse" });
    expect(previewImg()).toHaveAttribute("src", "/images/projetos/a.webp");

    fireEvent.pointerLeave(cardA);
    fireEvent.pointerEnter(cardB, { pointerType: "mouse" });
    await waitFor(() => expect(previewImg()).toBeNull(), { timeout: 2000 });
  });

  it("no toque não mostra prévia", () => {
    const withPreview: Project[] = [{ ...projects[0], preview: "/images/projetos/a.webp" }];
    render(
      <CursorPreviewProvider>
        <Projects projects={withPreview} publications={[]} />
      </CursorPreviewProvider>,
    );

    fireEvent.pointerEnter(screen.getByRole("listitem"), { pointerType: "touch" });
    expect(document.body.querySelector('[aria-hidden="true"] img')).toBeNull();
  });
});
