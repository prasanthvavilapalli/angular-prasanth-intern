import { Component, Input, Output, EventEmitter  } from '@angular/core';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  @Input() product!: string;

  @Output() requestDelete = new EventEmitter<{
    product: string;
    message: string;
  }>();

  askParentToDelete() {
    this.requestDelete.emit({
      product: this.product,
      message: `${this.product} was deleted`
    });
  }
}
