import { describe, it, expect } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";
import { Cart } from "../src/cart";
import { Coupon10 } from "../src/discounts";
import { OrderSummary } from "../src/order-summary";

describe("OrderSummary", () => {
    it("monta o resumo do pedido em texto", () => {
        const cart = new Cart(new Coupon10());
        cart.add(new Item(new Product("Caneca", 49.9), 2));
        expect(new OrderSummary().render(cart)).toBe(
            "Caneca x2: R$ 99,80\n" +
            "Subtotal: R$ 99,80\n" +
            "Desconto: R$ 9,98\n" +
            "Frete: R$ 20,00\n" +
            "Total: R$ 109,82"
        );
    });
});
