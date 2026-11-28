export class ShippingCalculator {
    calculate(subtotal: number): number {
        if (subtotal > 150) {
            return 0;
        }
        return 20;
    }
}