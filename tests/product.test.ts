import { describe, it, expect } from "vitest"
import { Product } from "../src/product"

describe("Product", () => {
    it("não aceita preço zero", () => {
        const arrange = () => new Product("Caneca", 0)
        
        expect(arrange)
            .toThrow("O preço precisa ser maior que zero")
    })
})