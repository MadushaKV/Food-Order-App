import { Component, OnInit } from '@angular/core';
import { FoodService } from '../Services/food.service';
import { foods } from '../../Shared/Models/foods';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  foods: foods[] = [];


  constructor(private foodService: FoodService, private route: ActivatedRoute, private router:Router){}

  ngOnInit(): void {
    this.foods = this.foodService.getAll();
  }


  addCart(){

  }

// Filter radio counts
getAllFoods(){
  return this.foods.length;
}
getFastFoods(){
  return this.foods.filter(food => food.tags === 'fastFood').length;
}
getHealthyFoods(){
  return this.foods.filter(food => food.tags === 'healthyFood').length;
}

courseCountRadioButton: string = 'all';
searchText: string = '';

  onFilterRadioButtonChange(data: string){
      this.courseCountRadioButton = data;
      //console.log(this.courseCountRadioButton);
  }

  onSearchTExtEntered(SearchValue: string){
    this.searchText = SearchValue;
    console.log(this.searchText);
  }


}
