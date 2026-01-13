import { Component } from '@angular/core';

@Component({
  selector: 'app-couter',
  standalone: false,
  templateUrl: './couter.html',
  styleUrl: './couter.scss',
})
export class Couter {
  value :number=0;

  Previous() {
     if (this.value>0){
      this.value--;
     }
  
  }
   Next() {
    this.value++;
  }
}
