import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { db } from "../src/database";
import { Product } from "../src/product";
import { Item } from "../src/item";
import { Cart } from "../src/cart";
import { Coupon10 } from "../src/discounts";
import { PostgresOrderRepository } from "../src/postgres-order-repository";
import { OrderService } from "../src/order-service";
import { FakePayment } from "../src/fake-payment";

function mugCart(): Cart {
    const cart = new Cart(new Coupon10());
    cart.add(new Item(new Product("Caneca", 49.9), 2));
    return cart;
}

describe("OrderService com Postgres", () => {
    beforeEach(async () => {
        await db.none("TRUNCATE orders RESTART IDENTITY");
    });
    
    afterAll(async () => {
        await db.$pool.end();
    });

    it("salva o pedido quando o pagamento é aprovado", async () => {
        const orders = new PostgresOrderRepository(db);
        const service = new OrderService(new FakePayment(true), orders);
        const order = await service.checkout(mugCart());
        const saved = await orders.findById(order.id);
        expect(saved?.total).toBeCloseTo(109.82);
    });
    
    it("não salva o pedido quando o pagamento é recusado", async () => {
        const orders = new PostgresOrderRepository(db);
        const service = new OrderService(new FakePayment(false), orders);
        await expect(service.checkout(mugCart())).rejects.toThrow("Pagamento recusado");
        expect(await orders.findById(1)).toBeUndefined();
    });
});
