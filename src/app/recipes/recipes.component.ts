import { RecipesService } from './recipes.service';
import { Component, OnInit, Output } from '@angular/core';
import { Recipe } from './recipe-list/recipe-item/recipes.model';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss']
})
export class RecipesComponent implements OnInit {
  dataRecipe? : Recipe;

  constructor(private recipesService : RecipesService) { }

  ngOnInit(): void {
    this.recipesService.selectedRecipe.subscribe((recipe: Recipe)=>{
      this.dataRecipe = recipe
    })
  }


}
