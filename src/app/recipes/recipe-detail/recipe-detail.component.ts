import { Component, Input, OnInit } from '@angular/core';
import { Recipe } from '../recipe-list/recipe-item/recipes.model';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.scss']
})
export class RecipeDetailComponent implements OnInit {
  @Input() dataElDetail? : Recipe;
  constructor() { }

  ngOnInit(): void {
  }

}
