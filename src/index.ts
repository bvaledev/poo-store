import { Product } from "./product";
import { Item } from "./item";
import { Cart } from "./cart";
import { Coupon10 } from "./discounts";
import { FakePayment } from "./fake-payment";
import { InMemoryOrderRepository } from "./in-memory-order-repository";
import { OrderService } from "./order-service";
import { PostgresOrderRepository } from "./postgres-order-repository";
import { db } from "./database";




async function main(): Promise<void> {
    const mug = new Product("Caneca", 49.9);
    const cart = new Cart(new Coupon10());
    cart.add(new Item(mug, 2));

    const fakePayment = new FakePayment(true);
    const postgresOrderRepository = new PostgresOrderRepository(db)
    const orderService = new OrderService(fakePayment, postgresOrderRepository);
    
    const order = await orderService.checkout(cart);
    console.log("Pedido número", order.id, "com total", order.total)
}

main()