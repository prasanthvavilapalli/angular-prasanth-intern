import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-pagenotfound',
  standalone: false,
  templateUrl: './pagenotfound.html',
  styleUrl: './pagenotfound.scss',
})
export class Pagenotfound {
 constructor(private router :Router){}


 Home(){
  this.router.navigate(['/neon/home'])
 }
}
