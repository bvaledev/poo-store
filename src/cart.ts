import { Discount, NoDiscount } from "./dicounts";
import { Item } from "./item";

export class Cart {
    private items: Item[] = [];
    private closed = false;
    private discount: Discount;

    constructor(discount: Discount = new NoDiscount()){
        this.discount = discount
    }

    add(item: Item): void {
        if (this.closed) {
            throw new Error("0 carrinho já foi fechado");
        }
        this.items.push(item)
    }

    subtotal(): number {
        let subtotal = 0;
        for (const item of this.items) {
            subtotal += item.total();
        }
        return subtotal;
    }
    
    shipping(): number {
        if (this.subtotal() > 150) {
            return 0;
        }
        return 20;
    }
    
    total(): number {
        return this.subtotal() 
        - this.discount.apply(this)
        + this.shipping();
    }

    close(): void {
        this.closed = true;
    }

}