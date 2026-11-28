import { describe, it, expect } from "vitest";
import { Order } from "../src/order";
import { InMemoryOrderRepository } from "../src/in-memory-order-repository";

describe("InMemoryOrderRepository", () => {
    it("guarda e encontra um pedido pelo id", async () => {
        const orders = new InMemoryOrderRepository();
        await orders.save(new Order(1, 109.82));
        const found = await orders.findById(1);
        expect(found?.total).toBe(109.82);
    });
    it("gera ids em sequência", async () => {
        const orders = new InMemoryOrderRepository();
        expect(await orders.nextId()).toBe(1);
        expect(await orders.nextId()).toBe(2);
    });
});
