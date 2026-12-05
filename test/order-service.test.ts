import { describe, it, expect } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";
import { Cart } from "../src/cart";
import { Coupon10 } from "../src/discounts";
import { InMemoryOrderRepository } from "../src/in-memory-order-repository";
import { OrderService } from "../src/order-service";
import { FakePayment } from "../src/fake-payment";

function mugCart(): Cart {
    const cart = new Cart(new Coupon10());
    cart.add(new Item(new Product("Caneca", 49.9), 2));
    return cart;
}

describe("OrderService", () => {
    it("cobra o total do carrinho", async () => {
        const inMemoryOrderRepository = new InMemoryOrderRepository()
        const payment = new FakePayment(true);
        const service = new OrderService(payment, inMemoryOrderRepository);
        await service.checkout(mugCart());
        expect(payment.charged[0]).toBeCloseTo(109.82);
    });

    it("salva o pedido quando o pagamento é aprovado", async () => {
        const orders = new InMemoryOrderRepository();
        const payment = new FakePayment(true);
        const service = new OrderService(payment, orders);
        const order = await service.checkout(mugCart());
        const saved = await orders.findById(order.id);
        expect(saved?.total).toBeCloseTo(109.82);
    });

    it("não salva o pedido quando o pagamento é recusado", async () => {
        const orders = new InMemoryOrderRepository();
        const payment = new FakePayment(false);

        const service = new OrderService(payment, orders);

        const order = service.checkout(mugCart())
        await expect(order).rejects.toThrow("Pagamento recusado")
        
        const saved = await orders.findById(1);
        expect(saved).toBeUndefined()
    })


});
