import { RecipesService } from './../../recipes.service';
import { Recipe } from './recipes.model';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-recipe-item',
  templateUrl: './recipe-item.component.html',
  styleUrls: ['./recipe-item.component.scss']
})
export class RecipeItemComponent implements OnInit {
  @Input() recipeItem?: Recipe;

  constructor(private recipesService : RecipesService) { }

  ngOnInit(): void {
  }

  onPassRecipe(){
    this.recipesService.selectedRecipe.emit(this.recipeItem);
  }
}
