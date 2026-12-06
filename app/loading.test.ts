import { afterEach, describe, expect, it, vi } from "vitest";
import { loadingScript } from "./loading";

describe("script de carregamento", () => {
  afterEach(() => {
    vi.useRealTimers();
    document.documentElement.className = "";
  });

  it("marca a página como carregando e libera depois do tempo mínimo", async () => {
    vi.useFakeTimers();
    new Function(loadingScript)();
    expect(document.documentElement).toHaveClass("is-loading");

    await vi.advanceTimersByTimeAsync(600);
    expect(document.documentElement).not.toHaveClass("is-loading");
  });

  it("nunca segura a página por mais de 4s, mesmo sem o evento load", async () => {
    vi.useFakeTimers();
    Object.defineProperty(document, "readyState", { value: "loading", configurable: true });
    new Function(loadingScript)();

    await vi.advanceTimersByTimeAsync(3999);
    expect(document.documentElement).toHaveClass("is-loading");
    await vi.advanceTimersByTimeAsync(1);
    expect(document.documentElement).not.toHaveClass("is-loading");

    Object.defineProperty(document, "readyState", { value: "complete", configurable: true });
  });
});
