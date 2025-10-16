import { Ingredient } from './../shared/ingredient.model';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shopping-list',
  templateUrl: './shopping-list.component.html',
  styleUrls: ['./shopping-list.component.scss']
})
export class ShoppingListComponent implements OnInit {
  ingredients: Ingredient[] = [
    new Ingredient('potato',5),
    new Ingredient('potato',5),
  ];

  constructor() { }

  ngOnInit(): void {
  }
  onaddedShopping(data: Ingredient){
    this.ingredients.push(data);
  }

}
