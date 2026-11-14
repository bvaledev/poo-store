import { describe, expect, it } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";

const mug = new Product("Caneca", 49.9)

describe("Item", () => {
    it("não aceita quantidade zero", () => {
        const item = () => new Item(mug, 0)

        expect(item).toThrow("A quantidade precisa ser pelo menos 1")
    })

    it("calcula o próprio total", () => {
        const item = new Item(mug, 2)

        const totalResult = item.total()

        expect(totalResult).toBe(99.8)
    })
})