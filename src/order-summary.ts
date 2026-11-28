import { Cart } from "./cart";

function money(value: number): string {
    return "R$ " + value.toFixed(2).replace(".", ",")
}

export class OrderSummary {
    render(cart: Cart): string {
        const lines: string[] = [];
        for (const item of cart.listItems()) {
            lines.push(item.product.name + " x" + item.quantity + ": " +
                money(item.total()));
        }
        lines.push("Subtotal: " + money(cart.subtotal()));
        lines.push("Desconto: " + money(cart.discountAmount()));
        lines.push("Frete: " + money(cart.shipping()));
        lines.push("Total: " + money(cart.total()));
        return lines.join("\n");
    }
}
