import type { Order } from "./order";

export interface OrderRepository {
    nextId(): Promise<number>;
    save(order: Order): Promise<void>;
    findById(id: number): Promise<Order | undefined>;
}
