import { Product } from "./product";

export class Item {
    readonly product: Product
    readonly quantity: number

    constructor(product: Product, quantity: number) {
        if(quantity < 1) {
            throw new Error("A quantidade precisa ser pelo menos 1")
        }
        this.product = product
        this.quantity = quantity
    }

    total(): number {
        return this.product.price * this.quantity
    }
}