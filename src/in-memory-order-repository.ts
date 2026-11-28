import type { Order } from "./order";
import type { OrderRepository } from "./order-repository";

export class InMemoryOrderRepository implements OrderRepository {
    private orders: Order[] = [];
    private lastId = 0;

    async nextId(): Promise<number> {
        this.lastId = this.lastId + 1;
        return this.lastId;
    }
    
    async save(order: Order): Promise<void> {
        this.orders = this.orders.filter((saved) => saved.id !== order.id);
        this.orders.push(order);
    }
    
    async findById(id: number): Promise<Order | undefined> {
        for (const order of this.orders) {
            if (order.id === id) {
                return order;
            }
        }

        return undefined;
    }
}
