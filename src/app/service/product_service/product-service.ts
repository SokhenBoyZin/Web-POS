import { Injectable } from '@angular/core';
import { ProductList } from '../../ProductModal/ProductList';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private storageKey = 'products';

  private selectedProduct$ = new BehaviorSubject<ProductList | null>(null);
  public selectedProduct = this.selectedProduct$.asObservable();

  private products$ = new BehaviorSubject<ProductList[]>(this.GetLocalStorage());
  public currentProducts = this.products$.asObservable();
  saveProduct(product: ProductList){
    const products = this.GetLocalStorage() || [];
    const updatedProducts = [...products, product];
    this.products$.next(updatedProducts);
    this.SetLocalStorage(updatedProducts);
  }
  
  private SetLocalStorage(data: ProductList[]){
    return localStorage.setItem(this.storageKey, JSON.stringify(data))
  }

  public GetLocalStorage(): ProductList[]{
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]' )
  }

  deleteProduct(id: number){ 
    const currentData = this.products$.value;
    const updateData = currentData.filter(product => product.id !== id);
    this.products$.next(updateData);
    this.SetLocalStorage(updateData);
  }

  updateProduct(product: ProductList){
    const products = this.GetLocalStorage() || [];
    const updatedProducts = products.map(
      (p: ProductList) => p.id === product.id ? product : p)
      this.products$.next(updatedProducts)
    this.SetLocalStorage(updatedProducts)
  }
  
  selectProduct(product: ProductList){
    this.selectedProduct$.next(product);
  }

  clearSelectedProduct():void{
    this.selectedProduct$.next(null);
  }


}
