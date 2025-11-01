import { ShoppingListService } from './../shopping-list.service';
import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { Ingredient } from '../../shared/ingredient.model';


@Component({
  selector: 'app-shopping-list-edit',
  templateUrl: './shopping-list-edit.component.html',
  styleUrls: ['./shopping-list-edit.component.scss']
})
export class ShoppingListEditComponent implements OnInit {
  @ViewChild('nameInput') nameInput!:ElementRef;
  @ViewChild('amountInput') amountInput!:ElementRef;
  constructor( private shoppingListService : ShoppingListService) { }

  ngOnInit(): void {
  }
  onAddShpping(){
    const ingredient = new Ingredient(this.nameInput.nativeElement.value,Number(this.amountInput.nativeElement.value));
    this.shoppingListService.addIngredients(ingredient);
  }

}
