import { Ingredient } from './../shared/ingredient.model';
import { ShoppingListService } from './../shopping-list/shopping-list.service';
import { EventEmitter, Injectable, OnInit } from '@angular/core';

import { Recipe } from './recipe-list/recipe-item/recipes.model';

@Injectable({
  providedIn: 'root',
})
export class RecipesService implements OnInit {
  Type  = new EventEmitter<string>();
  selectedRecipe = new EventEmitter<Recipe>();
  private recipes: Recipe[] = [
    new Recipe(
      'omlete with cheese',
      '10/02/2025',
      'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?_gl=1*g1zxt2*_ga*MTA0ODQwMTExMC4xNzU4NjMxNjk5*_ga_8JE65Q40S6*czE3NTg2MzE2OTkkbzEkZzAkdDE3NTg2MzE2OTkkajYwJGwwJGgw',
      [
        new Ingredient('egg', 3),
        new Ingredient('cheese', 0.3),
      ]
    ),
    new Recipe(
      'logo',
      '20/05/2025',
      'https://i.ytimg.com/vi/Wsza_3iiwYM/maxresdefault.jpg',
      [
        new Ingredient('tomato', 1),
        new Ingredient('bread', 2),
      ]
    ),
  ];

  constructor( private shoppingListService : ShoppingListService) {}
  ngOnInit(): void {
    // this.recipes.forEach(recipe => {
    //   let ingredients = recipe.ingredient;
    //   ingredients.forEach(ingredient=>{
    //     this.shoppingListService.addIngredients(ingredient);
    //   })
    // });
  }
  getRecipes() {
    return this.recipes.slice();
  }
}
