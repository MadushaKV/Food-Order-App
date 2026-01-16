import { Injectable } from '@angular/core';
import { Cart } from '../../../Shared/Models/Cart';
import { foods } from '../../../Shared/Models/foods';
import { CartItem } from '../../../Shared/Models/CartItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Cart = new Cart();
  
  addToCart(food: foods): void{
    let cartItem = this.cart.items.find(item => item.food.id === food.id);
    if(cartItem){
      this.changeQuantity(food.id, cartItem.quantity + 1);
      return;
    }
    this.cart.items.push(new CartItem(food));
  }

  removeFromCart(foodId:number): void{
    this.cart.items = this.cart.items.filter(items => items.food.id != foodId);
  }

  changeQuantity(foodId: number, quantity: number){
    let cartItem = this.cart.items.find(item => item.food.id == foodId);
    if(!cartItem) return;
    cartItem.quantity = quantity;
  }

  getCart(): Cart{
    return this.cart;
  }
}
