import { Product } from "./product";
import { Item } from "./item";
import { Cart } from "./cart";
import { Coupon10 } from "./discounts";

const mug = new Product("Caneca", 49.9);
const cart = new Cart(new Coupon10());
cart.add(new Item(mug, 2));

console.log("Subtotal:", cart.subtotal());
console.log("Total:", cart.total());
