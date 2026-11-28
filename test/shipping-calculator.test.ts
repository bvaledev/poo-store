import { describe, it, expect } from "vitest";
import { ShippingCalculator } from "../src/shipping-calculator";

describe("ShippingCalculator", () => {
    it("cobra R$ 20 até R$ 150", () => {
        expect(new ShippingCalculator().calculate(150)).toBe(20);
    });
    it("zera o frete acima de R$ 150", () => {
        expect(new ShippingCalculator().calculate(160)).toBe(0);
    });
});
