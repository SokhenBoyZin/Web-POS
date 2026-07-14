import { Component, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductManagement } from './product-management/product-management';
import { Table } from './table/table';
import { ProductList } from './ProductModal/ProductList';
import { ProductService } from './service/product_service/product-service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProductManagement, Table],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
}
