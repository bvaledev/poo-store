import type { Cart } from "./cart";

export interface Discount {
  apply(cart: Cart): number;
}

export class NoDiscount implements Discount {
  apply(cart: Cart): number {
    return 0;
  }
}

export class Coupon10 implements Discount {
  apply(cart: Cart): number {
    return cart.subtotal() * 0.1;
  }
}

export class BlackFriday implements Discount {
  apply(cart: Cart): number {
    return cart.subtotal() * 0.2;
  }
}

export class FreeShipping implements Discount {
  apply(cart: Cart): number {
    return cart.shipping();
  }
}
