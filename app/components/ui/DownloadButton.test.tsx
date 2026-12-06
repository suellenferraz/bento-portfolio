import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DownloadButton } from "./DownloadButton";

const labels = {
  idle: "baixar CV",
  loading: "baixando…",
  success: "CV baixado",
  error: "erro ao baixar",
};

describe("DownloadButton", () => {
  beforeEach(() => {
    URL.createObjectURL = vi.fn(() => "blob:cv");
    URL.revokeObjectURL = vi.fn();
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("sem JavaScript continua sendo um link de download", () => {
    render(<DownloadButton href="/cv.pdf" labels={labels} />);

    const link = screen.getByRole("link", { name: "baixar CV" });
    expect(link).toHaveAttribute("href", "/cv.pdf");
    expect(link).toHaveAttribute("download");
  });

  it("baixando, depois baixado, e volta ao normal", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(new Blob(["pdf"]), { status: 200 })),
    );
    render(<DownloadButton href="/cv.pdf" labels={labels} />);

    await userEvent.click(screen.getByRole("link"));
    expect(screen.getByRole("link")).toHaveAttribute("aria-busy", "true");
    expect(screen.getAllByText("baixando…").length).toBeGreaterThan(0);

    expect(
      (await screen.findAllByText("CV baixado", {}, { timeout: 2000 })).length,
    ).toBeGreaterThan(0);
    expect(fetch).toHaveBeenCalledWith("/cv.pdf");
    expect(HTMLAnchorElement.prototype.click).toHaveBeenCalled();

    await waitFor(() => expect(screen.getByRole("link")).toHaveTextContent("baixar CV"), {
      timeout: 3000,
    });
  });

  it("mostra erro quando o CV não existe", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(null, { status: 404 })),
    );
    render(<DownloadButton href="/cv.pdf" labels={labels} />);

    await userEvent.click(screen.getByRole("link"));
    expect(
      (await screen.findAllByText("erro ao baixar", {}, { timeout: 2000 })).length,
    ).toBeGreaterThan(0);
  });

  it("CV em outro site: não intercepta, o navegador segue o link", async () => {
    vi.stubGlobal("fetch", vi.fn());
    render(<DownloadButton href="https://example.com/cv.pdf" labels={labels} />);

    const link = screen.getByRole("link", { name: "baixar CV" });
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    link.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(false);
    expect(fetch).not.toHaveBeenCalled();
    expect(link).toHaveTextContent("baixar CV");
  });

  it("mostra erro quando o CV ainda não foi definido", async () => {
    vi.stubGlobal("fetch", vi.fn());
    const { container } = render(<DownloadButton href="" labels={labels} />);

    await userEvent.click(container.querySelector("a")!);
    expect((await screen.findAllByText("erro ao baixar")).length).toBeGreaterThan(0);
    expect(fetch).not.toHaveBeenCalled();
  });
});
