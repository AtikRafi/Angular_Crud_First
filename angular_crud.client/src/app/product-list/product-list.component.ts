// src/app/product-list/product-list.component.ts
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../service/product-service.service';
import { Product } from '../models/db-models';

@Component({
  selector: 'app-product-list',
  standalone:false,
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error = '';

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.loading = true;
    this.productService.getProducts().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: err => { this.error = 'Failed to fetch products'; console.error(err); this.loading = false; }
    });
  }

  deleteProduct(id?: number) {
    if (!id) return alert('Invalid product id');
    if (!confirm('Are you sure you want to delete this product?')) return;

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        alert('Product deleted successfully!');
        this.fetchProducts();
      },
      error: err => {
        console.error('Delete error:', err);
        alert('Failed to delete product');
      }
    });
  }
}
