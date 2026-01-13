import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { Home } from './componets/home/home';
import { Pricing } from './componets/pricing/pricing';
// import { Header } from './componets/header/header';
import { Neonpulse } from './componets/neonpulse/neonpulse'; 
import { Home } from './componets/NeonPulseFolder/home/home';
import { Header } from './componets/NeonPulseFolder/header/header';
import { Couter } from './componets/couter/couter';
import { Pagenotfound } from './componets/NeonPulseFolder/pagenotfound/pagenotfound';
import { Loginpage } from './componets/NeonPulseFolder/loginpage/loginpage';
import { Footer } from './componets/NeonPulseFolder/footer/footer';
import { ShopingList } from './componets/shoping-list/shoping-list';
import { Product } from './componets/product/product';
// import { Child } from './componets/child/child';
const routes: Routes = [
  {path:'', pathMatch:'full', redirectTo:'neon/home'},
  {path: "product", component: Product },
  { path: "counter", component: Couter },
  { path: "shoping-list", component: ShopingList },
  { path: 'neon', component: Neonpulse,
  children:[
    { path: "home", component: Home },
     { path: "header", component: Header },
     { path: "loginpage", component: Loginpage , data:{hideHeader:true}},
      { path: "footer", component: Footer },
      { path: "**", component: Pagenotfound  , data:{hideHeader:true}},

  ]

   },
  { path: '**', component: Home }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
