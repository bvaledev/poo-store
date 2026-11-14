import { Product } from "./product";

export class DigitalProduct extends Product {
    readonly downloadUrl: string;

    constructor(name: string, price: number, url: string) {
        super(name, price);
        this.downloadUrl = url;
    }
}


