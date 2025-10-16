import { Recipe } from './recipes.model';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-recipe-item',
  templateUrl: './recipe-item.component.html',
  styleUrls: ['./recipe-item.component.scss']
})
export class RecipeItemComponent implements OnInit {
  @Output() recipePaced = new EventEmitter<void>();
  @Input() recipeItem?: Recipe;

  constructor() { }

  ngOnInit(): void {
  }

  onPassRecipe(){
    this.recipePaced.emit();
  }
}
