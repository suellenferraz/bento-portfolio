import { describe, expect, it } from "vitest";
import routes from "./routes";

describe("routes", () => {
  it("tem apenas a rota inicial", () => {
    expect(routes).toHaveLength(1);
    expect(routes[0]).toMatchObject({ index: true, file: "routes/home.tsx" });
  });
});
