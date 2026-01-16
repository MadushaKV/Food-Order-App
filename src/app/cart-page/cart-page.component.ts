import { Component, OnInit } from '@angular/core';
import { CartService } from '../Services/cart/cart.service';
import { Cart } from '../../Shared/Models/Cart';
import { CartItem } from '../../Shared/Models/CartItem';
import { FoodService } from '../Services/food.service';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent implements OnInit{

  cart!:Cart;
  constructor(private cartservice: CartService){

    this.setCart();
  }

  ngOnInit(): void {
    
  }

  setCart(){
    this.cart = this.cartservice.getCart();
  }

  removefromCart(cartItem: CartItem){
    this.cartservice.removeFromCart(cartItem.food.id);
    this.setCart();
  }

  changeQuantity(cartItem:CartItem, quantityString: string){
    const quantity = parseInt(quantityString);
    this.cartservice.changeQuantity(cartItem.food.id, quantity);
    this.setCart();
  }

  

}
