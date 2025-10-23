
import { Directive, ElementRef, HostBinding, HostListener, OnInit } from "@angular/core";

@Directive({
  selector : '[appDropdown]'
})

export class Dropdown implements OnInit{
  @HostBinding('class.open')isOpen = false;
// constructor( private eleRef : ElementRef){}
ngOnInit() {
}

// @HostListener('click') toggleOpen(eventData : Event){
//   this.isOpen = !this.isOpen;
//   // if(this.isOpen){
//   //   this.eleRef.nativeElement.classList.add('open');
//   // }else{
//   //   this.eleRef.nativeElement.classList.remove('open');
//   // }
// }
  @HostListener('document:click', ['$event']) toggleOpen(event: Event) {

    this.isOpen = this.elRef.nativeElement.contains(event.target) ? !this.isOpen : false;
  }
  constructor(private elRef: ElementRef) {}
}
