import { Component, OnInit, Output } from '@angular/core';
import { Recipe } from './recipe-list/recipe-item/recipes.model';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.scss']
})
export class RecipesComponent implements OnInit {
  @Output()dataRecipe? : Recipe;

  constructor() { }

  ngOnInit(): void {
  }

  //   onPassedrecipe(DataToDetail : Recipe){
  //   this.dataRecipe = DataToDetail;
  //   console.log(this.dataRecipe);
  // }

}
