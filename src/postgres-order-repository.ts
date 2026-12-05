import type { IDatabase } from "pg-promise";
import { Order } from "./order";
import type { OrderRepository } from "./order-repository";

type OrderRow = {
    id: number;
    total: string;
    cancelled: boolean;
};

export class OrderMapper {
    static toOrder(row: OrderRow): Order {
        const order = new Order(row.id, Number(row.total));
        if (row.cancelled) {
            order.cancel();
        }
        return order;
    }
}

export class PostgresOrderRepository implements OrderRepository {
    constructor(private readonly db: IDatabase<object>) { }

    async nextId(): Promise<number> {
        const row = await this.db.one("SELECT nextval('orders_id_seq') AS id");
        return Number(row.id);
    }

    async save(order: Order): Promise<void> {
        await this.db.none(`
            INSERT INTO orders(id, total, cancelled) VALUES($1, $2, $3)
            ON CONFLICT(id) DO UPDATE SET cancelled = EXCLUDED.cancelled
            `,
            [order.id, order.total, order.isCancelled()],
        );
    }
    async findById(id: number): Promise<Order | undefined> {
        const row = await this.db.oneOrNone<OrderRow>(
            "SELECT id, total, cancelled FROM orders WHERE id = $1",
            [id],
        );
        if (!row) {
            return undefined;
        }
        return OrderMapper.toOrder(row);
    }
}