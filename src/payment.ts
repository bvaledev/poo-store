export interface Payment {
    charge(amount: number): Promise<boolean>
}
