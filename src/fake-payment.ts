import type { Payment } from "../src/payment";

export class FakePayment implements Payment {
    private readonly approve: boolean;
    readonly charged: number[] = [];
    constructor(approve: boolean) {
        this.approve = approve;
    }
    async charge(amount: number): Promise<boolean> {
        this.charged.push(amount);
        return this.approve;
    }
}
