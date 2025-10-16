import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Recipe } from './recipe-item/recipes.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.scss']
})
export class RecipeListComponent implements OnInit {
  @Output()recipeMain = new EventEmitter<Recipe>();

    recipes : Recipe[] = [
    new Recipe('omlete with cheese', '10/02/2025', 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?_gl=1*g1zxt2*_ga*MTA0ODQwMTExMC4xNzU4NjMxNjk5*_ga_8JE65Q40S6*czE3NTg2MzE2OTkkbzEkZzAkdDE3NTg2MzE2OTkkajYwJGwwJGgw'),
    new Recipe('logo', '20/05/2025', 'https://i.ytimg.com/vi/Wsza_3iiwYM/maxresdefault.jpg')
  ];

  constructor() { }

  ngOnInit(): void {
  }

  recipeRecivedList(recipeData: Recipe){
    this.recipeMain.emit(recipeData);
  }

}
