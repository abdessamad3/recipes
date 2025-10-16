import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  value ?: string ='Recipes';
  getValue(n: string){
    this.value = n
  }
}
