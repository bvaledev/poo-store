export type Item = {
    name: string;
    price: number;
    quantity: number;
}

export function calculateSubtotal(items: Item[]): number {
    let subtotal = 0;
    for (const item of items) {
        subtotal = subtotal + item.price * item.quantity;
    }
    return subtotal;
}

export function applyCoupon(total: number, code: string): number {
    if (code === "CUPOM10") {
        return total * 0.9;
    }
    return total;
}

export function calculateShipping(subtotal: number, code: string): number {
    if (code === "FRETEGRATIS") {
        return 0;
    }
    return 20;
}

export function cartTotal(items: Item[], code: string): number {
    const subtotal = calculateSubtotal(items);
    const withCoupon = applyCoupon(subtotal, code);
    return withCoupon + calculateShipping(subtotal, code);
}
