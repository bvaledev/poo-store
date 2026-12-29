import "dotenv/config";

import { db } from "./database";
import { FakePayment } from "./fake-payment";
import { PostgresOrderRepository } from "./postgres-order-repository";
import { OrderService } from "./order-service";
import { createApp } from "./app";

const fakePayment = new FakePayment(true)
const postgresOrderRepository = new PostgresOrderRepository(db)
const service = new OrderService(fakePayment, postgresOrderRepository);

const app = createApp(service);

const APP_PORT = process.env.APP_PORT ?? 3000
app.listen(APP_PORT, () => {
    console.log(`Loja no ar em http://localhost:${APP_PORT}`);
});

