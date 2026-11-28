export class Order {
    readonly id: number;
    readonly total: number;
    private cancelled = false;
    
    constructor(id: number, total: number) {
        this.id = id;
        this.total = total;
    }
    
    isCancelled(): boolean {
        return this.cancelled;
    }

    cancel(): void {
        this.cancelled = true;
    }
}
