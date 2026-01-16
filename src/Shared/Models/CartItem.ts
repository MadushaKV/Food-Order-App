import { foods } from "./foods";

export class CartItem{
    constructor(foods: foods){
        this.food = foods;
    }
    food!: foods;
    quantity: number = 1;

    get price(): number{
        return this.food.price * this.quantity;
    }

}