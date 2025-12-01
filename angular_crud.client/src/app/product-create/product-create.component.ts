import { Component } from '@angular/core';
import { ProductService } from '../service/product-service.service';
import { Product, Details } from '../models/db-models';

@Component({
  selector: 'app-product-create',
  standalone:false,
  templateUrl: './product-create.component.html'
})
export class ProductCreateComponent {

  product: Product = {
    name: '',
    price: 0,
    isAvailable: true,
    delivery: '',
    details: []
  };

  success = '';
  error = '';

  constructor(private productService: ProductService) {}

  // Add a new detail input
  addDetail() {
    this.product.details.push({ name: '' });
  }

  // Remove a detail input
  removeDetail(index: number) {
    this.product.details.splice(index, 1);
  }

  // Submit product
  createProduct() {
    this.success = '';
    this.error = '';

    this.productService.createProduct(this.product).subscribe({
      next: (res) => {
        this.success = 'Product created successfully!';
        console.log(res);
        // Reset form
        this.product = { name: '', price: 0, isAvailable: true, delivery: '', details: [] };
      },
      error: (err) => {
        this.error = 'Error creating product.';
        console.error(err);
      }
    });
  }
}
