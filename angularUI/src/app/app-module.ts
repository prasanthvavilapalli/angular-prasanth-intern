import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './componets/home/home';
import { Pricing } from './componets/pricing/pricing';
import { Header } from './componets/NeonPulseFolder/header/header';
import { Footer } from './componets/NeonPulseFolder/footer/footer';
import { Neonpulse } from './componets/neonpulse/neonpulse';
import { Couter } from './componets/couter/couter';
import { FormsModule } from '@angular/forms';
import { Pagenotfound } from './componets/NeonPulseFolder/pagenotfound/pagenotfound';
import { Loginpage } from './componets/NeonPulseFolder/loginpage/loginpage';
import { ShopingList } from './componets/shoping-list/shoping-list';
import { Product } from './componets/product/product';
// import { Child } from './componets/child/child';
@NgModule({
  declarations: [
    App,
    Home,
    Pricing,
    Header,
    Footer,
    Neonpulse,
    Couter,
    Pagenotfound,
    Loginpage,
    ShopingList,
    Product,
    // Child
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
