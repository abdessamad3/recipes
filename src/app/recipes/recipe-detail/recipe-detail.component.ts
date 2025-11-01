import { ShoppingListService } from './../../shopping-list/shopping-list.service';
import { RecipesService } from './../recipes.service';
import { Component, Input, OnInit } from '@angular/core';
import { Recipe } from '../recipe-list/recipe-item/recipes.model';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.scss'],
})
export class RecipeDetailComponent implements OnInit {
  @Input() recipe: Recipe = new Recipe('','',"",[]) ;
  constructor(private recipesService: RecipesService, private shoppingListService : ShoppingListService) {}

  ngOnInit(): void {

  }
  onAddToShoppingList(n: string) {
    this.recipesService.Type.emit(n);
    this.shoppingListService.addIngredientss(this.recipe.ingredient)
  }

}
