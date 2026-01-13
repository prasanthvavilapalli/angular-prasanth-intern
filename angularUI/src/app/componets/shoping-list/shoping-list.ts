import { Component ,EventEmitter,Input, Output} from '@angular/core';

@Component({
  selector: 'app-shoping-list',
  standalone: false,
  templateUrl: './shoping-list.html',
  styleUrl: './shoping-list.scss',
})
export class ShopingList {
  products: string[] = ['Apple', 'Milk', 'Bread'];
  messageFromChild: string = '';

  handleDelete(event: { product: string; message: string }) {
    this.products = this.products.filter(p => p !== event.product);

    this.messageFromChild = event.message;
  }}
 

