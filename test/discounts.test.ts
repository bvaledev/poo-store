import { describe, it, expect } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";
import { Cart } from "../src/cart";
import {
  NoDiscount,
  Coupon10,
  BlackFriday,
  FreeShipping,
  Christmas15,
} from "../src/discounts";

function bookCart(): Cart {
  const cart = new Cart();
  cart.add(new Item(new Product("Livro", 100), 1));
  return cart;
}

describe("NoDiscount", () => {
  it("não tira nada", () => {
    expect(new NoDiscount().apply(bookCart())).toBe(0);
  });
});

describe("Coupon10", () => {
  it("tira 10% do subtotal", () => {
    expect(new Coupon10().apply(bookCart())).toBe(10);
  });
});

describe("BlackFriday", () => {
  it("tira 20% do subtotal", () => {
    expect(new BlackFriday().apply(bookCart())).toBe(20);
  });
});

describe("FreeShipping", () => {
  it("devolve o valor do frete", () => {
    expect(new FreeShipping().apply(bookCart())).toBe(20);
  });
});


describe("Christmas15", () => {
  it("tira 15% em dezembro", () => {
    const december = new Date(2026, 11, 10);
    expect(new Christmas15(december).apply(bookCart())).toBe(15);
  });
  it("não tira nada fora de dezembro", () => {
    const november = new Date(2026, 10, 20);
    expect(new Christmas15(november).apply(bookCart())).toBe(0);
  });
});