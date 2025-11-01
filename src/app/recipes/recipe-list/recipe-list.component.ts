import { RecipesService } from './../recipes.service';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Recipe } from './recipe-item/recipes.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.scss']
})
export class RecipeListComponent implements OnInit {
  @Output()recipeMain = new EventEmitter<Recipe>();

    recipes : Recipe[];

  constructor( private recipesService : RecipesService) { }

  ngOnInit(): void {
    this.recipes = this.recipesService.getRecipes();
  }

  recipeRecivedList(recipeData: Recipe){
    this.recipeMain.emit(recipeData);
  }

}
