import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product_service/product-service';
import { ProductList } from '../ProductModal/ProductList';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-table',
  imports: [FormsModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class Table {
  productlist: ProductList[] = [];
  private productSub!: Subscription;
  @Output() productOut = new EventEmitter<ProductList>();
  constructor(private productService: ProductService) {
    this.productlist = this.productService.GetLocalStorage();
  }

  ngOnInit() {
    this.productSub = this.productService.currentProducts.subscribe(data => {
      this.productlist = data;
    });
  }

  ngOnDestroy() {
    if (this.productSub) {
      this.productSub.unsubscribe();
    }
  }

  onDelete(id: number){
    if(confirm("Are you sure?")){
      this.productService.deleteProduct(id)
    }
  }

  onEdit(product: ProductList){
    this.productService.selectProduct(product);
  }

}
