import { describe, it, expect } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";

const mug = new Product("Caneca", 49.9);

describe("Item", () => {
  it("não aceita quantidade zero", () => {
    expect(() => new Item(mug, 0))
      .toThrow("A quantidade precisa ser pelo menos 1");
  });

  it("calcula o próprio total", () => {
    expect(new Item(mug, 2).total()).toBe(99.8);
  });

  it("não aceita quantidade negativa", () => {
    const table = new Product("Mesa", 120);
    expect(() => new Item(table, -3))
      .toThrow("A quantidade precisa ser pelo menos 1");
  });
});
