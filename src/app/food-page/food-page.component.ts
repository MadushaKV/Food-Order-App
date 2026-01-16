import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { foods } from '../../Shared/Models/foods';
import { FoodService } from '../Services/food.service';
import { CartService } from '../Services/cart/cart.service';


@Component({
  selector: 'app-food-page',
  templateUrl: './food-page.component.html',
  styleUrls: ['./food-page.component.css']
})
export class FoodPageComponent implements OnInit{
  food!: foods;

  constructor(private activatedroute: ActivatedRoute,
    private foodService: FoodService, private cartservice: CartService, private router: Router){
    
    activatedroute.params.subscribe((params) => {
      const id = params['id'];
      if (id) {
        this.food = foodService.getFoodById(id);
      }
    })
  }

  ngOnInit(): void {

  }

  addToCart(){
    this.cartservice.addToCart(this.food);
    this.router.navigateByUrl('/cart-page');
  }


}
