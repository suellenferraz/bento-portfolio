import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Bobble } from "./Bobble";

describe("Bobble", () => {
  it("envolve o conteúdo sem alterar o que ele mostra", () => {
    render(
      <Bobble className="col-span-2">
        <a href="#x">Tile</a>
      </Bobble>,
    );

    const link = screen.getByRole("link", { name: "Tile" });
    expect(link.parentElement).toHaveClass("col-span-2");
    fireEvent.pointerEnter(link.parentElement!, { pointerType: "mouse" });
    expect(link).toBeInTheDocument();
  });
});
