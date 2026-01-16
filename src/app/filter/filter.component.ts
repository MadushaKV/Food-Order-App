import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent implements OnInit {

  constructor(){}

  ngOnInit(): void {
    
  }

  @Input() all:number = 0; 
  @Input() fastFood:number = 0;
  @Input() healthyFood:number = 0;

  SelectedRadioButtonValue:string = 'all';

  @Output()
  filterRadioButtonSelectedChange: EventEmitter<string> = new EventEmitter<string>();

    radioButtonSelectedChange(){
      this.filterRadioButtonSelectedChange.emit(this.SelectedRadioButtonValue);
      //console.log(this.SelectedRadioButtonValue);
  }

}
