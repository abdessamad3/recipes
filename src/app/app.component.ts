import { RecipesService } from './recipes/recipes.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  value: string ='Recipes';
  getValue(type: string){
    this.value = type
  }
  constructor( private recipesService : RecipesService){}
  ngOnInit(){
    this.recipesService.Type.subscribe((type : string)=>{
      this.value = type;
    })
  }
}
