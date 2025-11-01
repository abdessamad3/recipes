import { EventEmitter, Injectable } from '@angular/core';

import { Ingredient } from './../shared/ingredient.model';

@Injectable({ providedIn: 'root' })

export class ShoppingListService {
  ingredientAdded = new EventEmitter<Ingredient[]>();
  private ingredients: Ingredient[] = [
    new Ingredient('potato', 5),
    new Ingredient('potato', 5),
  ];
  constructor() {}
  getIngredients(){
    return this.ingredients.slice();
  }

  addIngredients(data: Ingredient) {
    this.ingredients.push(data);
    this.ingredientAdded.emit(this.ingredients.slice());
  }
  addIngredientss(data? : Ingredient[]) {
    if(data){
      this.ingredients.push(...data);
      this.ingredientAdded.emit(this.ingredients.slice());
    }
  }
}
