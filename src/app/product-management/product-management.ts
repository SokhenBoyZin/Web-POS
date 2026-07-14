import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductList } from '../ProductModal/ProductList';
import { ProductService } from '../service/product_service/product-service';
import { Observable } from 'rxjs';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-management',
  imports: [FormsModule],
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement implements OnInit, OnDestroy{

  pName: string = '';
  pCate: string = '';
  cost: number = 0;
  price: number = 0;
  image: string = '';

  getSelectedProduct: ProductList | null = null;

  private productSub!: Subscription;
  
  selectedProduct$: Observable<ProductList | null>;
  constructor(private productService: ProductService){
    this.selectedProduct$ = productService.selectedProduct;
  }

  addProduct(): void {
    const currentProducts = this.productService.GetLocalStorage() || [];
    const nextId = currentProducts.length > 0 ? Math.max(...currentProducts.map((p: ProductList) => p.id)) + 1 
      : 1;
    if(this.pName.trim() === '' || this.pCate.trim() === '' || this.cost == 0 || this.price == 0){
      return
    }
    const newProduct: ProductList = {
    id: nextId,
    productName: this.pName,
    productCategory: this.pCate,
    cost: this.cost,
    price: this.price,
    image: this.image
  };
    this.productService.saveProduct(newProduct);
    this.resetForm();
  }

  get isEditMode(): boolean {
    return this.getSelectedProduct !== null;
  }
  editProduct(): void {
    if (!this.getSelectedProduct) return;
    const updatedProduct: ProductList = {
      id: this.getSelectedProduct.id,
      productName: this.pName,
      productCategory: this.pCate,
      cost: this.cost,
      price: this.price,
      image: this.image
    };
    this.productService.updateProduct(updatedProduct); 
    this.cancelEdit(); 
  }

  cancelEdit(): void {
    this.productService.clearSelectedProduct();
    this.resetForm();
  }

  ngOnInit(){
    this.productSub = this.selectedProduct$.subscribe(data => {
      this.getSelectedProduct = data;
      if(this.getSelectedProduct!=null){
        this.pName = this.getSelectedProduct.productName;
        this.pCate = this.getSelectedProduct.productCategory;
        this.cost = this.getSelectedProduct.cost;
        this.price = this.getSelectedProduct.price;
        this.image = this.getSelectedProduct.image;
      }
    })
  }
  ngOnDestroy(){
    if(this.productSub){
      this.productSub.unsubscribe();
    }
  }

  resetForm(): void {
    this.pName = '';
    this.pCate = '';
    this.cost = 0;
    this.price = 0;
    this.image = '';
  }

}
