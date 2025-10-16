import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Output() sendValue  = new EventEmitter<string>();
  // value: string = '';

  constructor() { }

  ngOnInit(): void {
  }
  onSelect(type: string){
    if(type!=''){
      this.sendValue.emit(type);
    }
    
  }

}
