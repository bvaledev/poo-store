import { Item, calculateSubtotal } from "./store" 

const product = "Caneca"
const price = 49.9
let quantity = 3

console.log(`${product}: R$ ${price * quantity}`)

calculateSubtotal([
    {name:"Caneca", price: "10", quantity: 2}
])
