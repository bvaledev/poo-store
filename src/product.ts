export class Product {
    readonly name: string
    readonly price: number

    constructor(
        name: string,
        price: number
    ){
        if(price <= 0 ) {
            throw new Error("O preço precisa ser maior que zero")
        }
        this.name = name
        this.price = price
    }

}