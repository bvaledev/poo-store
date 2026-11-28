import { Item } from "./item";
import { Discount, NoDiscount } from "./discounts";
import { ShippingCalculator } from "./shipping-calculator";

export class Cart {
  private items: Item[] = [];
  private discount: Discount;
  private closed = false;
  private readonly shippingCalculator = new ShippingCalculator()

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

  shipping(): number{
    return this.shippingCalculator.calculate(this.subtotal())
  }

  discountAmount(): number{
    return this.discount.apply(this)
  }

  listItems(): Item[] {
    return [...this.items]
  }

  total(): number {
    return this.subtotal()
      - this.discountAmount()
      + this.shipping();
  }

  close(): void {
    this.closed = true;
  }
}
