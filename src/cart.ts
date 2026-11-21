import { Item } from "./item";
import { Discount, NoDiscount } from "./discounts";

export class Cart {
  private items: Item[] = [];
  private discount: Discount;
  private closed = false;

  constructor(discount: Discount = new NoDiscount()) {
    this.discount = discount;
  }

  add(item: Item): void {
    if (this.closed) {
      throw new Error("O carrinho já foi fechado");
    }
    this.items.push(item);
  }

  subtotal(): number {
    let subtotal = 0;
    for (const item of this.items) {
      subtotal = subtotal + item.total();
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
