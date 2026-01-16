import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { foods } from '../../Shared/Models/foods';

@Component({
  selector: 'app-serch',
  templateUrl: './serch.component.html',
  styleUrl: './serch.component.css'
})
export class SerchComponent implements OnInit{
  constructor(){}

  ngOnInit(): void {
    
  }
  
  enteredSearchValue:string='';

  @Output()
      searchtextChange:EventEmitter<string> = new EventEmitter<string>();

      onSearchTextChange(){
        this.searchtextChange.emit(this.enteredSearchValue); 
      }

}
