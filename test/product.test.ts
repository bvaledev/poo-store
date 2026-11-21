import { describe, it, expect } from "vitest";
import { Product } from "../src/product";

describe("Product", () => {
  it("não aceita preço zero", () => {
    expect(() => new Product("Caneca", 0))
      .toThrow("O preço precisa ser maior que zero");
  });
});
