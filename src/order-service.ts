import type { Cart } from "./cart";
import { Order } from "./order";
import type { Payment } from "./payment";
import type { OrderRepository } from "./order-repository";

export class OrderService {
    private readonly payment: Payment;
    private readonly orders: OrderRepository;
    
    constructor(payment: Payment, orders: OrderRepository) {
        this.payment = payment;
        this.orders = orders;
    }

    async checkout(cart: Cart): Promise<Order> {
        const total = cart.total();
        await this.payment.charge(total);
        cart.close();
        const order = new Order(await this.orders.nextId(), total);
        await this.orders.save(order);
        return order;
    }
}