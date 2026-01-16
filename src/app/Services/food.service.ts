import { Injectable } from '@angular/core';
import { foods } from '../../Shared/Models/foods';

@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor() { }

  getFoodById(id: number): foods{
    return this.getAll().find(food => food.id == id)!;
  }



  getAll(): foods[]{
    return [
      {id: 0, name: 'Breef', price: 1500, tags: 'healthyFood', favourite: true, stars: 2.5, imageURL: '/assets/Images/beef.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 1, name: 'Burger', price: 1500, tags: 'fastFood', favourite: false, stars: 2.5, imageURL: '/assets/Images/burger.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 2, name: 'Fry-agg', price: 1500, tags: 'healthyFood', favourite: true, stars: 2.5, imageURL: '/assets/Images/fry-agg.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 3, name: 'Fry-food', price: 1500, tags: 'fastFood', favourite: false, stars: 2.5, imageURL: '/assets/Images/fry-food.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 4, name: 'Noodles', price: 1500, tags: 'fastFood', favourite: true, stars: 2.5, imageURL: '/assets/Images/noodles.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 5, name: 'Pastra', price: 1500, tags: 'fastFood', favourite: false, stars: 2.5, imageURL: '/assets/Images/pastra.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 6, name: 'Pitza', price: 1500, tags: 'fastFood', favourite: true, stars: 2.5, imageURL: '/assets/Images/pitzaa.png', origins: ['British',''], coockTime: '10 - 15'},
      {id: 7, name: 'Potato-chips', price: 1500, tags: 'healthyFood', favourite: false, stars: 2.5, imageURL: '/assets/Images/potato-chips.png', origins: ['British',''], coockTime: '10 - 15'}
    ]
  }
}
