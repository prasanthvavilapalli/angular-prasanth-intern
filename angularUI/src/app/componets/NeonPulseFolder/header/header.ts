import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
isOpen:boolean=false;

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }
}
