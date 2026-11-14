import { it, expect, describe } from "vitest"
import { applyCoupon, calculateShipping, calculateSubtotal, cartTotal, Item } from "../src/store";

const twoMugs: Item[] = [{ name: "Caneca", price: 49.9, quantity: 2 }];


describe("calculateSubtotal", () => {
    it("soma preço vezes quantidade", () => {
        const arrange = [...twoMugs]

        const result = calculateSubtotal(arrange)

        expect(result).toBe(99.8);
    });
});

describe("applyCoupon", () => {
    it("tira 10% com CUPOM10", () => {
        expect(applyCoupon(100, "CUPOM10")).toBe(90);
    });

    it("não muda o total sem cupom", () => {
        expect(applyCoupon(100, "")).toBe(100);
    });
});

describe("calculateShipping", () => {
    it("cobra R$ 20 sem cupom", () => {
        expect(calculateShipping(100, "")).toBe(20);
    });
    it("zera com FRETEGRATIS", () => {
        expect(calculateShipping(100, "FRETEGRATIS")).toBe(0);
    });
});

describe("cartTotal", () => {
    it("aplica CUPOM10 e cobra o frete", () => {
        expect(cartTotal(twoMugs, "CUPOM10")).toBe(109.82);
    });
    it("zera o frete com FRETEGRATIS", () => {
        expect(cartTotal(twoMugs, "FRETEGRATIS")).toBe(99.8);
    });
});
