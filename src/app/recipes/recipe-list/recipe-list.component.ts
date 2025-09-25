import { Component, OnInit } from '@angular/core';
import { Recipe } from './recipe-item/recipes.model';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.scss']
})
export class RecipeListComponent implements OnInit {
    recipes : Recipe[] = [
    new Recipe('test recipe', '10/02/2025', 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?_gl=1*g1zxt2*_ga*MTA0ODQwMTExMC4xNzU4NjMxNjk5*_ga_8JE65Q40S6*czE3NTg2MzE2OTkkbzEkZzAkdDE3NTg2MzE2OTkkajYwJGwwJGgw'),
    new Recipe('test recipe', '10/02/2025', 'https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?_gl=1*g1zxt2*_ga*MTA0ODQwMTExMC4xNzU4NjMxNjk5*_ga_8JE65Q40S6*czE3NTg2MzE2OTkkbzEkZzAkdDE3NTg2MzE2OTkkajYwJGwwJGgw')
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
