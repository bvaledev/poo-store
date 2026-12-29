import express from "express"
import { Product } from "./product";
import { Item } from "./item";
import { Cart } from "./cart";
import { Coupon10, BlackFriday, FreeShipping, NoDiscount } from "./discounts";
import type { Discount } from "./discounts";
import type { Order } from "./order";
import type { OrderService } from "./order-service";

type ItemInput = {
    name: string;
    price: number;
    quantity: number;
};

type OrderInput = {
    items: ItemInput[];
    coupon?: string;
};

function discountFor(coupon?: string): Discount {
    // if (coupon === "CUPOM10") {
    //     return new Coupon10();
    // }
    // if (coupon === "BLACKFRIDAY") {
    //     return new BlackFriday();
    // }
    // if (coupon === "FRETEGRATIS") {
    //     return new FreeShipping();
    // }
    switch(coupon){
        case "CUPOM10": return new Coupon10();
        case "BLACKFRIDAY": return new BlackFriday();
        case "FRETEGRATIS": return new FreeShipping();
        default: return new NoDiscount();
    }
    // return new NoDiscount();
}

function cartFrom(input: OrderInput): Cart {
    const cart = new Cart(discountFor(input.coupon));
    for (const item of input.items) {
        cart.add(new Item(new Product(item.name, item.price), item.quantity));
    }
    return cart;
}

function toJson(order: Order) {
    return {
        id: order.id,
        total: order.total,
        cancelled: order.isCancelled()
    };
}

export function createApp(service: OrderService) {
    const app = express();
    
    app.use(express.json());

    app.post("/orders", async (req, res) => {
        try {
            const order = await service.checkout(cartFrom(req.body));
            res.status(201).json(toJson(order));
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro inesperado";
            res.status(400).json({ error: message });
        }
    });
  
    app.get("/orders/:id", async (req, res) => {
        const order = await service.findById(Number(req.params.id));
        if (!order) {
            res.status(404).json({ error: "Pedido não encontrado" });
            return;
        }
        res.json(toJson(order));
    });

    return app;
}
