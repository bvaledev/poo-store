import { describe, it, expect } from "vitest";
import { Product } from "../src/product";
import { Item } from "../src/item";
import { Cart } from "../src/cart";
import { Coupon10, BlackFriday, FreeShipping } from "../src/discounts";

const mug = new Product("Caneca", 49.9);

describe("Cart", () => {
  it("não aceita item depois de fechado", () => {
    const cart = new Cart();
    cart.close();
    expect(() => cart.add(new Item(mug, 1)))
      .toThrow("O carrinho já foi fechado");
  });

  it("soma o total de cada item", () => {
    const cart = new Cart();
    cart.add(new Item(mug, 2));
    expect(cart.subtotal()).toBe(99.8);
  });
});

describe("Cart: frete", () => {
  it("cobra R$ 20 até R$ 150", () => {
    const cart = new Cart();
    cart.add(new Item(mug, 2));
    expect(cart.shipping()).toBe(20);
  });

  it("zera o frete acima de R$ 150", () => {
    const cart = new Cart();
    cart.add(new Item(new Product("Mesa", 160), 1));
    expect(cart.shipping()).toBe(0);
  });

  it("cobra frete com exatamente R$ 150", () => {
    const cart = new Cart();
    cart.add(new Item(new Product("Mesa", 150), 1));
    expect(cart.shipping()).toBe(20);
  });
});

describe("Cart: total", () => {
  it("aplica Coupon10 e cobra o frete", () => {
    const cart = new Cart(new Coupon10());
    cart.add(new Item(mug, 2));
    expect(cart.total()).toBeCloseTo(109.82);
  });

  it("zera o frete com FreeShipping", () => {
    const cart = new Cart(new FreeShipping());
    cart.add(new Item(mug, 2));
    expect(cart.total()).toBeCloseTo(99.8);
  });

  it("BlackFriday com frete grátis", () => {
    const cart = new Cart(new BlackFriday());
    cart.add(new Item(mug, 2));
    cart.add(new Item(new Product("Mesa", 120), 1));
    expect(cart.total()).toBeCloseTo(175.84);
  });
});
