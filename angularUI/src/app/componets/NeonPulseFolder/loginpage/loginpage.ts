import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-loginpage',
  standalone: false,
  templateUrl: './loginpage.html',
  styleUrl: './loginpage.scss',
})
export class Loginpage {
  constructor(private router: Router) {}
  username :string='';
  password :string='';
  value:boolean=false;
  // value1:boolean=false;

  login(mail : string, pass :string){
    if (this.username==="prasanth" && this.password==="prasanth@123"){
      this.router.navigate(['/neon/home']);
      this.value=false;
    }
    else {
         this.value=true;
    }
    
  }
}
